/** Load each standalone example in a fresh document. A gallery importing the
 * whole stylesheet can otherwise hide missing styles in a source item. */
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { chromium } from '@playwright/test'
import { preview } from 'vite'
import { css } from '../../scripts/source-files.mjs'

const json = (p) => JSON.parse(readFileSync(p, 'utf8'))
const selection = process.argv.slice(2)
const library = json('catalog/library.json').filter(
  (i) => !selection.length || selection.includes(i.id),
)
const project = json('artifacts/registry-consumer.json')
const server = await preview({
  root: project.root,
  configFile: false,
  logLevel: 'error',
  preview: { host: '127.0.0.1', port: 45712, open: false },
})
const base = 'http://127.0.0.1:' + server.httpServer.address().port + '/'
const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width: 1080, height: 890 },
  locale: 'en-US',
  reducedMotion: 'reduce',
})
const report = { checked: [], errors: [], styles: [] }
let current
page.on('pageerror', (err) => report.errors.push([current, err.message.slice(0, 300)]))
page.on('console', (m) => {
  if (m.type() === 'error' && !/WebGL|favicon/.test(m.text()))
    report.errors.push([current, m.text().slice(0, 240)])
})
page.on('response', (r) => {
  if (r.status() >= 400 && !r.url().endsWith('favicon.ico'))
    report.errors.push([current, r.url().slice(0, 120), r.status()])
})
await page.route(/^https?:\/\//, (route) =>
  route.request().url().startsWith(base) ? route.continue() : route.abort(),
)
page.setDefaultTimeout(12000)
try {
  for (const { id } of library) {
    current = id
    try {
      const item = json('site/r/' + id + '-demo.json')
      const found = new Set(
        item.files.filter((i) => i.target.includes('/styles/')).map((i) => i.target.split('/').pop()),
      )
      const missing = [...css]
        .filter(([name]) => !found.has(name))
        .map(([, file]) => file.content.replace(/@font-face\s*\{[^}]*\}/g, ''))
        .join('\n')
      // A query change forces a fresh navigation even if the previous route differed only by hash.
      await page.goto(base + '?example=' + id + '#' + id)
      await page.locator('#app[data-v-app]').waitFor({ state: 'attached' })
      await page.addStyleTag({
        content:
          'body{margin:0;font:16px/1.5 system-ui}#app{display:grid;place-items:center;min-height:640px;max-width:960px;margin:0 auto;padding:20px;grid-template-columns:minmax(0,1fr)}',
      })
      await page.evaluate(() => document.fonts.ready)
      const changes = await page.evaluate((missing) => {
        const root = document.getElementById('app')
        if (!root?.children.length) throw Error('No example content')
        const seen = new Map()
        for (const el of root.querySelectorAll('[class*="cu-"]')) {
          const key = el.getAttribute('class')
          if (!seen.has(key)) seen.set(key, el)
        }
        const props = [
          'display',
          'position',
          'overflow',
          'gridAutoFlow',
          'placeItems',
          'justifyContent',
          'flexDirection',
          'gap',
          'padding',
          'margin',
          'maxWidth',
          'minWidth',
          'maxHeight',
          'minHeight',
          'color',
          'backgroundColor',
          'borderRadius',
          'border',
          'fontSize',
          'fontWeight',
          'lineHeight',
          'textAlign',
          'objectFit',
          'boxSizing',
          'pointerEvents',
          'opacity',
        ]
        function snapshot() {
          return [...seen.values()].map((el) => {
            const s = getComputedStyle(el)
            return props
              .map((key) => s[key])
              .concat(getComputedStyle(el, '::before').content, getComputedStyle(el, '::after').content)
          })
        }
        const before = snapshot()
        const extra = document.createElement('style')
        extra.textContent = missing
        document.head.appendChild(extra)
        const after = snapshot()
        extra.remove()
        const keys = [...seen.keys()]
        const changes = []
        for (const [i, values] of before.entries())
          for (const [j, value] of values.entries()) {
            if (value !== after[i][j]) changes.push([keys[i], props[j] ?? 'pseudo', value, after[i][j]])
          }
        return changes.slice(0, 15)
      }, missing)
      if (changes.length) report.styles.push({ id, changes })
      report.checked.push(id)
    } catch (error) {
      report.errors.push([id, error.message.slice(0, 210)])
    }
    if (report.checked.length % 25 === 0) console.log(report.checked.length, 'loaded')
  }
} finally {
  writeFileSync(
    'artifacts/registry-browser' + (selection.length ? '-partial' : '') + '.json',
    JSON.stringify(report, null, 2),
  )
  await browser.close()
  server.httpServer.closeAllConnections()
  server.httpServer.close()
}
console.log(
  report.checked.length,
  'standalone demos;',
  report.styles.length,
  'style differences;',
  report.errors.length,
  'errors',
)
if (report.styles.length) console.log(report.styles.map((s) => s.id).join(' '))
if (report.errors.length) console.log(report.errors.slice(0, 4))
assert.equal(report.errors.length, 0)
assert.equal(report.styles.length, 0)
