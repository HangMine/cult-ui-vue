/**
 * Audit the built gallery with the same axe-core distribution as our Playwright adapter.
 * Single document navigation keeps one copy of the engine across all component demos.
 */
import { chromium } from '@playwright/test'
import { createRequire } from 'node:module'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { preview } from 'vite'
const args = process.argv.slice(2)
const ids = args.filter((k) => !k.startsWith('--'))
const dark = args.includes('--dark'),
  width = dark ? 375 : 1366
const entries = JSON.parse(readFileSync('catalog/library.json', 'utf8'))
const { source, version } = createRequire(import.meta.resolve('@axe-core/playwright'))('axe-core')
const server = await preview({
  preview: { host: '127.0.0.1', port: 45430, open: false },
  logLevel: 'error',
})
const url = 'http://127.0.0.1:' + server.httpServer.address().port + '/'
const browser = await chromium.launch()
const dir = 'artifacts/a11y-' + (dark ? 'dark' : 'light')
mkdirSync(dir, { recursive: true })
const results = {},
  failures = [],
  summary = {}
let current = 'home'
try {
  const page = await browser.newPage({
    locale: 'en-US',
    viewport: { width, height: 850 },
    reducedMotion: 'reduce',
  })
  page.setDefaultTimeout(13000)
  page.on('pageerror', (e) => failures.push([current, e.message]))
  page.on('console', (e) => {
    if (e.type() === 'error' && !/WebGL/i.test(e.text()))
      failures.push([current, e.text().slice(0, 220)])
  })
  await page.addInitScript((val) => localStorage.setItem('cult-ui-vue:dark', JSON.stringify(val)), dark)
  await page.goto(url)
  await page.addScriptTag({ content: source })
  await page.evaluate(() => document.fonts.ready)
  for (const id of ['home', ...entries.map((e) => e.id)]) {
    if (ids.length && !ids.includes(id)) continue
    current = id
    if (id !== 'home') {
      await page.evaluate((id) => {
        location.hash = '/' + id
      }, id)
      const panel = page.locator('[data-preview="' + id + '"]:not(.lab-compact)')
      await panel.waitFor()
      await panel
        .locator('.lab-preview-inner > :not(.lab-loading)')
        .first()
        .waitFor({ state: 'attached' })
      await page.locator('.quick-example code').waitFor()
      await page.locator('.lab-reference').waitFor()
      await panel.scrollIntoViewIfNeeded()
    }
    const detail = await page.evaluate(async (id) => {
      await document.fonts.ready
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      const zone = id === 'home' ? document : document.querySelector('.lab-detail')
      const result = await window.axe.run(zone, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
        resultTypes: ['violations'],
      })
      const inner = zone.querySelector('.lab-preview-inner')
      const ids = new Set(),
        duplicates = []
      for (const el of zone.querySelectorAll('[id]')) {
        if (ids.has(el.id)) duplicates.push(el.id)
        ids.add(el.id)
      }
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        local: id === 'home' ? 0 : inner.scrollWidth - inner.clientWidth,
        duplicates,
        violations: result.violations.map((r) => ({
          id: r.id,
          impact: r.impact,
          nodes: r.nodes.map((n) => ({
            html: n.html.slice(0, 285),
            target: n.target,
            message: n.failureSummary,
            checks: n.any.map((x) => x.data),
          })),
        })),
      }
    }, id)
    results[id] = detail
    for (const v of detail.violations) {
      summary[v.id] ??= []
      summary[v.id].push(id)
    }
    if (detail.overflow > 0 || detail.local > 2 || detail.duplicates.length)
      failures.push([
        id,
        'overflow/inner/duplicates',
        detail.overflow,
        detail.local,
        detail.duplicates.slice(0, 3),
      ])
    if (detail.violations.length)
      writeFileSync(dir + '/' + id + '.json', JSON.stringify(detail, null, 2))
  }
} finally {
  await browser.close()
  server.httpServer.closeAllConnections()
  await server.close()
  writeFileSync(dir + '/report.json', JSON.stringify({ version, results, summary, failures }, null, 2))
  console.log('axe', version, 'screens', Object.keys(results).length)
  console.log('Runtime/layout problems', failures.length, JSON.stringify(failures.slice(0, 12)))
  for (const [id, keys] of Object.entries(summary)) console.log(id, keys.length, keys.join(' '))
  if (failures.length || Object.keys(summary).length) process.exitCode = 1
}
