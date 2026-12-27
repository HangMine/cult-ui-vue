import { test as base, expect, type Locator, type Page } from '@playwright/test'
export { expect }
export async function changeGallerySetting(page: Page, name: string) {
  const menu = page.locator('.lab-header .lab-mobile.lab-icon')
  const mobile = await menu.isVisible()
  if (mobile) await menu.click()
  await page
    .locator(mobile ? '.lab-drawer' : '.lab-header')
    .getByRole('button', { name })
    .click()
  await expect(page.locator('.lab-drawer')).toHaveCount(0)
}

export async function openDemo(page: Page, id: string) {
  await page.goto(process.env.CULT_TEST_URL + '/#/' + id)
  const demo = page.locator('[data-preview="' + id + '"]:not(.lab-compact)')
  await expect(demo).toBeVisible()
  await expect(demo.locator('.lab-preview-inner > :not(.lab-loading)').first()).toBeAttached()
  await expect(demo.locator('.lab-error')).toHaveCount(0)
  test.info().annotations.push({ type: 'demo', description: id })
  return demo
}
export const test = base.extend<{ demo: (id: string) => Promise<Locator>; pageErrors: string[] }>({
  pageErrors: [
    async ({ page }, use) => {
      const errors: string[] = []
      page.on('pageerror', (error) => errors.push(error.message))
      page.on('console', (msg) => {
        if (msg.type() === 'error' && !/WebGL|Failed to load resource:.*favicon/i.test(msg.text()))
          errors.push(msg.text().slice(0, 400))
      })
      await use(errors)
      expect(errors).toEqual([])
    },
    { auto: true },
  ],
  demo: async ({ page }, use) => use((id: string) => openDemo(page, id)),
})
