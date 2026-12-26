import { test, expect, changeGallerySetting } from './fixture'
import type { Locator } from '@playwright/test'

test('Halo Select acknowledges a selection, respects reduced motion and skips unavailable choices', async ({
  page,
  demo,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const panel = await demo('halo-select')
  const trigger = panel.getByRole('combobox', { name: 'Region' })
  await expect(trigger).toContainText('Frankfurt')
  await trigger.click()
  await expect(page.getByRole('option', { name: 'Sydney' })).toHaveAttribute('aria-disabled', 'true')
  await page.getByRole('option', { name: 'Hong Kong' }).click()
  await expect(trigger.locator('.cu-select-confirmed')).toBeVisible()
  await expect(trigger).toContainText('Hong Kong')
  await expect(trigger.locator('.cu-select-confirmed')).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await trigger.press('Enter')
  await page.getByRole('option', { name: 'San Francisco' }).click()
  await expect(trigger).toContainText('San Francisco')
  await expect(trigger.locator('.cu-select-confirmed')).toHaveCount(0)
})
test('Halo toggle group keeps a single selected item and supports arrow keys', async ({ demo }) => {
  const panel = await demo('halo-toggle-group')
  const second = panel.getByLabel('Center')
  await expect(second).toHaveAttribute('data-state', 'on')
  await second.press('ArrowRight')
  await panel.getByLabel('Align right').press('Space')
  await expect(panel.getByLabel('Align right')).toHaveAttribute('data-state', 'on')
  await expect(second).toHaveAttribute('data-state', 'off')
})
test('tabular halo badge grows from a circle to a pill and back', async ({ demo, page }) => {
  const panel = await demo('halo-badge')
  const counter = panel.getByRole('status')
  await expect(counter).toHaveText('9')
  await expect(counter).toHaveAttribute('data-numeric', 'single')
  const size = await counter.boundingBox()
  expect(size?.height).toBe(size?.width)
  await panel.getByRole('button', { name: 'Increase count' }).click()
  await expect(counter).toHaveText('10')
  await expect(counter).toHaveAttribute('data-numeric', 'multi')
  expect((await counter.boundingBox())!.width).toBeGreaterThan(size!.width)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await panel.getByRole('button', { name: 'Reset' }).click()
  await expect(counter).toHaveText('9')
  await expect.poll(async () => (await counter.boundingBox())!.width).toBe(size!.width)
})
test('gradient selector slides between fixed buttons and keeps theme changes local', async ({
  demo,
  page,
}) => {
  const panel = await demo('gradient-button-group')
  const selected = panel.getByRole('button', { name: 'Analytics' })
  await expect(selected).toHaveAttribute('aria-pressed', 'true')
  await selected.press('End')
  const target = panel.getByRole('button', { name: 'Storage' })
  await expect(target).toBeFocused()
  await expect(target).toHaveAttribute('aria-pressed', 'true')
  const ring = await panel.locator('.cu-gradient-track').boundingBox()
  const icon = await target.boundingBox()
  expect(Math.abs(ring!.x - icon!.x)).toBeLessThan(1)
  const prev = await page.locator('html').getAttribute('class')
  const theme = panel.getByRole('button', { name: 'Dark theme' })
  await theme.click()
  await expect(theme).toHaveAttribute('aria-pressed', 'true')
  expect(await page.locator('html').getAttribute('class')).toBe(prev)
  await expect(target).toHaveAttribute('aria-pressed', 'true')
})
async function pixels(root: Locator) {
  return root.locator('.cu-metal-fx-canvas').evaluate((canvas: HTMLCanvasElement) => {
    const { width, height } = canvas
    const data = canvas.getContext('2d')!.getImageData(0, 0, width, height).data
    let score = 0,
      count = 0,
      red = 0,
      blue = 0
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 10) continue
      count++
      red += data[i]
      blue += data[i + 2]
      score += (i % 17) * data[i] + data[i + 1] + data[i + 2] * 7
    }
    return { score, count, warmth: (red - blue) / Math.max(count, 1) }
  })
}
test('metal keeps the two finishes independent, including while paused', async ({
  page,
  demo,
  browserName,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const panel = await demo('metal-button')
  const buttons = panel.locator('.cu-metal-fx-root')
  const pill = buttons.first(),
    circle = buttons.last()
  await expect(buttons).toHaveCount(2)
  await panel.getByRole('button', { name: 'gold', exact: true }).click()
  await expect(pill).toHaveAttribute('data-preset', 'gold')
  await expect(circle).toHaveAttribute('data-preset', 'silver')
  // WebGL may be unavailable under software-only Firefox or WebKit.
  if (browserName !== 'chromium') {
    await panel.getByRole('button', { name: 'Pause' }).press('Space')
    await expect(circle).toHaveAttribute('data-paused', 'true')
    await panel.getByRole('button', { name: 'Play' }).press('Enter')
    await expect(pill).toHaveAttribute('data-paused', 'false')
    return
  }
  await expect(pill).toHaveAttribute('data-metal-renderer', 'webgl')
  await expect(circle).toHaveAttribute('data-metal-renderer', 'webgl')
  await expect.poll(async () => (await pixels(pill)).warmth).toBeGreaterThan(10)
  const sample = await pixels(circle)
  expect(sample.count).toBeGreaterThan(24)
  expect(Math.abs(sample.warmth)).toBeLessThan(1)
  await expect.poll(async () => (await pixels(circle)).score).not.toBe(sample.score)
  await panel.getByRole('button', { name: 'Pause' }).click()
  await expect(pill).toHaveAttribute('data-paused', 'true')
  const gold = await pixels(pill),
    silver = await pixels(circle)
  await page.waitForTimeout(180)
  expect(await pixels(pill)).toEqual(gold)
  expect(await pixels(circle)).toEqual(silver)
  await panel.getByRole('button', { name: 'silver', exact: true }).click()
  await expect.poll(async () => Math.abs((await pixels(pill)).warmth)).toBeLessThan(1)
  expect(await pixels(circle)).toEqual(silver)
  await panel.getByRole('button', { name: 'Play' }).click()
  await expect.poll(async () => (await pixels(circle)).score).not.toBe(silver.score)
  await changeGallerySetting(page, 'Toggle theme')
  await expect(pill).toHaveAttribute('data-metal-theme', 'dark')
  await expect(panel.locator('[data-cu-metal-fx-reflection]')).toHaveCount(1)
  await changeGallerySetting(page, 'Toggle theme')
  await expect(panel.locator('[data-cu-metal-fx-reflection]')).toHaveCount(0)
})
test('metal retains a CSS ring and keyboard control without WebGL', async ({ page, demo }) => {
  await page.addInitScript(() => {
    for (const ctor of [HTMLCanvasElement, globalThis.OffscreenCanvas]) {
      if (!ctor) continue
      const proto = ctor.prototype as HTMLCanvasElement
      proto.getContext = new Proxy(proto.getContext, {
        apply(fn, canvas, args) {
          return /webgl/i.test(args[0]) ? null : Reflect.apply(fn, canvas, args)
        },
      })
    }
  })
  const panel = await demo('metal-button')
  const main = panel.getByRole('button', { name: 'Change finish' })
  await main.press('Enter')
  await expect(main).toHaveAttribute('data-preset', 'silver')
  await expect(panel.locator('.cu-metal-fx-root').first()).toHaveAttribute('data-metal-renderer', 'css')
  expect(await main.evaluate((e) => getComputedStyle(e, '::before').backgroundImage)).toContain(
    'gradient',
  )
  await main.press('Space')
  await expect(main).toHaveAttribute('data-preset', 'gold')
})

test('beam input uses the bottom track, adapts to dark mode and stays still for reduced motion', async ({
  demo,
  page,
}) => {
  const panel = await demo('border-beam-input')
  const root = panel.locator('.cu-beam').first()
  const effect = root.locator('.cu-beam-effect')
  await expect(effect).toHaveCSS('animation-name', 'none')
  expect(
    await effect.evaluate((el) => parseFloat(getComputedStyle(el, '::after').opacity)),
  ).toBeGreaterThan(0)
  await panel.getByRole('textbox', { name: 'Search' }).fill('Motion study')
  await panel.getByRole('button', { name: 'Clear' }).click()
  await expect(panel.getByRole('textbox', { name: 'Search' })).toHaveValue('')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(effect).toHaveCSS('animation-name', /beam-travel-/)
  const before = await effect.getAttribute('data-beam')
  await changeGallerySetting(page, 'Toggle theme')
  await expect(root).toHaveAttribute('data-beam-theme', 'dark')
  await expect(effect).not.toHaveAttribute('data-beam', before!)
  await expect(page.locator('style[data-cu-beam="' + before + '"]')).toHaveCount(0)
})

test('beam card fades, can be reactivated mid-fade and releases its styles', async ({ demo, page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const panel = await demo('border-beam-card')
  const effect = panel.locator('.cu-beam-effect')
  await expect(effect).toHaveCSS('animation-name', /beam-spin-/)
  const toggle = panel.getByRole('button', { name: /Pause|Resume/ })
  await toggle.click()
  await expect(effect).not.toHaveAttribute('data-active', '')
  await toggle.click()
  await expect(effect).toHaveAttribute('data-active', '')
  await toggle.click()
  await expect(effect).not.toHaveAttribute('data-fading', '')
  await expect(effect).toHaveCSS('animation-name', 'none')
  const key = await effect.getAttribute('data-beam')
  await page.evaluate(() => {
    location.hash = '#/halo-button'
  })
  await expect(page.locator('[data-preview="halo-button"]:not(.lab-compact)')).toBeVisible()
  await expect(page.locator('style[data-cu-beam="' + key + '"]')).toHaveCount(0)
})
