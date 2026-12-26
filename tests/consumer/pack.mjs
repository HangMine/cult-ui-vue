/** Install the tarball like an external user. No workspace aliases or project vite.config. */
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { install } from './install.mjs'
import { once } from 'node:events'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { dirname, resolve, delimiter } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'
import { contracts } from './type-contracts.mjs'

const json = (path) => JSON.parse(readFileSync(path, 'utf8'))
const pack = json('artifacts/pack-report.json')
const pkg = json('package.json')
const nuxt = process.env.CONSUMER_NUXT || '4.5.2'
assert.match(nuxt, /^4\.\d+\.\d+$/)
const dir = resolve('artifacts/pack-' + nuxt)
for (const sub of ['vue', 'nuxt/app']) mkdirSync(resolve(dir, sub), { recursive: true })
const write = (f, text) => writeFileSync(resolve(dir, f), text)
const env = Object.fromEntries(
  Object.entries(process.env).filter(([n]) => !/^(npm_|node_auth_token|nuxt_|path$)/i.test(n)),
)
const opts = { cwd: dir, windowsHide: true, stdio: 'inherit', encoding: 'utf8', env }
Object.assign(env, {
  CI: '1',
  NUXT_TELEMETRY_DISABLED: '1',
  PATH: dirname(process.execPath) + delimiter + process.env.PATH,
  npm_config_registry: 'https://registry.npmjs.org/',
  npm_config_userconfig: resolve(dir, 'empty.npmrc'),
  npm_config_globalconfig: resolve(dir, 'global.npmrc'),
})
const run = (...args) => execFileSync(process.execPath, args, opts)
const archive = pack.shasum + '.tgz'
copyFileSync('site/' + pack.filename, resolve(dir, archive))
const dev = pkg.devDependencies
const dependencies = {
  'cult-ui-vue': 'file:' + archive,
  vue: dev.vue,
  nuxt,
  vite: dev.vite,
  '@vitejs/plugin-vue': dev['@vitejs/plugin-vue'],
  typescript: dev.typescript,
  'vue-tsc': dev['vue-tsc'],
}
write(
  'package.json',
  JSON.stringify({ name: 'cult-consumer', private: true, type: 'module', dependencies }, null, 2),
)
install(opts)
const installed = resolve(dir, 'node_modules/cult-ui-vue')
assert.deepEqual(json(resolve(installed, 'package.json')).dependencies, pkg.dependencies)
for (const file of pack.files.filter((f) => f.path.startsWith('dist/'))) {
  assert(
    readFileSync(resolve(installed, file.path)).equals(readFileSync(file.path)),
    'Stale ' + file.path,
  )
}
for (const path of ['vue/App.vue', 'nuxt/app/app.vue'])
  copyFileSync(resolve(import.meta.dirname, 'App.vue'), resolve(dir, path))
write('vue/contracts.ts', contracts('cult-ui-vue/'))
write(
  'vue/index.html',
  '<!doctype html><html><meta charset="utf-8"><body><div id="app"></div><script type="module" src="./main.ts"></script></body></html>',
)
write(
  'vue/main.ts',
  "import {createApp} from 'vue'; import App from './App.vue'; createApp(App).mount('#app')",
)
write(
  'vue/vite.config.mjs',
  "import vue from '@vitejs/plugin-vue'; export default {plugins:[vue()],build:{emptyOutDir:false}}",
)
write(
  'tsconfig.json',
  JSON.stringify({
    compilerOptions: {
      strict: true,
      skipLibCheck: true,
      noEmit: true,
      verbatimModuleSyntax: true,
      lib: ['DOM', 'DOM.Iterable', 'ES2023'],
      target: 'ES2022',
      module: 'ESNext',
      moduleResolution: 'Bundler',
      types: ['vite/client'],
    },
    vueCompilerOptions: { strictTemplates: true },
    include: ['vue/**/*.ts', 'vue/**/*.vue', 'nuxt/app/**/*.vue'],
  }),
)
write(
  'nuxt/nuxt.config.ts',
  "export default defineNuxtConfig({compatibilityDate:'2026-01-01',devtools:{enabled:false},vite:{define:{__VUE_PROD_HYDRATION_MISMATCH_DETAILS__:'true'}},nitro:{preset:'node-listener',serveStatic:true}})",
)
run('node_modules/vue-tsc/bin/vue-tsc.js', '-p', 'tsconfig.json')
run(
  'node_modules/vite/bin/vite.js',
  'build',
  'vue',
  '--base=/plain/',
  '--outDir',
  '../nuxt/public/plain',
)
run('node_modules/nuxt/bin/nuxt.mjs', 'build', 'nuxt')
const { listener } = await import(pathToFileURL(resolve(dir, 'nuxt/.output/server/index.mjs')))
const server = createServer(listener)
server.listen(0, '127.0.0.1')
await once(server, 'listening')
const base = 'http://127.0.0.1:' + server.address().port
let browser
try {
  browser = await chromium.launch()
  for (const path of ['/plain/index.html', '/']) {
    const page = await browser.newPage({ reducedMotion: 'reduce' })
    page.setDefaultTimeout(12000)
    // The first request also imports the cold Nitro server chunks from disk.
    page.setDefaultNavigationTimeout(45000)
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => {
      if (m.type() === 'error' || /hydration|mismatch/i.test(m.text())) {
        console.error(m.text().slice(0, 600))
        errors.push(m.text().slice(0, 260))
      }
    })
    const start = Date.now()
    const response = await page.goto(base + path)
    console.log('Load', path, Date.now() - start, 'ms')
    assert.equal(response.status(), 200)
    const html = await response.text()
    if (path === '/') {
      assert.match(html, /<canvas\b[^>]*>READY<\/canvas>/)
      assert.match(html, /Local profile/)
      assert.match(html, /1 · READY/)
      assert.match(html, /1 · Slot preview/)
    } else assert.match(html, /<div id="app"><\/div>/)
    const canvas = page.locator('canvas[aria-label=READY]')
    await canvas.waitFor()
    await page.waitForFunction(() => {
      const c = document.querySelector('canvas')
      return (
        c &&
        c
          .getContext('2d')
          .getImageData(0, 0, c.width, c.height)
          .data.some((v) => v > 0)
      )
    })
    assert.equal(await page.locator('#terminal-slot').textContent(), '1 · READY')
    assert.equal(await page.locator('#step-slot').textContent(), '1 · Slot preview')
    const toggle = page.getByRole('switch')
    assert.equal(await toggle.getAttribute('aria-checked'), 'false')
    const btn = page.locator('.cu-halo-button')
    assert((await btn.evaluate((el) => getComputedStyle(el).getPropertyValue('--cu-surface'))).trim())
    await page.getByRole('img', { name: 'No visitor data' }).waitFor()
    await btn.click()
    await page.locator('canvas[aria-label=ACTIVE]').waitFor()
    assert.equal(await toggle.getAttribute('aria-checked'), 'true')
    const slider = page.getByRole('slider')
    await slider.press('End')
    assert.equal(await slider.getAttribute('aria-valuenow'), '0')
    assert.match(await slider.getAttribute('aria-valuetext'), /Today/)
    await toggle.click()
    await canvas.waitFor()
    await page.getByRole('tab', { name: 'Billing' }).click()
    await page.getByText('Second panel').waitFor()
    assert.deepEqual(errors, [])
    await page.close()
    console.log('PASS', path === '/' ? 'Nuxt SSR + hydration' : 'Vue SPA', path)
  }
  const info = { node: process.version, vue: dev.vue, nuxt, vite: dev.vite, integrity: pack.integrity }
  write('passed.json', JSON.stringify(info, null, 2))
  console.log(JSON.stringify(info))
} catch (error) {
  // Nitro installs an uncaught-exception listener. Preserve the test's exit status.
  console.error(error)
  process.exitCode = 1
} finally {
  server.close()
  server.closeAllConnections()
  await browser?.close()
}
