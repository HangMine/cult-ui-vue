/** Real shadcn-vue, MCP and Tailwind v4 in clean Vite and Nuxt projects. */
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { preview } from 'vite'
import { once } from 'node:events'
import { createServer } from 'node:http'
import { namespace, registryConfig, cliVersion } from '../../docs/usage.ts'
import { integrations } from '../../registry/integrations.ts'
import { checkMcp } from './mcp.mjs'
import { install } from './install.mjs'
import { withRegistry, consumerOptions, runCli } from './registry-server.mjs'
import { checkControls } from './shadcn/browser.mjs'
import { checkInstalledNotices } from './notices.mjs'

const read = (f) => readFileSync(f, 'utf8')
const pkg = JSON.parse(read('package.json'))
const live = process.argv.includes('--public')
if (live) assert(pkg.homepage, 'Set a public homepage before testing the deployed registry')
const nuxt = process.argv.includes('--nuxt')
const blocks = Object.keys(integrations).map((id) => id + '-shadcn')
mkdirSync('artifacts', { recursive: true })
const cwd = mkdtempSync(resolve(nuxt ? 'artifacts/shadcn-nuxt-' : 'artifacts/shadcn-'))
console.log('Testing in', cwd)
const file = (name) => resolve(cwd, name)
const save = (name, data) =>
  writeFileSync(file(name), typeof data === 'string' ? data : JSON.stringify(data, null, 2))
const opts = { ...consumerOptions(cwd), cli: file('node_modules/shadcn-vue/dist/index.js') }
const run = (bin, ...args) =>
  execFileSync(process.execPath, [file('node_modules/' + bin), ...args], opts)
const version = (name) => JSON.parse(read(file('node_modules/' + name + '/package.json'))).version
const tw = '4.3.5'

save('package.json', {
  name: 'cult-ui-shadcn-consumer',
  private: true,
  version: '1.0.0',
  type: 'module',
  dependencies: {
    ...(nuxt && { nuxt: '4.7.1' }),
    vue: pkg.devDependencies.vue,
    tailwindcss: tw,
    '@tailwindcss/vite': tw,
  },
  devDependencies: {
    'shadcn-vue': cliVersion,
    '@modelcontextprotocol/sdk': '1.32.3',
    ...(!nuxt && {
      vite: pkg.devDependencies.vite,
      '@vitejs/plugin-vue': pkg.devDependencies['@vitejs/plugin-vue'],
    }),
    ...Object.fromEntries(['typescript', 'vue-tsc'].map((name) => [name, pkg.devDependencies[name]])),
  },
})
if (nuxt) {
  mkdirSync(file('app/assets/css'), { recursive: true })
  save('app/assets/css/main.css', '@import "tailwindcss";\n')
  save(
    'nuxt.config.ts',
    `import tailwindcss from '@tailwindcss/vite'
export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()], define: { __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'true' } },
  nitro: { preset: 'node-listener', serveStatic: true },
})`,
  )
  save('tsconfig.json', { extends: './.nuxt/tsconfig.json' })
  save('app/app.vue', '<template><main>Ready</main></template>')
} else {
  mkdirSync(file('src'))
  save('tsconfig.json', {
    compilerOptions: {
      target: 'ES2022',
      module: 'ESNext',
      moduleResolution: 'Bundler',
      strict: true,
      noUncheckedIndexedAccess: true,
      paths: { '@/*': ['./src/*'] },
      types: ['vite/client'],
      verbatimModuleSyntax: true,
      skipLibCheck: true,
    },
    include: ['src/**/*'],
  })
  save(
    'index.html',
    '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width"><title>Registry consumer</title></head><body><div id="app"></div><script type="module" src="/src/main.ts"></script></body></html>',
  )
  save(
    'vite.config.ts',
    [
      "import vue from '@vitejs/plugin-vue'",
      "import tailwindcss from '@tailwindcss/vite'",
      "import { fileURLToPath } from 'node:url'",
      "export default { plugins: [vue(), tailwindcss()], resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } } }",
    ].join('\n'),
  )
  save('src/style.css', '@import "tailwindcss";\n')
}
install(opts)
if (nuxt) run('nuxt/bin/nuxt.mjs', 'prepare')

const { registryItemSchema, registrySchema } = await import(
  pathToFileURL(file('node_modules/shadcn-vue/dist/schema/index.js'))
)
const registry = registrySchema.parse(JSON.parse(read('site/r/registry.json')))
for (const { name } of registry.items) {
  const text = read('site/r/' + name + '.json')
  const entry = registryItemSchema.parse(JSON.parse(text))
  assert.equal(entry.name, name)
}
console.log('Validated', registry.items.length, 'manifests against the installed CLI schema')
await runCli(opts, 'init', '--defaults', '--yes', '--no-reinstall')
const cfg = JSON.parse(read(file('components.json')))
assert.equal(cfg.tailwind.config, '')
cfg.aliases.ui = '@/design/ui'
save('components.json', cfg)
await runCli(opts, 'add', 'button', '--yes')
const buttonPath = (nuxt ? 'app' : 'src') + '/design/ui/button/Button.vue'
const host = read(file(buttonPath)) + '\n<!-- local customization -->\n'
save(buttonPath, host)
const reka = version('reka-ui')

const mcp = await withRegistry(
  async (root) => {
    const config = {
      ...cfg,
      registries: { ...cfg.registries, ...JSON.parse(registryConfig(root)).registries },
    }
    save('components.json', config)
    // Use the registry API to compare the resolved files and dependencies, including
    // on Windows where the CLI's view process can abort while exiting Node 24.
    const { getRegistryItems } = await import(
      pathToFileURL(file('node_modules/shadcn-vue/dist/registry/index.js'))
    )
    const names = ['lightboard', 'halo-select', 'lightboard-demo', ...blocks]
    const resolved = await getRegistryItems(
      names.map((id) => namespace + '/' + id),
      { config, useCache: false },
    )
    assert.deepEqual(resolved.map((item) => item.name).sort(), names.slice().sort())
    for (const entry of resolved) {
      const expected = registryItemSchema.parse(JSON.parse(read('site/r/' + entry.name + '.json')))
      assert.deepEqual(entry, expected)
    }
    const mcp = await checkMcp(opts)
    console.log('MCP validated', mcp.tools.join(', '))
    // The item returned by the server and the executable are independently checked.
    assert.equal(mcp.example, namespace + '/lightboard')
    await runCli(opts, 'add', nuxt ? root + 'r/lightboard.json' : mcp.example, '--yes')
    checkInstalledNotices(cwd)
    await runCli(opts, 'add', nuxt ? namespace + '/halo-select' : root + 'r/halo-select.json', '--yes')
    await runCli(opts, 'add', ...blocks.map((id) => namespace + '/' + id), '--yes')
    return mcp
  },
  live ? pkg.homepage : undefined,
)

assert.equal(read(file(buttonPath)), host, 'The host Button was overwritten')
assert.equal(version('shadcn-vue'), cliVersion)
assert.deepEqual(
  version('reka-ui').split('.').slice(0, 2),
  reka.split('.').slice(0, 2),
  'Rerouted Reka version',
)
for (const id of [...Object.values(integrations), 'LibraryPanel']) {
  const content = read(file('src/cult-ui/shadcn/' + id + '.vue'))
  assert(!content.includes('@/registry/'), 'Unresolved host import in ' + id)
  if (content.includes('/ui/')) assert(content.includes('@/design/ui/'), id)
}
console.log('Custom UI alias and host Button preserved. Reka UI', reka, '→', version('reka-ui'))
const app = read('tests/consumer/shadcn/App.vue')
if (nuxt) {
  save('app/app.vue', app.replaceAll('./cult-ui/', '~~/src/cult-ui/'))
  run('nuxt/bin/nuxt.mjs', 'prepare')
} else {
  save('src/App.vue', app)
  save(
    'src/main.ts',
    "import './style.css'\nimport { createApp } from 'vue'\nimport App from './App.vue'\ncreateApp(App).mount('#app')\n",
  )
}
run('vue-tsc/bin/vue-tsc.js', '--noEmit')

async function serveApp() {
  if (nuxt) {
    run('nuxt/bin/nuxt.mjs', 'build')
    const { listener } = await import(pathToFileURL(file('.output/server/index.mjs')))
    const server = createServer(listener)
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    return server
  }
  run('vite/bin/vite.js', 'build', '--logLevel', 'error')
  const server = await preview({
    root: cwd,
    configFile: false,
    logLevel: 'error',
    preview: { host: '127.0.0.1', port: 0, open: false },
  })
  return server.httpServer
}
const server = await serveApp()
try {
  const url = 'http://127.0.0.1:' + server.address().port + '/'
  if (nuxt) {
    const response = await fetch(url)
    assert.equal(response.status, 200)
    const html = await response.text()
    for (const label of ['<canvas', 'Prompt library', 'Continue 0', '12:34']) {
      assert(html.includes(label), 'Missing SSR output for ' + label)
    }
  }
  await checkControls(url)
} finally {
  server.closeAllConnections()
  await new Promise((done) => server.close(done))
}
const report = {
  cli: cliVersion,
  tailwind: version('tailwindcss'),
  schema: registry.items.length,
  blocks,
  mcp,
  live,
  ...(nuxt ? { nuxt: version('nuxt') } : { vite: version('vite') }),
}
const target = nuxt ? 'nuxt' : 'report'
writeFileSync(
  'artifacts/shadcn-' + (live ? 'public-' : '') + target + '.json',
  JSON.stringify(report, null, 2),
)
console.log(
  'Passed remote, named registry, MCP, host controls and Tailwind v4 checks in',
  nuxt ? 'Nuxt SSR' : 'Vite',
)
