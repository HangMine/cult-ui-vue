import { test, expect } from './fixture'
test('typewriter renders the full word in reduced motion, without array punctuation', async ({
  demo,
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const view = await demo('typewriter')
  await expect(view.locator('.cu-typewriter span[aria-hidden]')).toHaveText('Make it delightful.')
  await expect(view.locator('.cu-sr-only')).toHaveText('Make it delightful.')
})
test('all five pixel fonts load locally and keyboard focus swaps the font', async ({ demo, page }) => {
  const view = await demo('pixel-heading-word')
  const header = view.locator('.cu-pixel-heading')
  await expect(header.locator('[data-font-label]')).toHaveText('square')
  await header.focus()
  await expect(header.locator('[data-font-label]')).toHaveText('circle')
  await header.blur()
  await expect(header.locator('[data-font-label]')).toHaveText('square')
  const ok = await page.evaluate(async () =>
    Promise.all(
      ['Circle', 'Grid', 'Line', 'Square', 'Triangle'].map(async (family) => {
        const [face] = await document.fonts.load('500 40px "CU Pixel ' + family + '"')
        return face?.status
      }),
    ),
  )
  expect(ok).toEqual(Array(5).fill('loaded'))
})
test('each motion variant has a visible heading', async ({ demo }) => {
  const view = await demo('text-animate')
  for (const type of [
    'whipIn',
    'whipInUp',
    'shiftInUp',
    'calmInUp',
    'rollIn',
    'popIn',
    'fadeIn',
    'fadeInUp',
  ]) {
    await view.locator('select').selectOption(type)
    await expect(view.getByRole('heading', { name: 'Hello, Vue.' })).toHaveAttribute(
      'data-effect',
      type,
    )
  }
})
