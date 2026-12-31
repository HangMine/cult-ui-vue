/** File-only acceptance test. No network or dev server is allowed to help. */
import { strict as assert } from 'node:assert'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { strFromU8, unzipSync } from 'fflate'
import { prepareDemo } from '../../docs/demo.ts'
import { playground } from '../../docs/playground.ts'
import { chromium, webkit, firefox } from '@playwright/test'
const catalog = JSON.parse(readFileSync('catalog/library.json', 'utf8'))
const { filename, integrity } = JSON.parse(readFileSync('artifacts/pack-report.json', 'utf8'))
const home = pathToFileURL(resolve('artifacts/cult-ui-vue.html')).href
const reports = []
const save = () =>
  writeFileSync('artifacts/offline-report.json', JSON.stringify({ integrity, reports }, null, 2))
const selected = process.argv.slice(2)
for (const [name, engine] of Object.entries({ chromium, webkit, firefox })) {
  if (selected.length && !selected.includes(name)) continue
  const browser = await engine.launch()
  const report = { name, pages: 0, downloads: [], errors: [] }
  reports.push(report)
  const mobile = name === 'webkit'
  const context = await browser.newContext({
    locale: 'en-US',
    viewport: mobile ? { width: 375, height: 840 } : { width: 1280, height: 860 },
    reducedMotion: 'reduce',
    offline: true,
    acceptDownloads: true,
  })
  const page = await context.newPage()
  page.setDefaultTimeout(15000)
  let current = 'home'
  page.on('request', (req) => {
    if (/^https?:/.test(req.url()))
      report.errors.push([current, 'Network request: ' + req.url().slice(0, 120)])
  })
  page.on('pageerror', (e) => report.errors.push([current, e.message.slice(0, 340)]))
  page.on('console', (m) => {
    if (m.type() === 'error' && !/WebGL/i.test(m.text()))
      report.errors.push([current, m.text().slice(0, 340)])
  })
  try {
    await page.goto(home)
    await page.waitForSelector('.lab-tile-link')
    assert.equal(await page.locator('.lab-tile-link').count(), catalog.length)
    async function open(id) {
      current = id
      await page.evaluate((id) => {
        location.hash = '/' + id
      }, id)
      const box = page.locator('[data-preview="' + id + '"]:not(.lab-compact)')
      await box
        .locator('.lab-preview-inner > :not(.lab-loading)')
        .first()
        .waitFor({ state: 'attached' })
      assert.equal(await box.locator('.lab-error').count(), 0, id)
      await page.locator('.lab-reference').waitFor()
      await page.locator('.quick-example code').waitFor()
      assert.equal(
        await page.getByRole('button', { name: 'Download Vite project' }).isEnabled(),
        true,
        id,
      )
      assert(
        (await page.locator('.quick-command code').textContent()).endsWith(' add ./' + id + '.json'),
        id,
      )
      const issues = await page.evaluate(() => {
        const errors = []
        if (document.documentElement.scrollWidth > innerWidth) errors.push('page overflow')
        const targets = new Set(
          Array.from(document.querySelectorAll('.lab-group button[aria-controls]'), (button) =>
            button.getAttribute('aria-controls'),
          ),
        )
        for (const node of document.querySelectorAll('[id]')) {
          if (targets.has(node.id) && !node.classList.contains('lab-subnav'))
            errors.push('Duplicate menu target ' + node.id)
        }
        return errors
      })
      for (const issue of issues) report.errors.push([id, issue])
      report.pages++
    }
    async function get(
      label,
      path,
      role = 'link',
      scope = current === 'home' ? page : page.getByRole('dialog'),
    ) {
      const [download] = await Promise.all([
        page.waitForEvent('download'),
        scope.getByRole(role, { name: label }).click(),
      ])
      const local = await download.path()
      assert.equal(download.suggestedFilename(), path.split('/').at(-1))
      assert(
        readFileSync(local).equals(readFileSync('site/' + path)),
        'Embedded content mismatch for ' + path,
      )
      report.downloads.push(path)
    }
    await get(/MIT · Credits/, 'credits.txt')
    for (const item of catalog) {
      if (item.id !== 'hero-heatmap') await open(item.id)
    }
    await open('hero-heatmap')
    const quick = page.locator('.quick')
    await quick.getByText('Empty license files after an earlier install?', { exact: true }).click()
    await get(/Download the notice repair kit/, 'cult-ui-vue-notices.zip', 'link', quick)
    const item = catalog.find((item) => item.id === 'hero-heatmap')
    const files = playground(
      prepareDemo(item, JSON.parse(readFileSync('site/r/hero-heatmap-demo.json', 'utf8'))),
      'en',
    ).files
    const [project] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: 'Download Vite project' }).click(),
    ])
    assert.equal(project.suggestedFilename(), 'hero-heatmap-vite.zip')
    const archive = unzipSync(readFileSync(await project.path()))
    assert.deepEqual(Object.keys(archive).sort(), Object.keys(files).sort())
    for (const [path, contents] of Object.entries(files))
      assert.equal(strFromU8(archive[path]), contents, path)
    report.projectFiles = Object.keys(files).length
    if (mobile) await page.locator('.lab-header .lab-mobile.lab-icon').click()
    await page.getByRole('button', { name: 'AI docs' }).click()
    await get('Download llms.txt', 'llms.txt', 'button')
    if (JSON.parse(readFileSync('package.json', 'utf8')).homepage)
      await get('Download mcp.md', 'mcp.md', 'button')
    await get('Download hero-heatmap.md', 'components/hero-heatmap.md', 'button')
    await page.getByRole('button', { name: 'Close', exact: true }).click()
    await page.locator('.lab-detail-row button').click()
    const install = page.getByRole('dialog')
    assert.equal(
      await install.getByRole('button', { name: 'Source files' }).getAttribute('aria-pressed'),
      'true',
    )
    await install.getByRole('button', { name: 'Package', exact: true }).click()
    await get(/Download package/, filename)
    await page.getByRole('button', { name: 'Source files' }).click()
    await get(/Download JSON/, 'r/hero-heatmap-demo.json')
    await page.getByRole('checkbox').uncheck()
    await get(/Download JSON/, 'r/hero-heatmap.json')
    await page.getByRole('button', { name: 'Close', exact: true }).click()
    await page.getByRole('button', { name: 'Example', exact: true }).click()
    await page.waitForFunction(() =>
      document.querySelector('pre.lab-code')?.textContent?.includes('HeroHeatmap'),
    )
    await page.getByRole('button', { name: 'Source', exact: true }).click()
    await page.waitForFunction(() =>
      document.querySelector('pre.lab-code')?.textContent?.includes('export'),
    )
    assert.deepEqual(report.errors, [])
    console.log(
      name,
      'offline',
      report.pages,
      'demo visits,',
      report.downloads.length,
      'byte-identical downloads',
    )
  } catch (e) {
    console.error(name, JSON.stringify(report.errors.slice(0, 3)), e.message.slice(0, 500))
    process.exitCode = 1
  } finally {
    await browser.close()
    save()
  }
}
