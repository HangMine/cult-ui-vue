import { test, expect } from './fixture'
import type { Locator, Page } from '@playwright/test'

async function sample(canvas: Locator) {
  return canvas.evaluate((node: HTMLCanvasElement) => {
    const ctx = node.getContext('2d')
    if (!ctx || node.width < 2 || node.height < 2) return 0
    const pixels = ctx.getImageData(0, 0, node.width, node.height).data
    let sum = 0
    for (let i = 0; i < pixels.length; i += 52)
      sum += pixels[i] * 13 + pixels[i + 1] * 5 + pixels[i + 2] * 3 + pixels[i + 3]
    return sum
  })
}
async function disableWebGL(page: Page) {
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = new Proxy(get, {
      apply(fn, target, args) {
        return /webgl/i.test(args[0]) ? null : Reflect.apply(fn, target, args)
      },
    })
  })
}
test('beam grid paints, changes palette and stops in reduced motion', async ({ demo }) => {
  const panel = await demo('grid-beam')
  const canvas = panel.locator('canvas')
  await expect.poll(() => sample(canvas)).toBeGreaterThan(0)
  const first = await sample(canvas)
  await panel.getByRole('combobox').selectOption('ocean')
  await expect.poll(() => sample(canvas)).not.toBe(first)
  await panel.getByRole('button', { name: 'Turn off' }).click()
  await expect.poll(() => sample(canvas)).toBe(0)
  await panel.getByRole('button', { name: 'Turn on' }).click()
  await expect.poll(() => sample(canvas)).toBeGreaterThan(0)
})
test('local image, dither size and reveal control update without uploading', async ({ demo, page }) => {
  const panel = await demo('dither-image')
  const uploads: string[] = []
  page.on('request', (r) => {
    if (r.method() === 'POST') uploads.push(r.url())
  })
  const overlay = panel.locator('.cu-dither-overlay')
  const before = await overlay.getAttribute('style')
  await panel.getByRole('slider').press('End')
  await expect(panel.getByRole('slider')).toHaveValue('100')
  await expect(overlay).not.toHaveAttribute('style', before!)
  await panel.getByRole('combobox').selectOption('xs')
  await expect(panel.locator('.cu-dither-frame')).toHaveAttribute('data-size', 'xs')
  await panel.locator('input[type=file]').setInputFiles('src/assets/twilight.jpg')
  await expect(overlay).toHaveAttribute('src', /^blob:/)
  await expect
    .poll(() => overlay.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(1)
  expect(uploads).toEqual([])
})
test('globe rotation is controllable by keyboard and pointer', async ({ demo, page }) => {
  const panel = await demo('globe')
  const input = panel.getByRole('slider', { name: 'Rotate globe' })
  await input.scrollIntoViewIfNeeded()
  await expect(panel.locator('.cu-planet')).toHaveAttribute('data-renderer', /^(webgl|2d)$/)
  await input.press('Home')
  await expect(input).toHaveAttribute('aria-valuenow', '0')
  await input.press('ArrowRight')
  await expect(input).toHaveAttribute('aria-valuenow', '10')
  await input.press('End')
  await expect(input).toHaveAttribute('aria-valuenow', '359')
  const rect = (await input.boundingBox())!
  await page.mouse.move(rect.x + rect.width * 0.45, rect.y + rect.height * 0.5)
  await page.mouse.down()
  await page.mouse.move(rect.x + rect.width * 0.7, rect.y + rect.height * 0.5, { steps: 5 })
  await page.mouse.up()
  await expect(input).not.toHaveAttribute('aria-valuenow', '359')
})
test('globe falls back to a painted and interactive map without WebGL', async ({ demo, page }) => {
  await disableWebGL(page)
  const panel = await demo('globe')
  await panel.locator('.cu-planet').scrollIntoViewIfNeeded()
  await expect(panel.locator('.cu-planet')).toHaveAttribute('data-renderer', '2d')
  const canvas = panel.locator('canvas')
  await expect.poll(() => sample(canvas)).toBeGreaterThan(0)
  const before = await sample(canvas)
  await panel.getByRole('slider').press('ArrowLeft')
  await expect.poll(() => sample(canvas)).not.toBe(before)
})
test('shader hero renders WebGL or a visible CSS fallback', async ({ demo, page, browserName }) => {
  const panel = await demo('hero-heatmap')
  const area = panel.locator('.cu-hero-canvas:visible').first()
  await area.scrollIntoViewIfNeeded()
  const supported = await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2'))
  if (supported && browserName === 'chromium') {
    await expect(area.locator('.cu-shader')).toHaveAttribute('data-shader', 'webgl', { timeout: 12000 })
    await expect(area.locator('canvas')).toBeVisible()
  } else
    await expect
      .poll(() =>
        area.evaluate(
          (el) =>
            !!el.querySelector('canvas') ||
            [el, el.querySelector('.cu-shader')].some(
              (x) => x && getComputedStyle(x).backgroundImage !== 'none',
            ),
        ),
      )
      .toBe(true)
})
test('shader hero keeps fallback art without a WebGL context', async ({ demo, page }) => {
  await disableWebGL(page)
  const panel = await demo('hero-liquid-metal')
  const area = panel.locator('.cu-hero-canvas:visible').first()
  await area.scrollIntoViewIfNeeded()
  await expect
    .poll(() =>
      area.evaluate((el) =>
        [el, el.querySelector('.cu-shader')].some(
          (x) => x && getComputedStyle(x).backgroundImage !== 'none',
        ),
      ),
    )
    .toBe(true)
})
test('illustration tabs support arrow keys and link to the visible panel', async ({ demo }) => {
  const panel = await demo('tabs-illustration-vercel')
  const tabs = panel.getByRole('tab')
  expect(await tabs.count()).toBeGreaterThan(1)
  await tabs.first().press('ArrowRight')
  await expect(tabs.nth(1)).toBeFocused()
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true')
  await expect(panel.getByRole('tabpanel')).toHaveAttribute(
    'id',
    (await tabs.nth(1).getAttribute('aria-controls'))!,
  )
  await tabs.nth(1).press('Home')
  await expect(tabs.first()).toBeFocused()
})
test('the default heatmap keeps its illuminated artwork without WebGL', async ({ demo, page }) => {
  await disableWebGL(page)
  const panel = await demo('hero-heatmap')
  const art = panel.locator('.cu-hero-canvas:visible .cu-hero-thermal > div').first()
  await expect(art).toBeVisible()
  await expect.poll(() => art.evaluate((el) => getComputedStyle(el).maskImage)).toContain('url(')
  await expect
    .poll(() => art.evaluate((el) => getComputedStyle(el).backgroundImage))
    .toContain('linear-gradient')
})
test('feature carousel walks all steps with one current item and valid images', async ({ demo }) => {
  const panel = await demo('feature-carousel')
  const images = panel.locator('[data-layout="1"] img')
  await expect(images).toHaveCount(2)
  await images.evaluateAll(async (list) =>
    Promise.all(list.map((im) => (im as HTMLImageElement).decode())),
  )
  const first = (await images.first().boundingBox())!
  const second = (await images.last().boundingBox())!
  // Leave the centre of each screenshot readable when the mobile cards overlap.
  expect(second.x > first.x + first.width * 0.9 || second.y > first.y + first.height * 0.74).toBe(true)
  const buttons = panel.locator('nav button')
  await expect(buttons).toHaveCount(4)
  await buttons.nth(1).click()
  await expect(panel.locator('h2')).toHaveText('Make it your own')
  await buttons.nth(1).press('ArrowRight')
  await expect(buttons.nth(2)).toBeFocused()
  await buttons.nth(2).press('End')
  await expect(buttons.last()).toHaveAttribute('aria-current', 'step')
  await expect(panel.locator('[data-layout="4"] img').first()).toBeVisible()
  await expect
    .poll(() =>
      panel
        .locator('img')
        .first()
        .evaluate((im: HTMLImageElement) => im.naturalWidth),
    )
    .toBeGreaterThan(0)
  await buttons.last().press('ArrowRight')
  await expect(buttons.first()).toHaveAttribute('aria-current', 'step')
})
test('analytics chart keyboard, pointer, log action and tooltip bounds', async ({ demo }) => {
  const panel = await demo('marketing-hero-analytics')
  const plot = panel.getByRole('slider')
  await panel.getByRole('button', { name: 'View chart' }).click()
  await expect(plot).toBeFocused()
  await plot.press('Home')
  await expect(plot).toHaveAttribute('aria-valuenow', '0')
  await plot.press('ArrowRight')
  await expect(plot).toHaveAttribute('aria-valuenow', '1')
  await plot.press('End')
  await expect(plot).toHaveAttribute('aria-valuenow', (await plot.getAttribute('aria-valuemax'))!)
  const tooltip = panel.getByRole('tooltip')
  await expect(tooltip).toContainText('Visitors')
  const frame = (await panel.locator('.cu-dash').boundingBox())!
  const tip = (await tooltip.boundingBox())!
  expect(tip.x + tip.width).toBeLessThanOrEqual(frame.x + frame.width + 1)
  expect(tip.y + tip.height).toBeLessThanOrEqual(frame.y + frame.height + 1)
  await plot.press('Escape')
  await expect(tooltip).toHaveCount(0)
  await plot.click({ position: { x: 10, y: 20 } })
  await expect(tooltip).toBeVisible()
  await panel.getByRole('button', { name: 'Read logs' }).click()
  await expect(panel.locator('output')).toContainText(/GET|POST/)
})
test('sticky links scroll to the correct project panel and keep active state', async ({ demo }) => {
  const panel = await demo('feature-sticky-section')
  const links = panel.locator('[data-slot="sticky-section-trigger"]')
  const sections = panel.locator('[data-slot="sticky-section-panel"]')
  expect(await links.count()).toBeGreaterThan(1)
  await links.last().click()
  await expect(links.last()).toHaveAttribute('aria-current', 'true')
  await expect(sections.last()).toBeInViewport({ ratio: 0.33 })
  await expect(sections.last()).toHaveAttribute(
    'id',
    (await links.last().getAttribute('aria-controls'))!,
  )
  await links.first().click()
  await expect(sections.first()).toBeInViewport({ ratio: 0.33 })
})
test('code example copies raw text without highlighted markup', async ({ demo, page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text: string) => {
          ;(window as any).__snippet = text
        },
      },
    }),
  )
  const panel = await demo('marketing-feature-code')
  const raw = await panel.locator('pre code').textContent()
  expect(raw!.length).toBeGreaterThan(40)
  await panel.getByRole('button', { name: 'Copy code snippet' }).click()
  await expect.poll(() => page.evaluate(() => (window as any).__snippet)).toBe(raw)
})
test('authentication block validates locally and clears its example field', async ({ demo, page }) => {
  const panel = await demo('authentication-01')
  const form = panel.locator('form')
  const sent: string[] = []
  page.on('request', (r) => {
    if (r.method() === 'POST') sent.push(r.url())
  })
  await expect(form.locator(':invalid').first()).toBeAttached()
  await panel.getByLabel('Email', { exact: true }).fill('example@example.invalid')
  await panel.locator('input[type=password]').fill('fictional-field-for-test')
  await expect(form.locator(':invalid')).toHaveCount(0)
  await panel.getByRole('button', { name: 'Sign in' }).click()
  await expect(panel.getByRole('status')).toContainText('locally')
  await expect(panel.locator('input[type=password]')).toHaveValue('')
  expect(sent).toEqual([])
})
