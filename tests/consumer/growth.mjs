/** Real static build, fake credentials, deny-by-default Playwright routing. No web server. */
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { extname, join, resolve, sep } from 'node:path'
import { chromium, firefox, webkit, expect } from '@playwright/test'
import { build } from 'vite'
import { gallerySettings } from '../../scripts/growth.ts'
import { writePages } from '../../scripts/pages.mjs'
import project from '../../growth/project.json' with { type: 'json' }
import catalog from '../../catalog/library.json' with { type: 'json' }

const root = new URL(project.base_url)
const token = 'phc_offline_fixture_do_not_send'
const verification = 'testVerificationSample1234567890'
const settings = gallerySettings(root.href, {
  CULT_ANALYTICS: '1',
  CULT_POSTHOG_TOKEN: token,
  CULT_POSTHOG_REGION: 'eu',
  CULT_GOOGLE_VERIFICATION: verification,
  POSTHOG_PERSONAL_API_KEY: 'never_in_bundle',
})
mkdirSync('artifacts', { recursive: true })
const outDir = mkdtempSync(resolve('artifacts/growth-test-'))
const output = await build({
  logLevel: 'error',
  build: { outDir },
  define: { 'import.meta.env.CULT_ANALYTICS': JSON.stringify(settings.analytics) },
})
const chunks = output.output
  .filter((c) => c.type === 'chunk')
  .map((c) => c.code)
  .join('')
assert(chunks.includes(token))
assert(!chunks.includes('never_in_bundle'))
const read = (file) => readFileSync(file, 'utf8')
const pages = writePages({
  homepage: root.href,
  outDir,
  verification: settings.verification,
  template: read(join(outDir, 'index.html')),
})
assert.equal(pages.length, 2 * (1 + catalog.length))
for (const path of pages) {
  const html = read(join(outDir, path, 'index.html'))
  assert.equal(html.includes('google-site-verification'), path === '')
  assert.equal(html.includes(verification), path === '')
  assert(!html.includes('utm_campaign'))
}
assert(!read('site/index.html').includes(verification))
assert(existsSync('site/r/lightboard-demo.json'), 'First run pnpm build')
const mime = {
  '.json': 'application/json',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.html': 'text/html',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.md': 'text/plain',
  '.txt': 'text/plain',
}
const allowedProperties = [
  '$geoip_disable',
  'pg_schema',
  'pg_campaign',
  'pg_entry',
  'pg_page',
  'pg_lang',
  'pg_seq',
  'pg_day',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
].sort()
const capture = 'https://eu.i.posthog.com/i/v1/analytics/events'

async function run(engine, mobile, placement) {
  const browser = await engine.launch()
  const label = engine.name() + ' · ' + placement.source
  const target = new URL(placement.target)
  const chinese = target.pathname.includes('/zh/')
  const context = await browser.newContext({
    locale: chinese ? 'zh-CN' : 'en-US',
    viewport: mobile ? { width: 390, height: 844 } : { width: 1360, height: 920 },
    isMobile: mobile,
    hasTouch: mobile,
    serviceWorkers: 'block',
    reducedMotion: 'no-preference',
  })
  const events = [],
    errors = [],
    blocked = []
  const names = () => events.map((e) => e.event)
  const waitFor = async (name) =>
    expect.poll(() => names().includes(name), { timeout: 4000, message: label + ' ' + name }).toBe(true)
  for (const k of ['source', 'medium', 'campaign', 'content'])
    target.searchParams.set('utm_' + k, k === 'campaign' ? project.campaign : placement[k])
  try {
    await context.route('**/*', async (route) => {
      const req = route.request(),
        url = new URL(req.url())
      if (url.href === capture) {
        const headers = {
          'access-control-allow-origin': root.origin,
          'access-control-allow-headers':
            'authorization, content-type, posthog-attempt, posthog-request-id, posthog-request-timestamp, posthog-sdk-info',
          'access-control-allow-methods': 'POST, OPTIONS',
        }
        if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers })
        const results = {}
        try {
          const all = await req.allHeaders()
          assert.equal(req.method(), 'POST')
          assert.equal(all.authorization, 'Bearer ' + token)
          assert.equal(all.referer, undefined)
          assert.equal(all.cookie, undefined)
          assert.equal(all['posthog-attempt'], '1')
          const body = req.postDataJSON()
          assert.equal(body.batch.length, 1)
          const event = body.batch[0]
          assert.deepEqual(Object.keys(event).sort(), [
            'distinct_id',
            'event',
            'options',
            'properties',
            'session_id',
            'timestamp',
            'uuid',
          ])
          assert.deepEqual(Object.keys(event.properties).sort(), allowedProperties)
          assert.equal(event.options.process_person_profile, false)
          assert.equal(event.properties.$geoip_disable, true)
          assert.equal(event.properties.utm_source, placement.source)
          assert.equal(event.properties.utm_medium, placement.medium)
          assert.equal(event.properties.utm_campaign, project.campaign)
          assert.equal(event.properties.utm_content, placement.content)
          assert.equal(
            event.properties.pg_entry,
            [placement.source, placement.medium, placement.content].join('/'),
          )
          assert.equal(event.properties.pg_campaign, project.campaign)
          assert(!/PRIVATE|utm_source=|https:|shadcn-vue|private-body|HELLO VUE/i.test(req.postData()))
          events.push(event)
          // Capture v1 returns one result per event UUID, even for a single event.
          results[event.uuid] = { result: 'ok' }
        } catch (error) {
          errors.push(error.message)
        }
        return route.fulfill({ json: { results }, headers })
      }
      if (
        url.origin === root.origin &&
        url.pathname.startsWith(root.pathname) &&
        req.method() === 'GET'
      ) {
        const path =
          decodeURIComponent(url.pathname.slice(root.pathname.length)) +
          (url.pathname.endsWith('/') ? 'index.html' : '')
        const dir = path.startsWith('r/') || path.endsWith('.md') ? resolve('site') : outDir
        const file = resolve(dir, path)
        if (file.startsWith(dir + sep) && existsSync(file) && statSync(file).isFile())
          return route.fulfill({
            path: file,
            contentType: mime[extname(file)] ?? 'application/octet-stream',
          })
      }
      blocked.push(url.origin + url.pathname)
      return route.abort()
    })
    await context.addInitScript(() => {
      // Only our isolated fixture models an ordinary user. No system clipboard, outgoing
      // StackBlitz form submissions or new GitHub windows are allowed during these tests.
      Object.defineProperty(navigator, 'webdriver', { get: () => false })
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: async () => {
            if (!window.allowCopy) throw Error('denied')
          },
        },
      })
      window.addEventListener('click', (e) => {
        if (e.target.closest('a[target="_blank"]')) e.preventDefault()
      })
      HTMLFormElement.prototype.submit = function () {
        if (window.failRun) throw Error('simulated blocked launch')
        window.projectClean =
          !/phc_offline_fixture|posthog|pg_schema|lightboard_rendered|PRIVATE LAST|欢迎试玩/i.test(
            Array.from(new FormData(this).values()).join(' '),
          )
        window.submitted = true
      }
    })
    const page = await context.newPage()
    page.on('pageerror', (error) => errors.push(error.message))
    page.setDefaultTimeout(8000)
    await page.goto(target.href)
    const input = page.locator('.lab-detail .cu-board-field input')
    await expect(input).toHaveAccessibleName(chinese ? '灯牌文字' : 'Message')
    const canvas = page.locator('.lab-detail canvas.cu-lightboard')
    const consent = page.locator('.lab-measurement input')
    const panes = page.locator('.lab-panes button')
    const copy = page.locator('.quick-command button').first()
    const runButton = page.locator('.lab-run')
    const active = 'lightboard_rendered'
    await expect(input).toHaveValue('HELLO VUE')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', placement.target)
    await expect(consent).not.toBeChecked()
    // HTMLElement.click() generates a trusted change event in all three engines.
    // Neither the checkbox nor a click forwarded from the label is user consent.
    await consent.evaluate((box) => box.click())
    await expect(consent).not.toBeChecked({ timeout: 900 })
    await page.locator('.lab-measurement').evaluate((label) => label.click())
    await expect(consent).not.toBeChecked({ timeout: 900 })
    await input.fill('PRIVATE PRECONSENT')
    await page.waitForTimeout(1120)
    assert.deepEqual(names(), [])
    assert.equal(
      await page.evaluate(() => Object.keys(sessionStorage).some((k) => k.startsWith('pg1:'))),
      false,
    )
    if (mobile) await page.locator('.lab-measurement span').tap()
    else if (engine === firefox) await consent.press('Space')
    else await consent.check()
    await expect(consent).toBeChecked()
    await waitFor('page_view')
    await input.evaluate((field) => {
      field.value = 'PRIVATE SCRIPT'
      field.dispatchEvent(new Event('input', { bubbles: true }))
      field.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true }))
    })
    assert.deepEqual(names(), ['page_view'])
    await input.fill('08:45')
    await waitFor('demo_interact')
    await input.fill('HELLO VUE')
    await input.fill('    ')
    if (mobile) await page.locator('.cu-board-presets button').first().click()
    await page.waitForTimeout(1150)
    assert.deepEqual(names(), ['page_view', 'demo_interact'])
    await input.fill('PRIVATE CANCELED')
    await panes.nth(1).click()
    await expect(page.locator('.lab-code-panel pre')).toBeVisible()
    await waitFor('source_view')
    await panes.nth(2).click()
    await expect(page.locator('.lab-code-panel pre')).toBeVisible()
    await panes.first().click()
    await expect(input).toHaveValue('HELLO VUE')
    await canvas.evaluate((c) => {
      c.getContext = () => null
    })
    await input.fill('PRIVATE NO CANVAS')
    await page.waitForTimeout(1140)
    assert(!names().includes(active))
    await canvas.evaluate((c) => {
      delete c.getContext
    })
    await input.fill('PRIVATE OFFSCREEN')
    await page.locator('.lab-footer').scrollIntoViewIfNeeded()
    await page.waitForTimeout(1120)
    assert(!names().includes(active))
    await canvas.evaluate((c) => c.scrollIntoView({ block: 'center' }))
    await input.fill('PRIVATE VISIBILITY')
    await page.evaluate(() => {
      Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true })
      document.dispatchEvent(new Event('visibilitychange'))
    })
    await page.waitForTimeout(1100)
    assert(!names().includes(active))
    await page.evaluate(() => {
      delete document.visibilityState
      document.dispatchEvent(new Event('visibilitychange'))
    })
    await input.fill('PRIVATE FIRST')
    await page.waitForTimeout(420)
    if (engine === chromium) {
      const cdp = await context.newCDPSession(page)
      await input.selectText()
      await cdp.send('Input.imeSetComposition', { text: '输入中', selectionStart: 3, selectionEnd: 3 })
      await page.waitForTimeout(1130)
      assert(!names().includes(active), 'IME preedit is not a completed board')
      await cdp.send('Input.insertText', { text: '欢迎试玩' })
      await expect(canvas).toHaveAttribute('aria-label', /欢迎试玩/)
      await cdp.detach()
    } else await input.fill('PRIVATE LAST')
    await page.waitForTimeout(720)
    assert(!names().includes(active))
    await expect(canvas).toBeInViewport({ ratio: 0.5 })
    await waitFor(active)
    await input.fill('PRIVATE AGAIN')
    await page.waitForTimeout(1100)
    assert.equal(names().filter((n) => n === active).length, 1)
    await copy.click()
    await expect(page.locator('.quick-command textarea, .quick-command input').first()).toBeVisible()
    assert(!names().includes('install_copy'))
    await page.evaluate(() => {
      window.allowCopy = true
    })
    await copy.evaluate((button) => button.click())
    assert(!names().includes('install_copy'))
    await copy.click()
    await waitFor('install_copy')
    await runButton.click()
    assert(await page.evaluate(() => window.submitted))
    assert(await page.evaluate(() => window.projectClean))
    await waitFor('stackblitz_open')
    await page.locator('a[href="https://github.com/nolly-studio/cult-ui"]').last().click()
    assert(!names().includes('github_click'))
    await page.locator('.lab-footer a[href="https://github.com/HangMine/cult-ui-vue"]').click()
    await waitFor('github_click')
    assert.deepEqual([...names()].sort(), Object.keys(project.events).sort())
    if (!mobile) {
      await page.getByRole('button', { name: chinese ? '切换至英文' : 'Switch to Chinese' }).click()
      await expect.poll(() => events.length).toBe(8)
      await page.locator('.lab-crumb a').first().click()
      await expect.poll(() => events.length).toBe(9)
      await page.goBack()
      await expect.poll(() => events.length).toBe(10)
      await page.reload()
      await expect.poll(() => events.length).toBe(11)
      await page.evaluate(() => {
        window.failRun = true
      })
      await runButton.click()
      await expect(runButton).toHaveAccessibleName(/ZIP/)
      assert.equal(names().filter((e) => e === 'stackblitz_open').length, 1)
      assert.deepEqual(
        events.slice(7).map((e) => e.properties.pg_page),
        ['lightboard', 'home', 'lightboard', 'lightboard'],
      )
      assert(events.slice(7).every((e) => e.properties.pg_lang === (chinese ? 'en' : 'zh')))
    }
    assert.equal(new Set(events.map((e) => e.distinct_id)).size, 1)
    assert.deepEqual(
      events.map((e) => e.properties.pg_seq).sort((a, b) => a - b),
      events.map((_, i) => i + 1),
    )
    assert(
      !/PRIVATE|https:|shadcn-vue|utm_source=/.test(
        await page.evaluate(() =>
          Object.keys(sessionStorage)
            .filter((k) => k.startsWith('pg1:'))
            .map((k) => sessionStorage.getItem(k))
            .join(),
        ),
      ),
    )
    const count = events.length
    await consent.uncheck()
    await input.fill('PRIVATE REVOKED')
    await panes.nth(1).click()
    await page.waitForTimeout(1100)
    assert.equal(events.length, count)
    assert.equal(
      await page.evaluate(() => Object.keys(sessionStorage).some((k) => k.startsWith('pg1:'))),
      false,
    )
    assert.deepEqual(errors, [])
    assert.deepEqual(blocked, [])
    console.log(label, 'mock capture verified', names().join(', '), 'no unhandled requests')
    // Keep just the synthetic business fields for local SQL/attribution parity checks.
    return events.map(({ event, properties }) => ({ event, ...properties }))
  } catch (error) {
    console.error(label, { errors, blocked, observed: names() })
    throw error
  } finally {
    await browser.close()
  }
}
// Keep one replay per placement for downstream session and SQL parity checks.
const [reddit, weekly, juejin] = project.placements
const cases = [
  await run(chromium, false, reddit),
  await run(webkit, true, weekly),
  await run(firefox, false, juejin),
]
writeFileSync(
  'artifacts/growth-replay.json',
  JSON.stringify({ mode: 'synthetic', browsers: ['chromium', 'webkit', 'firefox'], cases }, null, 2) +
    '\n',
)
