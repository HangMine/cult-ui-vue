import { test, expect } from './fixture'
test('Search filters a local list and clears via the dedicated control', async ({ demo }) => {
  const d = await demo('halo-search')
  const input = d.getByRole('textbox')
  await input.fill('halo')
  await input.press('Enter')
  await expect(d.getByText('Halo Button · Halo Card')).toBeVisible()
  await d.getByRole('button', { name: 'Clear' }).click()
  await expect(input).toHaveValue('')
  await expect(input).toBeFocused()
})
test('Prompt respects IME composition, line breaks and submit shortcut', async ({ demo }) => {
  const d = await demo('prompt-composer')
  const field = d.getByRole('textbox')
  await field.fill('用 Vue 写个灯牌')
  await field.dispatchEvent('compositionstart')
  await field.press('Control+Enter')
  await expect(field).toHaveValue('用 Vue 写个灯牌')
  await field.dispatchEvent('compositionend')
  const released = await field.evaluate((node) => {
    const event = new KeyboardEvent('keydown', {
      key: 'Enter',
      ctrlKey: true,
      bubbles: true,
      cancelable: true,
    })
    Object.defineProperty(event, 'keyCode', { value: 229 })
    return node.dispatchEvent(event)
  })
  expect(released).toBe(true)
  await expect(field).toHaveValue('用 Vue 写个灯牌')
  await field.press('End')
  await field.press('Enter')
  await field.press('A')
  await expect(field).toHaveValue(/灯牌\n/i)
  await field.press('Control+Enter')
  await expect(field).toHaveValue('')
  await expect(d.locator('.cu-surface')).toContainText('用 Vue 写个灯牌')
})
test('File input filters invalid types and supports local removal', async ({ page, demo }) => {
  const d = await demo('halo-dropzone')
  const outgoing: string[] = []
  page.on('request', (r) => {
    if (!['GET', 'HEAD'].includes(r.method())) outgoing.push(r.url())
  })
  const input = d.locator('input[type=file]')
  await input.setInputFiles({
    name: 'invalid.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('Demo'),
  })
  await expect(d.getByText('File type not supported')).toBeVisible()
  await input.setInputFiles({
    name: 'report.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('Demo'),
  })
  await expect(d.getByText('report.pdf', { exact: true })).toBeVisible()
  await d.getByRole('button', { name: 'Remove report.pdf' }).click()
  await expect(d.locator('.cu-upload-row')).toHaveCount(0)
  expect(outgoing).toEqual([])
})
test('Color picker preserves exact HEX and accepts HSL', async ({ page, demo }) => {
  const d = await demo('color-picker')
  await d.getByRole('button').click()
  await page.getByRole('button', { name: '#5856D6' }).click()
  await expect(d.getByText('#5856D6')).toBeVisible()
  const text = page.getByRole('textbox', { name: 'HEX or HSL' })
  await text.fill('hsl(120, 100%, 50%)')
  await text.press('Enter')
  await expect(d.getByText('#00FF00')).toBeVisible()
  await text.fill('not a color')
  await expect(text).toHaveAttribute('aria-invalid', 'true')
  await text.press('Tab')
  await expect(d.getByText('#00FF00')).toBeVisible()
})
test('Shader retains a colored fallback without WebGL', async ({ page, demo }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'WebGL2RenderingContext', { value: undefined, configurable: true })
  })
  const d = await demo('ai-blob-warp')
  await expect(d.locator('.cu-shader')).toHaveAttribute('data-shader', 'fallback')
  await expect(d.locator('.cu-shader')).toHaveCSS('background-image', /conic-gradient/)
})
test('Notifications can be dismissed and toast actions remain separate', async ({ page, demo }) => {
  const d = await demo('halo-toast')
  await d.getByText('Show toast').click()
  await d.getByText('Error').click()
  await expect(page.locator('.cu-toaster .cu-notice')).toHaveCount(2)
  await page.getByRole('button', { name: 'Dismiss' }).first().click()
  await expect(page.locator('.cu-toaster .cu-notice')).toHaveCount(1)
})
test('Onboarding requires a choice and supports reverse navigation', async ({ demo }) => {
  const d = await demo('onboarding')
  const next = d.getByRole('button', { name: 'Next' })
  await next.click()
  await next.click()
  await expect(next).toBeDisabled()
  await d.getByRole('radio', { name: 'A team' }).check()
  await next.click()
  await expect(d.getByText('Team workspace')).toBeVisible()
  await d.getByRole('button', { name: 'Back' }).click()
  await expect(d.getByRole('radio', { name: 'A team' })).toBeChecked()
})
test('Intro opens a dialog and moves through all steps', async ({ demo, page }) => {
  const d = await demo('intro-disclosure')
  await d.getByRole('button').click()
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByText('Find a component')).toBeVisible()
  await dialog.getByText('Next', { exact: true }).click()
  await dialog.getByText('Next', { exact: true }).click()
  await dialog.getByText('Finish', { exact: true }).click()
  await expect(dialog).toHaveCount(0)
})
