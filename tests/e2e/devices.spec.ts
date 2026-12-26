import { test, expect } from './fixture'
test('phone frame, size and island interaction', async ({ demo }) => {
  const v = await demo('apple-iphone-17-pro'),
    island = v.getByRole('button', { name: 'Dynamic Island' })
  await island.click()
  await expect(island).toHaveAttribute('data-size', 'expanded')
  await v.getByLabel('Island size').selectOption('ultra')
  await expect(island.locator('.cu-phone-skip')).toBeVisible()
  await island.press('Enter')
  await expect(island).toHaveAttribute('data-size', 'default')
  await v.getByLabel('Frame color').selectOption('blue')
  await expect(v.locator('.cu-phone')).toHaveAttribute('data-frame', 'blue')
})
test('watch detail expires, compass rotates', async ({ demo }) => {
  const v = await demo('apple-watch-ultra')
  await v.getByRole('button', { name: 'Rotate compass' }).click()
  await expect(v.locator('.cu-watch-compass')).toHaveAttribute('style', /15deg/)
  await v.getByRole('button', { name: 'Altitude' }).click()
  await expect(v.getByRole('status')).toContainText('1,247')
  await expect(v.getByRole('status')).toContainText('10:09')
})
test('keyboard is local to its preview', async ({ demo, page }) => {
  const v = await demo('apple-keyboard')
  if (page.viewportSize()!.width <= 420) {
    await v.getByRole('button', { name: 'Enlarge keyboard' }).click()
    await expect(v.getByRole('button', { name: 'Fit keyboard' })).toBeVisible()
  }
  await v.getByRole('button', { name: 'V', exact: true }).click()
  await expect(v.locator('output')).toHaveText('V')
  await v.getByRole('button', { name: 'V', exact: true }).press('a')
  await expect(v.locator('output')).toHaveText('A')
  await page.evaluate(() => {
    ;(document.activeElement as HTMLElement)?.blur()
  })
  await page.keyboard.press('b')
  await expect(v.locator('output')).toHaveText('A')
})
test('display has an interactive dock and four modes', async ({ demo }) => {
  const v = await demo('apple-pro-display-xdr')
  const apps = v.getByRole('group', { name: 'Applications' })
  await expect(apps.getByRole('button')).toHaveCount(6)
  await apps.getByRole('button', { name: 'Prism' }).click()
  await expect(v).toContainText('Selected · Prism')
  const screen = v.locator('.cu-studio-screen')
  for (const mode of ['photo', 'gradient', 'grading', 'wallpaper']) {
    await v.getByRole('button', { name: 'Cycle demo screen content' }).click()
    await expect(screen).toHaveAttribute('data-mode', mode)
  }
})
test('browser tab changes and local wallpaper is valid CSS', async ({ demo }) => {
  const v = await demo('mock-browser-window')
  const bg = await v
    .locator('.cu-browser-content>div')
    .evaluate((el) => getComputedStyle(el).backgroundImage)
  expect(bg).toContain('data:image/svg+xml')
  await v.getByRole('button', { name: 'Journal' }).click()
  await expect(v.locator('.cu-address')).toContainText('/journal')
})
