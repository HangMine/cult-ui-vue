/** Capture the real gallery for the READMEs, with no network assets. */
import { mkdirSync, readFileSync } from 'node:fs'
import { captureCard } from './social.mjs'
import { chromium } from '@playwright/test'
import { preview } from 'vite'
import assert from 'node:assert/strict'

const server = await preview({
  preview: { host: '127.0.0.1', port: 45518, open: false },
  logLevel: 'error',
})
const url = 'http://127.0.0.1:' + server.httpServer.address().port + '/'
const browser = await chromium.launch()
mkdirSync('docs/images', { recursive: true })
try {
  for (const [name, locale, width, height, dark] of [
    ['gallery', 'en-US', 1440, 945, false],
    ['gallery-zh', 'zh-CN', 1440, 945, false],
    ['mobile', 'zh-CN', 390, 844, false],
    ['mobile-dark', 'zh-CN', 390, 844, true],
    ['dark', 'en-US', 1440, 945, true],
  ]) {
    const page = await browser.newPage({ viewport: { width, height }, locale, reducedMotion: 'reduce' })
    page.setDefaultTimeout(15000)
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.addInitScript((dark) => {
      localStorage.setItem('cult-ui-vue:dark', JSON.stringify(dark))
    }, dark)
    await page.goto(url)
    await page.locator('.lab-tile').first().waitFor()
    await page.locator('[data-preview=halo-button] .cu-halo-button').waitFor({ state: 'attached' })
    if (width > 800) {
      await page
        .locator('[data-preview=globe] .cu-planet-space canvas')
        .first()
        .waitFor({ state: 'attached' })
      await page
        .locator('[data-preview=lightboard] .lab-preview-inner>:not(.lab-loading)')
        .waitFor({ state: 'attached' })
    }
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(750)
    assert.equal(
      await page.evaluate(() => innerWidth === document.documentElement.scrollWidth),
      true,
      'Overflow at ' + width,
    )
    assert.deepEqual(errors, [])
    await page.screenshot({ path: 'docs/images/' + name + '.png' })
    console.log('Captured', name, width, height)
    await page.close()
  }
  const count = JSON.parse(readFileSync('catalog/library.json', 'utf8')).length
  await captureCard(browser, url, count, 'docs/images/social.png')
  console.log('Captured social preview 1280 × 640')
} finally {
  await browser.close()
  server.httpServer.closeAllConnections()
  server.httpServer.close()
}
