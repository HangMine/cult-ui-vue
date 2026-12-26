import { test, expect } from './fixture'
test('analytics shows separate pinned tooltips and keyboard values', async ({ demo }) => {
  const view = await demo('analytics-chart')
  const tips = view.locator('.cu-chart-tooltip')
  await expect(tips).toHaveCount(2)
  await expect
    .poll(async () =>
      tips.evaluateAll((list) => {
        const [a, b] = list.map((el) => el.getBoundingClientRect())
        return a.right <= b.left || a.bottom <= b.top || a.top >= b.bottom
      }),
    )
    .toBe(true)
  const hit = view.locator('.cu-chart-hit').first()
  await hit.focus()
  await expect(view.locator('.cu-chart-tooltip[data-hover=true]')).toContainText('8,420')
  await hit.press('Escape')
  await expect(tips).toHaveCount(2)
})
test('toolbar selection is communicated', async ({ demo }) => {
  const view = await demo('collab-toolbar')
  await view.getByRole('button', { name: 'layers' }).click()
  await expect(view.getByRole('status')).toHaveText(/layers/)
  await expect(view.getByRole('button', { name: 'desktop' })).toHaveAttribute('aria-pressed', 'false')
})
test('board supports keyboard order, moving and restoring focus', async ({ demo }) => {
  const view = await demo('kanban-board')
  const grip = view.locator('[data-kanban-card=design] .cu-kanban-grip')
  await grip.press('ArrowDown')
  await expect(view.locator('[data-kanban-column=todo] article').last()).toHaveAttribute(
    'data-kanban-card',
    'design',
  )
  await grip.press('ArrowRight')
  await expect(view.locator('[data-kanban-column=in-progress] article')).toHaveCount(3)
  await expect(grip).toBeFocused()
  await grip.press('ArrowRight')
  await expect(view.locator('[data-kanban-column=done] article')).toHaveCount(2)
  await view
    .locator('[data-kanban-card=design]')
    .getByRole('button', { name: /Previous/ })
    .click()
  await expect(view.locator('[data-kanban-column=done] article')).toHaveCount(1)
})
test('board moves a card by pointer capture', async ({ demo, page }) => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  const view = await demo('kanban-board')
  const grip = view.locator('[data-kanban-card=design] .cu-kanban-grip')
  await grip.scrollIntoViewIfNeeded()
  const a = (await grip.boundingBox())!,
    b = (await view.locator('[data-kanban-column=done]').boundingBox())!
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width / 2, b.y + 80, { steps: 14 })
  await page.mouse.up()
  await expect(view.locator('[data-kanban-column=done] [data-kanban-card=design]')).toBeVisible()
})
