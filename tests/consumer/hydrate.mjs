/**
 * Render every demo on the server, then hydrate the actual HTML in Chromium.
 * Exercise packaged JS and declarations by default. --source covers raw SFCs.
 */
import { build, preview } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'
import { chromium } from '@playwright/test'
import { pathToFileURL } from 'node:url'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
const source = process.argv.includes('--source')
const subset = process.argv.slice(2).filter((n) => !n.startsWith('--'))
const modules = JSON.parse(readFileSync('catalog/library.json', 'utf8'))
  .map((item) => item.id)
  .filter((n) => !subset.length || subset.includes(n))
assert(modules.length > 0)
const root = resolve('artifacts/hydration-' + (source ? 'source' : 'dist'))
const out = root + '/client'
mkdirSync(root, { recursive: true })
const entry = root + '/entry.mjs'
writeFileSync(
  entry,
  `import {createSSRApp} from 'vue'
const demos=import.meta.glob('/examples/*.vue')
export async function app(id){
 const demo=await demos['/examples/'+id+'.vue']()
 return createSSRApp(demo.default)
}
if(!import.meta.env.SSR){
 import('cult-ui-vue/style.css')
 const mounted=await app(document.body.dataset.demo)
 mounted.mount('#app')
 document.body.dataset.hydrated='true'
}`,
)
const base = source ? 'src' : 'dist'
const path = (n) => resolve(base, n).replaceAll('\\', '/')
for (const ssr of [true, false]) {
  await build({
    configFile: false,
    publicDir: false,
    logLevel: 'error',
    plugins: [vue(), jsx()],
    resolve: {
      alias: [
        { find: /^cult-ui-vue$/, replacement: path('index.' + (source ? 'ts' : 'js')) },
        { find: 'cult-ui-vue/style.css', replacement: path('style.css') },
        { find: /^cult-ui-vue\//, replacement: path('items') + '/' },
      ],
    },
    define: { __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'true' },
    build: {
      ssr,
      target: 'es2022',
      outDir: ssr ? root + '/server' : out,
      assetsInlineLimit: 3200000,
      rolldownOptions: {
        input: entry,
        output: { entryFileNames: 'entry.mjs', chunkFileNames: 'chunks/[name]-[hash].mjs' },
      },
    },
  })
}
const { app } = await import(pathToFileURL(root + '/server/entry.mjs'))
const { renderToString } = await import('@vue/server-renderer')
const failures = {},
  sizes = {}
let current = ''
function issue(msg) {
  ;(failures[current] ??= []).push(msg.slice(0, 500))
}
for (const id of modules) {
  current = id
  const instance = await app(id)
  instance.config.warnHandler = issue
  const context = {}
  const markup = await renderToString(instance, context)
  assert(markup.length >= 10, id)
  sizes[id] = markup.length
  writeFileSync(
    out + '/' + id + '.html',
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>' +
      id +
      '</title><body data-demo="' +
      id +
      '"><div id="app">' +
      markup +
      '</div>' +
      (context.teleports?.body ?? '') +
      '<script type="module" src="/entry.mjs"></script></body></html>',
  )
}
console.log(modules.length, 'server-rendered pages')
const server = await preview({
  configFile: false,
  logLevel: 'error',
  build: { outDir: out },
  preview: { host: '127.0.0.1', open: false, port: 45421 },
})
const url = 'http://127.0.0.1:' + server.httpServer.address().port
const browser = await chromium.launch({ headless: true })
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  page.on('console', (m) => {
    if ((m.type() === 'error' || /hydration|mismatch/i.test(m.text())) && !/WebGL/i.test(m.text()))
      issue(m.text())
  })
  page.on('pageerror', (e) => issue(e.message))
  for (const id of modules) {
    current = id
    try {
      await page.goto(url + '/' + id + '.html')
      await page.locator('body[data-hydrated=true]').waitFor({ timeout: 7000 })
      await page.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
      )
    } catch (err) {
      issue(err.message)
    }
  }
  if (modules.includes('lightboard')) {
    current = 'lightboard'
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto(url + '/lightboard.html')
    await page.locator('body[data-hydrated=true] .cu-board-presets').waitFor({ timeout: 7000 })
    await page.getByRole('button', { name: 'Digits' }).click()
    assert.equal(await page.locator('canvas.cu-lightboard').getAttribute('data-font'), '7segment')
  }
} finally {
  await browser.close()
  server.httpServer.closeAllConnections()
  await server.close()
  writeFileSync(root + '/report.json', JSON.stringify({ sizes, failures }, null, 2))
}
for (const [id, errors] of Object.entries(failures))
  console.log('FAIL', id, errors.length, errors[0].replace(/\s+/g, ' ').slice(0, 172))
console.log('Hydration:', modules.length - Object.keys(failures).length, '/', modules.length, 'passed')
if (Object.keys(failures).length) process.exitCode = 1
