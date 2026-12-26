import assert from 'node:assert/strict'
import { chromium, expect } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'

async function checkAccessible(page, selector) {
  // Wait for opening transitions before measuring colors and focus indicators.
  await page.evaluate(async () => {
    await document.fonts.ready
    await new Promise(requestAnimationFrame)
    await Promise.allSettled(
      document
        .getAnimations()
        .filter((a) => a.effect?.getComputedTiming().endTime < 2000)
        .map((a) => a.finished),
    )
  })
  const { violations } = await new AxeBuilder({ page })
    .include(selector)
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  assert.deepEqual(
    violations.map((v) => [v.id, v.nodes.map((n) => [n.target, n.failureSummary])]),
    [],
  )
}

export async function checkControls(url) {
  const browser = await chromium.launch()
  const errors = []
  try {
    const context = await browser.newContext({
      viewport: { width: 390, height: 824 },
      reducedMotion: 'reduce',
    })
    const page = await context.newPage()
    page.setDefaultTimeout(7000)
    page.setDefaultNavigationTimeout(45000)
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (m) => {
      if (m.type() === 'error' || /Hydration|\[Vue warn\]/i.test(m.text()))
        errors.push(m.text().slice(0, 260))
    })
    await page.route('**/*', (route) =>
      new URL(route.request().url()).hostname === '127.0.0.1'
        ? route.continue()
        : route.fulfill({ status: 204 }),
    )
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          async writeText(text) {
            document.documentElement.dataset.clipboard = text
          },
        },
      })
    })
    const button = (name) => page.getByRole('button', { name, exact: true })
    const output = page.locator('output')
    const root = page.locator('html')
    await page.goto(url)
    await button('Continue 0').waitFor()
    await checkAccessible(page, 'main')
    await button('Continue 0').click()
    await expect(button('Continue 1')).toHaveAttribute('data-slot', 'button')
    await expect(page.locator('button button')).toHaveCount(0)
    await expect(page.locator('.cu-beam-effect').first()).toBeAttached()
    await expect(page.locator('canvas').first()).toBeVisible()
    await button('Copy').click()
    await expect(root).toHaveAttribute('data-clipboard', 'Clipboard check')
    await expect(button('Copied')).toBeVisible()
    await page.getByRole('button', { name: /Choose color/ }).click()
    await button('#FF3B30').click()
    await expect(output).toContainText('#FF3B30')
    await page.keyboard.press('Escape')
    const trigger = button('Prompt library')
    await trigger.click()
    const search = page.getByLabel('Search prompts', { exact: true })
    await search.waitFor()
    await checkAccessible(page, '[data-slot="popover-content"]')
    await search.fill('Explain')
    const option = page.locator('[data-slot="command-item"]')
    await expect(option).toHaveCount(1)
    await search.press('ArrowDown')
    await search.press('Enter')
    await expect(output).toContainText('Explain this code')
    await expect(trigger).toBeFocused()
    await trigger.click()
    await button('New prompt').click()
    const dialog = page.getByRole('dialog', { name: 'New prompt' })
    await expect(dialog).toBeVisible()
    await expect(button('Save prompt')).toBeDisabled()
    await checkAccessible(page, '[data-slot="dialog-content"]')
    await dialog.getByLabel('Title').fill('Rewrite')
    await dialog.getByLabel('Content').fill('  ')
    await expect(button('Save prompt')).toBeDisabled()
    await dialog.getByLabel('Content').fill('Use plain English')
    await button('Save prompt').click()
    await expect(dialog).toHaveCount(0)
    await expect(trigger).toBeFocused()
    await trigger.click()
    await option.filter({ hasText: 'Rewrite' }).click()
    await expect(output).toContainText('Use plain English')
    await trigger.click()
    await page.locator('summary').click()
    await button('Remove Rewrite').click()
    await expect(option.filter({ hasText: 'Rewrite' })).toHaveCount(0)
    await page.keyboard.press('Escape')
    await button('Instructions').click()
    await option.filter({ hasText: 'Concise' }).click()
    await expect(output).toContainText('brief')
    await option.filter({ hasText: 'Concise' }).click()
    await expect(output).not.toContainText('brief')
    await page.keyboard.press('Escape')

    // Switch design tokens at runtime. Reka teleports the menu outside the app root.
    await page.addStyleTag({
      content: `
      :root { --primary: #065f46; --primary-foreground: #fff; --radius: 7px;
        --card: #f0f9ff; --card-foreground: #164e63; --ring: #16a34a;
        --secondary: #fdf2f8; --secondary-foreground: #9d174d; --input: #a21caf }
      :root.dark { --primary:#fcd34d; --primary-foreground:#000;
        --popover:#052e16; --popover-foreground:#dcfce7;
        --accent:#1e40af; --accent-foreground:#eff6ff; }
    `,
    })
    await expect(button('Host utility')).toHaveCSS('padding-left', '24px')
    await expect(button('Host utility')).toHaveCSS('background-color', 'rgb(6, 95, 70)')
    await expect(button('Primary')).toHaveCSS('background-color', 'rgb(6, 95, 70)')
    await expect(button('Primary')).toHaveCSS('border-radius', '7px')
    await expect(button('Secondary')).toHaveCSS('color', 'rgb(157, 23, 77)')
    await expect(page.locator('.cu-surface')).toHaveCSS('color', 'rgb(22, 78, 99)')
    await expect(page.locator('.cu-surface')).toHaveCSS('background-color', 'rgb(240, 249, 255)')
    await page.evaluate(() => document.documentElement.classList.add('dark'))
    await expect(button('Primary')).toHaveCSS('background-color', 'rgb(252, 211, 77)')
    await expect(button('Continue 1')).toHaveCSS('background-color', 'rgb(252, 211, 77)')
    await page.getByRole('combobox', { name: 'City' }).click()
    const menu = page.locator('.cu-select-menu')
    await expect(menu).toHaveCSS('background-color', 'rgb(5, 46, 22)')
    await expect(menu).toHaveCSS('color', 'rgb(220, 252, 231)')
    const lisbon = page.getByRole('option', { name: 'Lisbon' })
    await lisbon.hover()
    await expect(lisbon).toHaveCSS('background-color', 'rgb(30, 64, 175)')
    await expect(lisbon).toHaveCSS('color', 'rgb(239, 246, 255)')
    await lisbon.click()
    await expect(page.getByRole('combobox', { name: 'City' })).toContainText('Lisbon')
    assert.deepEqual(errors, [])
  } catch (error) {
    if (errors.length) console.error(errors.slice(0, 4))
    throw error
  } finally {
    await browser.close()
  }
}
