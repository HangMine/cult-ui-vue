import { test, expect } from './fixture'
import type { Locator } from '@playwright/test'

async function ink(board: Locator) {
  return board.evaluate((canvas: HTMLCanvasElement) => {
    const { width, height } = canvas
    const px = canvas.getContext('2d')!.getImageData(0, 0, width, height).data
    let lights = 0,
      stroke = 0,
      signature = 0
    for (let i = 0; i < px.length; i += 4) {
      if (px[i + 1] > 185 && px[i] < 115) {
        lights++
        signature = (signature + (i + 1) * px[i + 1]) % 2147483647
      }
      if (px[i] > 185 && px[i + 1] > 150 && px[i + 2] < 155) stroke++
    }
    return { lights, stroke, signature }
  })
}

test('lightboard draws distinct numeric and local Chinese glyphs and survives rotation', async ({
  demo,
  page,
}) => {
  const panel = await demo('lightboard')
  const board = panel.locator('canvas.cu-lightboard')
  const input = panel.getByRole('textbox', { name: 'Message' })
  await input.fill('0123456789')
  await expect(board).toHaveAttribute('data-font', '7segment')
  await expect.poll(async () => (await ink(board)).lights).toBeGreaterThan(50)
  const digits = await ink(board)
  await input.fill('9876543210')
  await expect.poll(async () => (await ink(board)).signature).not.toBe(digits.signature)
  await input.fill('你好')
  await expect(board).toHaveAttribute('data-font', 'default')
  await expect(board).toHaveAccessibleName('你好')
  await expect.poll(async () => (await ink(board)).lights).toBeGreaterThan(60)
  const original = (await ink(board)).signature
  await input.fill('上海')
  await expect.poll(async () => (await ink(board)).signature).not.toBe(original)
  await page.setViewportSize({ width: 760, height: 360 })
  await board.scrollIntoViewIfNeeded()
  await expect.poll(async () => (await ink(board)).lights).toBeGreaterThan(60)
  await input.fill('')
  await expect(board).toHaveAccessibleName('Lightboard')
  await expect.poll(async () => (await ink(board)).lights).toBe(0)
})

test('lightboard shares playback state with toolbar, keyboard and reduced motion preferences', async ({
  demo,
  page,
}) => {
  const panel = await demo('lightboard')
  const canvas = panel.locator('canvas.cu-lightboard')
  await expect(canvas).toHaveAttribute('aria-pressed', 'true')
  await panel.getByRole('button', { name: 'Play', exact: true }).click()
  await expect(canvas).toHaveAttribute('aria-pressed', 'false')
  const before = await ink(canvas)
  await expect.poll(async () => (await ink(canvas)).signature).not.toBe(before.signature)
  await canvas.click()
  await expect(panel.getByRole('button', { name: 'Play', exact: true })).toBeVisible()
  await canvas.press('Space')
  await expect(panel.getByRole('button', { name: 'Pause', exact: true })).toBeVisible()
  await panel.getByRole('button', { name: 'Pause', exact: true }).click()
  await expect(canvas).toHaveAttribute('aria-pressed', 'true')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await canvas.press('Enter')
  await expect(canvas).toHaveAttribute('aria-pressed', 'false')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(canvas).toHaveAttribute('aria-pressed', 'true')
})

test('lightboard keyboard painting, erasing and resetting act on the rendered cells', async ({
  demo,
}) => {
  const panel = await demo('lightboard')
  const canvas = panel.locator('canvas.cu-lightboard')
  await panel.getByRole('textbox', { name: 'Message' }).fill('')
  await panel.getByRole('button', { name: 'Draw' }).click()
  await canvas.press('ArrowRight')
  await canvas.press('Space')
  const after = (await ink(canvas)).stroke
  expect(after).toBeGreaterThan(0)
  await canvas.press('Delete')
  expect((await ink(canvas)).stroke).toBe(0)
  await canvas.press('ArrowDown')
  await canvas.press('Enter')
  await canvas.press('ArrowRight')
  await canvas.press('Enter')
  expect((await ink(canvas)).stroke).toBeGreaterThan(after)
  await panel.getByRole('button', { name: 'Reset' }).click()
  expect((await ink(canvas)).stroke).toBe(0)
})

test('lightboard paints connected pointer strokes across fast movements', async ({ demo, page }) => {
  const panel = await demo('lightboard')
  const canvas = panel.locator('canvas.cu-lightboard')
  await panel.getByRole('button', { name: 'Draw' }).click()
  await canvas.scrollIntoViewIfNeeded()
  await expect(canvas).toHaveCSS('touch-action', 'none')
  const box = (await canvas.boundingBox())!
  await page.mouse.move(box.x + 5, box.y + 10)
  await page.mouse.down()
  await page.mouse.move(box.x + Math.min(145, box.width * 0.7), box.y + box.height - 12)
  await page.mouse.up()
  expect((await ink(canvas)).stroke).toBeGreaterThan(140)
  await panel.getByRole('button', { name: 'Reset' }).click()
  expect((await ink(canvas)).stroke).toBe(0)
  await panel.getByRole('button', { name: 'Draw' }).click()
  await expect(canvas).toHaveCSS('touch-action', 'auto')
})
