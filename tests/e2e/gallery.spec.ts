import { test, expect, changeGallerySetting } from './fixture'
import items from '../../catalog/library.json' with { type: 'json' }
import upstream from '../../catalog/upstream.json' with { type: 'json' }
import { readFileSync } from 'node:fs'
import metadata from '../../package.json' with { type: 'json' }
const { version } = metadata

test('gallery navigates by mouse, survives reload and restores local preferences', async ({ page }) => {
  await page.goto(process.env.CULT_TEST_URL!)
  await expect(page.locator('.lab-tile-link')).toHaveCount(items.length)
  const first = page.locator('.lab-tile').first()
  await first.locator('.lab-save').click()
  await expect(first.locator('.lab-save')).toHaveAttribute('aria-pressed', 'true')
  await first.locator('.lab-compact').evaluate((el) => {
    const { x, y, width, height } = el.getBoundingClientRect()
    const node = document.elementFromPoint(x + width / 2, y + height / 2)
    if (!node?.closest('a')?.classList.contains('lab-tile-link'))
      throw new Error('Nested preview intercepted a click')
  })
  await first.locator('.lab-tile-link').click()
  await expect(page).toHaveURL(/\/components\/lightboard\/$/)
  await expect(page.getByRole('textbox', { name: 'Message' })).toBeVisible()
  await changeGallerySetting(page, 'Toggle theme')
  await changeGallerySetting(page, 'Switch to Chinese')
  await page.reload()
  await expect(page.locator('html')).toHaveClass(/dark/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
  await expect(page.locator('.lab-detail-head [aria-pressed]')).toHaveAttribute('aria-pressed', 'true')
  if (page.viewportSize()!.width < 950)
    await page.getByRole('button', { name: '菜单', exact: true }).click()
  await page.getByRole('link', { name: /我的收藏/ }).click()
  await expect(page.locator('.lab-tile')).toHaveCount(1)
  await page.locator('.lab-save').click()
  await expect(page.locator('.lab-empty')).toBeVisible()
})

test('search leaves composition arrows and confirmation to the input method', async ({ page }) => {
  await page.goto(process.env.CULT_TEST_URL!)
  await page.locator('.lab-search').click()
  const search = page.getByRole('dialog').getByRole('combobox')
  await search.fill('halo')
  await expect(search).toHaveAttribute('aria-activedescendant', 'lab-result-0')
  const uncancelled = await search.evaluate((field) => {
    const fire = (key: string, afterEnd = false) => {
      const event = new KeyboardEvent('keydown', {
        key,
        isComposing: !afterEnd,
        bubbles: true,
        cancelable: true,
      })
      if (afterEnd) Object.defineProperty(event, 'keyCode', { value: 229 })
      return field.dispatchEvent(event)
    }
    return [fire('ArrowDown'), fire('ArrowUp'), fire('Enter'), fire('Enter', true)]
  })
  expect(uncancelled).toEqual([true, true, true, true])
  await expect(search).toBeFocused()
  await expect(search).toHaveAttribute('aria-activedescendant', 'lab-result-0')
  await search.fill('点阵灯牌')
  await search.press('Enter')
  await expect(page).toHaveURL(/\/components\/lightboard\/$/)
})

test('search matches old aliases, supports arrows and handles empty results', async ({ page }) => {
  await page.goto(process.env.CULT_TEST_URL!)
  await page.locator('.lab-search').waitFor()
  await page.keyboard.press('Control+k')
  const input = page.getByRole('combobox', { name: 'Component name' })
  await expect(input).toBeFocused()
  await input.fill('zzzz-missing')
  await expect(page.getByText('No results.', { exact: false })).toBeVisible()
  await input.fill('halo')
  await input.press('ArrowDown')
  await expect(input).toHaveAttribute('aria-activedescendant', 'lab-result-1')
  await input.press('ArrowUp')
  await expect(input).toHaveAttribute('aria-activedescendant', 'lab-result-0')
  const alias = Object.entries(upstream.aliases)[0]
  await input.fill(alias[0])
  await input.press('Enter')
  await expect(page).toHaveURL(new RegExp('/components/' + alias[1] + '/$'))
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.keyboard.press('/')
  await expect(input).toBeFocused()
  await input.press('Escape')
  await expect(input).toHaveCount(0)
})
test('examples and component sources are selectable, copy fallback remains usable', async ({
  demo,
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async () => {
          throw new Error('Access denied')
        },
      },
    }),
  )
  await demo('halo-button')
  const controls = page.locator('.lab-toolrow')
  await controls.getByRole('button', { name: 'Example' }).click()
  const sample = page.locator('.lab-code')
  await expect(sample).toContainText('Deploy project')
  await controls.getByRole('button', { name: 'Copy code' }).click()
  const textarea = controls.getByRole('textbox', { name: 'Manual copy' })
  await expect(textarea).toBeFocused()
  await expect(textarea).toHaveValue((await sample.textContent())!)
  await textarea.press('Escape')
  await controls.getByRole('button', { name: 'Source', exact: true }).click()
  await expect(sample).toContainText('loadingStaggerSec')
  const usage = page.locator('.quick-example code')
  await expect(usage).toContainText("from './cult-ui/items/halo-button'")
  await page.locator('.quick-methods').getByRole('button', { name: 'Package' }).click()
  await expect(usage).toContainText('cult-ui-vue/styles/halo-button.css')
  await controls.getByRole('button', { name: 'Preview' }).click()
  await expect(page.locator('.cu-halo-button')).toBeVisible()
  await controls.getByRole('button', { name: 'Replay' }).click()
  await expect(page.locator('.cu-halo-button')).toBeEnabled()
})

test('API details show slots and required properties and switch between compound parts', async ({
  demo,
  page,
}) => {
  await demo('lightboard')
  const reference = page.locator('.lab-reference')
  await reference.locator('summary').click()
  await expect(reference.locator('dt').first()).toContainText('text')
  await expect(reference.locator('dt').first()).toContainText('required')
  await demo('halo-button')
  await reference.locator('summary').click()
  await expect(reference).toContainText('@click')
  await expect(reference).toContainText('#trailing')
  await demo('marketing-hero-analytics')
  await reference.locator('summary').click()
  await reference.getByRole('combobox').selectOption({ label: 'AnalyticsHeroChart' })
  await expect(reference.locator('dt').first()).toContainText('data')
  await demo('terminal-animation')
  await reference.locator('summary').click()
  await reference.getByRole('combobox').selectOption({ label: 'TerminalAnimationOutput' })
  await expect(reference).toContainText('#renderLine')
  await expect(reference).toContainText('{ line, index, visible }')
  await demo('feature-sticky-section')
  await reference.locator('summary').click()
  await reference.getByRole('combobox').selectOption({ label: 'StickySection.Root' })
  await expect(reference).toContainText('scrollToPanel')
  await expect(reference).toContainText('@valueChange')
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0)
})

test('installer serves the exact tarball and both forms of the source registry', async ({
  demo,
  page,
}) => {
  await demo('halo-button')
  await page.locator('.lab-detail-row button').click()
  const dialog = page.getByRole('dialog', { name: 'Install Halo Button' })
  await expect(dialog).toBeVisible()
  expect(await dialog.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1)
  const file = 'cult-ui-vue-' + version + '.tgz'
  const data = async (name: string, path: string) => {
    const a = dialog.getByRole('link', { name: new RegExp(name) })
    await expect(a).toHaveAttribute('download', path.split('/').at(-1)!)
    const res = await page.request.get(new URL((await a.getAttribute('href'))!, page.url()).href)
    expect(res.status()).toBe(200)
    expect((await res.body()).equals(readFileSync('site/' + path))).toBe(true)
  }
  await dialog.getByRole('button', { name: 'Package', exact: true }).click()
  await data('Download package', file)
  await expect(dialog).toContainText('Vue ' + metadata.peerDependencies.vue)
  await dialog.getByRole('button', { name: 'Source files' }).click()
  await data('Download JSON', 'r/halo-button-demo.json')
  await dialog.getByRole('checkbox').uncheck()
  await data('Download JSON', 'r/halo-button.json')
  await expect(dialog).toContainText('shadcn-vue@2.9.0 add ./halo-button.json')
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
})
