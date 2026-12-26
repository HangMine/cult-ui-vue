/** Verify the lower bound with the packaged ESM, independently of the workspace Vue. */
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'node:fs'
import { delimiter, dirname, resolve } from 'node:path'
import assert from 'node:assert/strict'
import { chromium } from '@playwright/test'
import { build, preview } from 'vite'
import { install } from './install.mjs'

const read = (name) => JSON.parse(readFileSync(name, 'utf8'))
const pkg = read('package.json')
const pack = read('artifacts/pack-report.json')
const vue = pkg.peerDependencies.vue.match(/^\^(\d+\.\d+\.\d+)$/)?.[1]
assert(vue, 'Specify a minimum Vue 3 version in peerDependencies.vue')
const root = resolve('artifacts/minimum-vue')
mkdirSync(root, { recursive: true })
const save = (path, text) => writeFileSync(resolve(root, path), text)
const archive = pack.shasum + '.tgz'
copyFileSync('site/' + pack.filename, resolve(root, archive))
save(
  'package.json',
  JSON.stringify({
    name: 'minimum-consumer',
    private: true,
    type: 'module',
    dependencies: {
      [pkg.name]: 'file:' + archive,
      vue,
      '@vue/server-renderer': vue,
    },
  }),
)
const env = Object.fromEntries(
  Object.entries(process.env).filter(([n]) => !/^(npm_|node_auth_token|nuxt_|path$)/i.test(n)),
)
Object.assign(env, {
  PATH: dirname(process.execPath) + delimiter + process.env.PATH,
  npm_config_registry: 'https://registry.npmjs.org/',
  npm_config_userconfig: resolve(root, 'empty.npmrc'),
  npm_config_globalconfig: resolve(root, 'global.npmrc'),
})
const options = { cwd: root, windowsHide: true, stdio: 'inherit', env }
install(options)
assert.equal(read(resolve(root, 'node_modules/vue/package.json')).version, vue)
assert.equal(
  read(resolve(root, 'node_modules/reka-ui/package.json')).version,
  pkg.dependencies['reka-ui'],
)
assert(
  readFileSync(resolve(root, 'node_modules/cult-ui-vue/dist/items/halo-select.js')).equals(
    readFileSync('dist/items/halo-select.js'),
  ),
)

save(
  'app.mjs',
  `
import { createSSRApp, h, ref, version } from 'vue'
import { HaloButton } from 'cult-ui-vue/halo-button'
import { HaloSelect } from 'cult-ui-vue/halo-select'
export function app() {
  return createSSRApp({
    setup() {
      const region = ref('sfo')
      const count = ref(0)
      return () => h('main', [
        h('output', {id:'log'}, [version, region.value, count.value].join('/')),
        h(HaloButton, {onClick: () => count.value++}, () => 'Increment'),
        h(HaloSelect, {
          label: 'Region',
          items: [{value:'sfo',label:'San Francisco'},{value:'hkg',label:'Hong Kong'}],
          modelValue: region.value, 'onUpdate:modelValue': value => region.value = value,
        }),
      ])
    }
  })
}`,
)
save(
  'render.mjs',
  `
import {renderToString} from '@vue/server-renderer'
import {writeFileSync} from 'node:fs'
import {app} from './app.mjs'
const html = await renderToString(app())
writeFileSync('index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"></head><body><div id="app">' + html + '</div><script type="module" src="./client.mjs"></script></body></html>')`,
)
save(
  'client.mjs',
  `
import {app} from './app.mjs'
import 'cult-ui-vue/styles/halo-select.css'
import 'cult-ui-vue/styles/halo-button.css'
app().mount('#app')
document.body.dataset.ready = 'true'`,
)
execFileSync(process.execPath, ['render.mjs'], options)
const ssr = readFileSync(resolve(root, 'index.html'), 'utf8')
assert(ssr.includes(vue + '/sfo/0') && ssr.includes('Increment') && ssr.includes('combobox'))
const config = { root, configFile: false, logLevel: 'error' }
await build(config)
const server = await preview({ ...config, preview: { host: '127.0.0.1', port: 0, open: false } })
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (msg) => {
    if (msg.type() === 'error' || /hydrat|mismatch/i.test(msg.text())) errors.push(msg.text())
  })
  await page.goto(server.resolvedUrls.local[0])
  await page.locator('body[data-ready]').waitFor()
  await page.getByRole('button', { name: 'Increment' }).click()
  await page.getByRole('combobox').click()
  await page.getByRole('option', { name: 'Hong Kong' }).click()
  await page
    .locator('#log')
    .filter({ hasText: vue + '/hkg/1' })
    .waitFor()
  assert.deepEqual(errors, [])
  const result = {
    vue,
    reka: pkg.dependencies['reka-ui'],
    integrity: pack.integrity,
    ssr: true,
    hydration: true,
    clicks: true,
  }
  writeFileSync('artifacts/minimum-report.json', JSON.stringify(result, null, 2) + '\n')
  console.log('PASS', 'Vue ' + vue, 'SSR, hydration, HaloButton and HaloSelect')
} finally {
  await browser.close()
  await server.close()
}
