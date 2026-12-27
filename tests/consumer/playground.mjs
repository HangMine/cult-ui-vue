/** Validate each copied Vite snippet and full demo in its own document. */
import { strict as assert } from 'node:assert'
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from '@playwright/test'
import { preview } from 'vite'
import { prepareExamples, localPolicy } from './playground-fixture.mjs'

const { root, save, opts, cases, config, pack, devDependencies, library } = prepareExamples()
save(
  'tsconfig.json',
  JSON.stringify({
    ...JSON.parse(config['tsconfig.json']),
    vueCompilerOptions: { strictTemplates: true, dataAttributes: ['data-*', 'aria-*'] },
    include: ['src/**/*', 'package/src/**/*'],
  }),
)
save('index.html', config['index.html'])
save('vite.config.ts', config['vite.config.ts'])
save(
  'src/main.ts',
  `import {createApp,type Component} from 'vue'
const examples = import.meta.glob<{default:Component}>(['/src/*.vue','/package/src/*.vue'])
const load = examples['/'+location.hash.slice(1)]
if (!load) throw Error('Unknown example')
load().then(m=>createApp(m.default).mount('#app'))`,
)
execFileSync(
  process.execPath,
  [resolve('node_modules/vue-tsc/bin/vue-tsc.js'), '-p', 'tsconfig.json'],
  opts,
)
execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build', '--logLevel', 'error'], opts)
console.log(cases.length, 'SFCs compiled against Vite', devDependencies.vite)

const report = { integrity: pack.integrity, vite: devDependencies.vite, checked: [], errors: [] }
const server = await preview({
  root,
  configFile: false,
  logLevel: 'error',
  preview: {
    host: '127.0.0.1',
    port: 0,
    open: false,
    headers: { 'Content-Security-Policy': localPolicy },
  },
})
const url = 'http://127.0.0.1:' + server.httpServer.address().port + '/'
const browser = await chromium.launch()
try {
  const page = await browser.newPage({
    viewport: { width: 1080, height: 820 },
    reducedMotion: 'reduce',
    locale: 'en-US',
  })
  let current
  page.on('pageerror', (e) => report.errors.push([current, e.message.slice(0, 180)]))
  page.on('console', (m) => {
    if (m.type() === 'error' && !/favicon|WebGL/i.test(m.text()))
      report.errors.push([current, m.text().slice(0, 180)])
  })
  for (const file of cases) {
    current = file
    try {
      // Force a new document so no CSS can leak from an earlier example.
      await page.goto(url + '?case=' + file + '#' + file, { waitUntil: 'domcontentloaded' })
      await page.locator('#app[data-v-app] > *').first().waitFor({ state: 'attached' })
      await page.evaluate(
        () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
      )
      const visible = await page.evaluate(() =>
        [...document.querySelectorAll('#app *')].some((el) => {
          const r = el.getBoundingClientRect()
          return r.width > 2 && r.height > 2 && getComputedStyle(el).visibility !== 'hidden'
        }),
      )
      assert(visible, 'No visible content')
      report.checked.push(file)
    } catch (e) {
      report.errors.push([file, e.message.slice(0, 180)])
    }
    if (report.checked.length && report.checked.length % 100 === 0)
      console.log(report.checked.length, 'mounted')
    if (report.errors.length > 20) break
  }
} finally {
  await browser.close()
  await server.close()
  writeFileSync('artifacts/quick-start-report.json', JSON.stringify(report, null, 2) + '\n')
}
assert.deepEqual(report.errors, [])
assert.deepEqual(report.checked, cases)
console.log(
  library.length,
  'standalone projects,',
  report.checked.length,
  'quick starts, wrappers and full examples mounted',
)
