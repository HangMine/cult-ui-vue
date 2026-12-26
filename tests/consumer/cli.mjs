/** Exercise the real shadcn-vue CLI in an empty Vue project, then compile and mount
 * its transformed output. The registry JSON input always comes from this checkout. */
import { execFileSync } from 'node:child_process'
import { install } from './install.mjs'
import { mkdirSync, mkdtempSync, writeFileSync, readFileSync, existsSync } from 'node:fs'
import { resolve, delimiter, dirname } from 'node:path'
import assert from 'node:assert/strict'
import { chromium } from '@playwright/test'
import { preview } from 'vite'
const metadata = JSON.parse(readFileSync('package.json', 'utf8'))
const names = [
  'metal-button',
  'border-beam-button',
  'hero-heatmap',
  'halo-button',
  'halo-select',
  'feature-carousel',
  'dither-image',
]
mkdirSync('artifacts', { recursive: true })
const cwd = mkdtempSync(resolve('artifacts/cli-test-'))
const save = (f, content) =>
  writeFileSync(
    resolve(cwd, f),
    typeof content === 'string' ? content : JSON.stringify(content, null, 2),
  )
const opts = {
  cwd,
  windowsHide: true,
  stdio: 'inherit',
  env: {
    ...Object.fromEntries(
      Object.entries(process.env).filter(([key]) => !/^(npm_|node_auth_token|path$)/i.test(key)),
    ),
    PATH: dirname(process.execPath) + delimiter + process.env.PATH,
    CI: '1',
    NO_COLOR: '1',
    npm_config_audit: 'false',
    npm_config_fund: 'false',
    npm_config_ignore_scripts: 'true',
    npm_config_registry: 'https://registry.npmjs.org/',
    npm_config_fetch_retries: '2',
    npm_config_userconfig: resolve(cwd, 'user.npmrc'),
    npm_config_globalconfig: resolve(cwd, 'global.npmrc'),
  },
}
const run = (...args) => execFileSync(process.execPath, args, opts)
save('package.json', {
  name: 'cult-ui-cli-check',
  private: true,
  type: 'module',
  dependencies: { vue: metadata.peerDependencies.vue.slice(1) },
  devDependencies: { 'shadcn-vue': '2.9.0' },
})
install(opts)
const cli = resolve(cwd, 'node_modules/shadcn-vue/dist/index.js')
for (const group of [names.slice(0, 2), names.slice(2)]) {
  run(cli, 'add', ...group.map((name) => '../../site/r/' + name + '-demo.json'), '--yes', '--overwrite')
}
const modules = names.map((name) => 'src/cult-ui/examples/' + name + '.vue')
for (const file of [
  ...modules,
  'src/cult-ui/LICENSE.txt',
  'src/cult-ui/NOTICE.txt',
  'src/cult-ui/licenses/metal-fx.txt',
  'src/cult-ui/licenses/border-beam.txt',
  'src/cult-ui/licenses/paper-shaders-notice.txt',
]) {
  assert(existsSync(resolve(cwd, file)), file)
}
save('tsconfig.json', {
  compilerOptions: {
    target: 'ES2022',
    module: 'ESNext',
    moduleResolution: 'Bundler',
    lib: ['ES2023', 'DOM', 'DOM.Iterable'],
    jsx: 'preserve',
    jsxImportSource: 'vue',
    strict: true,
    noEmit: true,
    skipLibCheck: true,
    verbatimModuleSyntax: true,
    isolatedModules: true,
    types: ['vite/client'],
  },
  vueCompilerOptions: { strictTemplates: true, dataAttributes: ['data-*', 'aria-*'] },
  include: ['src/**/*'],
})
save(
  'src/App.vue',
  '<script setup lang="ts">\n' +
    modules.map((file, i) => 'import Demo' + i + " from './" + file.slice(4) + "'").join('\n') +
    '\n</script><template><main>' +
    names.map((name, i) => '<section id="' + name + '"><Demo' + i + '/></section>').join('') +
    '</main></template>',
)
save(
  'src/main.ts',
  "import {createApp} from 'vue';import App from './App.vue';createApp(App).mount('#app')",
)
save(
  'vite.config.mjs',
  "import vue from '@vitejs/plugin-vue';import jsx from '@vitejs/plugin-vue-jsx';export default {plugins:[vue(),jsx()]}",
)
save(
  'index.html',
  '<!doctype html><html lang="en"><meta charset="utf-8"><title>CLI fixture</title><div id="app"></div><script type="module" src="./src/main.ts"></script></html>',
)
run(resolve('node_modules/vue-tsc/bin/vue-tsc.js'), '--noEmit')
run(resolve('node_modules/vite/bin/vite.js'), 'build', '--logLevel', 'error')
const server = await preview({
  root: cwd,
  configFile: false,
  logLevel: 'error',
  preview: { host: '127.0.0.1', port: 45716, open: false },
})
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.setDefaultTimeout(10000)
  await page.goto('http://127.0.0.1:' + server.httpServer.address().port + '/')
  for (const name of names)
    await page
      .locator('#' + name + ' > *')
      .first()
      .waitFor()
  const pill = page.locator('#metal-button .cu-metal-fx-root').first()
  await pill.getByRole('button').click()
  assert.equal(await pill.getAttribute('data-preset'), 'silver')
  await page.locator('#border-beam-button .cu-beam-effect').first().waitFor()
  assert.equal(
    JSON.parse(readFileSync(resolve(cwd, 'node_modules/vue/package.json'), 'utf8')).version,
    metadata.peerDependencies.vue.slice(1),
  )
  await page.locator('#halo-select').getByRole('combobox').click()
  await page.getByRole('option', { name: 'Hong Kong' }).click()
  assert.match(await page.locator('#halo-select').innerText(), /Hong Kong/)
  for (const selector of ['#feature-carousel img', '#dither-image .cu-dither-overlay']) {
    const image = page.locator(selector).first()
    await image.scrollIntoViewIfNeeded()
    await image.evaluate((el) => el.decode())
    assert.match(await image.getAttribute('src'), /^data:image\//)
  }
  assert.deepEqual(errors, [])
  console.log('shadcn-vue 2.9.0 installed, typechecked, built and mounted', names.join(', '))
  writeFileSync('artifacts/cli-report.json', JSON.stringify({ cli: '2.9.0', names, errors }, null, 2))
} finally {
  await browser.close()
  server.httpServer.closeAllConnections()
  server.httpServer.close()
}
