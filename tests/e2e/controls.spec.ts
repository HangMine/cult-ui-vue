import { test, expect } from './fixture'

test('the workspace drawer returns keyboard focus and preserves selection when reopened', async ({
  demo,
}) => {
  const panel = await demo('side-panel')
  const button = panel.getByRole('button', { name: 'Workspace' })
  const item = panel.getByRole('button', { name: 'Research notes' })
  const drawer = panel.locator('.cu-side-drawer')
  await expect(drawer).toHaveJSProperty('inert', true)
  await button.press('Enter')
  await expect(drawer).toHaveJSProperty('inert', false)
  await expect(button).toHaveAttribute('aria-expanded', 'true')
  expect(await button.getAttribute('aria-controls')).toBe(
    await panel.locator('.cu-side-drawer').getAttribute('id'),
  )
  await item.press('Enter')
  await expect(item).toHaveAttribute('aria-pressed', 'true')
  await item.press('Escape')
  await expect(button).toBeFocused()
  await expect(drawer).toHaveJSProperty('inert', true)
  await item.evaluate((el: HTMLElement) => el.focus())
  await expect(button).toBeFocused()
  await button.press('Space')
  await expect(item).toHaveAttribute('aria-pressed', 'true')
})

test('the expandable toolbar carries settings between tabs and collapses with Escape', async ({
  demo,
}) => {
  const panel = await demo('toolbar-expandable')
  const type = panel.getByRole('tab', { name: 'Type' })
  await type.click()
  const slider = panel.getByRole('slider', { name: 'Text size' })
  await slider.press('End')
  await expect(slider).toHaveValue('36')
  await type.press('ArrowRight')
  const preview = panel.getByRole('tab', { name: 'Preview' })
  await expect(preview).toBeFocused()
  await expect(panel.getByText('A new idea.')).toHaveCSS('font-size', '36px')
  await preview.press('Escape')
  await expect(panel.getByRole('button', { name: 'Expand' })).toHaveAttribute('aria-expanded', 'false')
  await expect(preview).toBeFocused()
})

test('family popover commits a choice and restores keyboard focus', async ({ demo }) => {
  const panel = await demo('family-button')
  const actions = panel.getByRole('button', { name: 'Actions' })
  await actions.click()
  await panel.getByRole('button', { name: 'Bookmark' }).click()
  await expect(panel.getByRole('status')).toHaveText('Bookmark')
  await expect(actions).toBeFocused()
  await actions.press('Space')
  await panel.getByRole('button', { name: 'Star' }).press('Escape')
  await expect(actions).toBeFocused()
  await expect(actions).toHaveAttribute('aria-expanded', 'false')
})

test('copy keeps a selected fallback when blocked and can recover on the next request', async ({
  demo,
  page,
}) => {
  await page.addInitScript(() => {
    let reject = true
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        async writeText(value: string) {
          if (reject) {
            reject = false
            throw new DOMException('Blocked', 'NotAllowedError')
          }
          document.body.dataset.copied = value
        },
      },
    })
  })
  const panel = await demo('copy-button')
  const copy = panel.getByRole('button', { name: 'Copy command' })
  const manual = panel.getByRole('textbox', { name: 'Manual copy' })
  await copy.click()
  await expect(manual).toBeFocused()
  await expect(manual).toHaveValue('npm i vue')
  expect(
    await manual.evaluate((el: HTMLTextAreaElement) =>
      el.value.slice(el.selectionStart, el.selectionEnd),
    ),
  ).toBe('npm i vue')
  await manual.press('Escape')
  await expect(copy).toBeFocused()
  await expect(manual).toHaveCount(0)
  await copy.click()
  await expect(page.locator('body')).toHaveAttribute('data-copied', 'npm i vue')
  await expect(panel.getByRole('status')).toHaveText('Copied')
})

test('input wrappers preserve leading icons and independent multiline editing', async ({ demo }) => {
  const panel = await demo('halo-input')
  const email = panel.getByRole('textbox', { name: 'Email' })
  const notes = panel.getByRole('textbox', { name: 'Notes' })
  await email.fill('studio@example.test')
  await notes.fill('One\nTwo')
  await expect(email).toHaveValue('studio@example.test')
  await expect(notes).toHaveValue('One\nTwo')
})

test('field validation connects live error and help text to the input', async ({ demo }) => {
  const panel = await demo('halo-field')
  const input = panel.getByRole('textbox', { name: 'Workspace' })
  const hint = await input.evaluate(
    (el) => document.getElementById(el.getAttribute('aria-describedby')!)?.textContent,
  )
  await input.fill('ab ')
  await expect(input).toHaveAttribute('aria-invalid', 'true')
  await expect(input).toHaveAccessibleDescription('Use at least three characters.')
  await input.fill('Studio')
  await expect(input).not.toHaveAttribute('aria-invalid', 'true')
  await expect(input).toHaveAccessibleDescription(hint!.trim())
})

test('the switch follows keyboard and pointer activation', async ({ demo }) => {
  const panel = await demo('halo-switch')
  const toggle = panel.getByRole('switch', { name: 'Live updates' })
  await expect(toggle).toBeChecked()
  await toggle.press('Space')
  await expect(toggle).not.toBeChecked()
  await toggle.click()
  await expect(toggle).toBeChecked()
})

test('the period filter retains exactly one active segment', async ({ demo }) => {
  const panel = await demo('halo-segmented')
  const active = panel.locator('[data-state="on"]')
  await expect(active).toHaveText('Week')
  await panel.getByText('Month').click()
  await expect(active).toHaveText('Month')
  await panel.getByText('Month').click()
  await expect(active).toHaveText('Month')
})

test('progress exposes both range endpoints and the matching visual percentage', async ({ demo }) => {
  const panel = await demo('halo-progress')
  const track = panel.getByRole('progressbar', { name: 'Uploading assets' })
  const slider = panel.getByRole('slider')
  await expect(track).toHaveAttribute('aria-valuenow', '67')
  for (const [key, value] of [
    ['End', '100'],
    ['Home', '0'],
  ]) {
    await slider.press(key!)
    await expect(track).toHaveAttribute('aria-valuenow', value!)
    await expect(panel.getByText(value + '%', { exact: true })).toBeVisible()
  }
})

test('a dismissed notification can be opened again', async ({ demo }) => {
  const panel = await demo('halo-notification')
  await panel.getByRole('button', { name: 'Dismiss' }).click()
  await expect(panel.getByText('Update available')).toHaveCount(0)
  await panel.getByRole('button', { name: 'Show notification' }).click()
  await expect(panel.getByRole('status')).toBeVisible()
  await expect(panel.getByRole('status').locator('strong [aria-hidden]')).toHaveText('Update available')
})

test('the base select renders the portal, commits a choice and cancels a subsequent change', async ({
  demo,
  page,
}) => {
  const panel = await demo('base-select')
  const trigger = panel.getByRole('combobox', { name: 'Theme' })
  await expect(trigger).toHaveText('Light')
  await trigger.click()
  await page.getByRole('option', { name: 'Dark', exact: true }).click()
  await expect(trigger).toHaveText('Dark')
  await trigger.press('Enter')
  await expect(page.getByRole('listbox')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveText('Dark')
})

test('tooltip opens on focus and Escape preserves the current selection', async ({ demo, page }) => {
  const panel = await demo('base-tooltip')
  const button = panel.getByRole('button', { name: 'Favorite' })
  await button.focus()
  await expect(page.getByRole('tooltip')).toHaveText('Add to favorites')
  await button.press('Escape')
  await expect(page.getByRole('tooltip')).toHaveCount(0)
  await expect(button).toBeFocused()
  await button.press('Enter')
  await expect(button).toHaveAttribute('aria-pressed', 'true')
})

test('directional tabs advance and reverse the content animation', async ({ demo }) => {
  const panel = await demo('direction-aware-tabs')
  await panel.getByRole('tab', { name: 'Month' }).click()
  await expect(panel.getByRole('tabpanel')).toHaveText('31,568 visits')
  await panel.getByRole('tab', { name: 'Month' }).press('ArrowLeft')
  await expect(panel.getByRole('tabpanel')).toHaveText('8,302 visits')
  await expect(panel.locator('.cu-dir-tabs')).toHaveCSS('--cu-direction', '-1')
})

test('halo tabs retain the selected panel while roving via Home and End', async ({ demo }) => {
  const panel = await demo('halo-tabs')
  await panel.getByRole('tab', { name: 'Profile' }).press('End')
  const billing = panel.getByRole('tab', { name: 'Billing' })
  await expect(billing).toBeFocused()
  await expect(panel.getByRole('tabpanel')).toHaveText('Review invoices and payments.')
  await billing.press('Home')
  await expect(panel.getByRole('tabpanel')).toHaveText('Manage your public information.')
})

test('dock cards can be toggled independently and report their selected state', async ({ demo }) => {
  const panel = await demo('dock')
  const events = panel.getByRole('button', { name: 'Events' })
  const mail = panel.getByRole('button', { name: 'Mail' })
  await events.click()
  await mail.press('Enter')
  await expect(events).toHaveAttribute('aria-pressed', 'true')
  await mail.press('Space')
  await expect(mail).toHaveAttribute('aria-pressed', 'false')
  await expect(events).toHaveAttribute('aria-pressed', 'true')
})

test('voting and retracting restore the feature count', async ({ demo }) => {
  const panel = await demo('feature-voting')
  const vote = panel.getByRole('button', { name: /Vote for Figma library/ })
  await expect(vote).toHaveAccessibleName(/33$/)
  await vote.click()
  await expect(vote).toHaveAccessibleName(/34$/)
  await expect(vote).toHaveAttribute('aria-pressed', 'true')
  await vote.press('Enter')
  await expect(vote).toHaveAccessibleName(/33$/)
  await expect(vote).toHaveAttribute('aria-pressed', 'false')
})

test('timer pauses, resumes and resets without wall clock sleeps', async ({ demo, page }) => {
  const start = new Date('2026-01-01T10:00:00Z')
  await page.clock.install({ time: start })
  const panel = await demo('timer')
  const display = panel.getByRole('timer')
  await page.clock.pauseAt(new Date(start.getTime() + 60000))
  await panel.getByRole('button', { name: 'Start' }).click()
  await page.clock.fastForward(2650)
  await expect(display).toHaveText('02.65')
  await panel.getByRole('button', { name: 'Pause' }).click()
  await page.clock.fastForward(3000)
  await expect(display).toHaveText('02.65')
  await panel.getByRole('button', { name: 'Start' }).click()
  await page.clock.fastForward(1000)
  await expect(display).toHaveText('03.65')
  await panel.getByRole('button', { name: 'Reset' }).click()
  await expect(display).toHaveText('00.00')
})

test('the rolling total updates once in the accessibility tree and visibly', async ({ demo }) => {
  const panel = await demo('rolling-number')
  await panel.getByRole('button', { name: 'Add' }).click()
  await expect(panel.locator('.cu-rolling .cu-sr-only')).toHaveText('12,737')
  await expect(panel.locator('.cu-rolling [aria-hidden]')).toHaveText('12,737')
  await panel.getByRole('button', { name: 'Subtract' }).click()
  await expect(panel.locator('.cu-rolling [aria-hidden]')).toHaveText('12,480')
})
