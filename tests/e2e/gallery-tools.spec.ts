import { readFileSync } from 'node:fs'
import type { Page } from '@playwright/test'
import { test, expect, changeGallerySetting } from './fixture'
import items from '../../catalog/library.json' with { type: 'json' }
import metadata from '../../package.json' with { type: 'json' }

const read = (file: string) => readFileSync(file, 'utf8').replaceAll('\r', '')

async function menu(page: Page) {
  const mobile = page.locator('.lab-header .lab-mobile.lab-icon')
  if (await mobile.isVisible()) await mobile.click()
  const nav = page.locator('.lab-nav:visible')
  await expect(nav).toHaveCount(1)
  return nav
}

test('both code tabs highlight Vue scripts and preserve every source character', async ({
  page,
  demo,
}) => {
  await demo('lightboard')
  const code = page.locator('.lab-code code')
  const tabs = page.locator('.lab-panes')
  const colors = () =>
    code.evaluate((node) =>
      [
        node,
        ...['keyword', 'string', 'number', 'comment'].map((token) =>
          node.querySelector('.hljs-' + token)!,
        ),
      ].map((el) => getComputedStyle(el).color),
    )
  for (const [name, path] of [
    ['Example', 'examples/lightboard.vue'],
    ['Source', 'src/components/lightboard.vue'],
  ]) {
    await tabs.getByRole('button', { name }).click()
    await expect(code).toContainText(read(path).trimEnd().slice(-130))
    const expected =
      name === 'Example'
        ? read(path).replace("from 'cult-ui-vue'", "from './cult-ui/items/lightboard'")
        : read(path)
    expect(await code.textContent()).toBe(expected)
    await expect(code.locator('.hljs-keyword').first()).toHaveText('import')
    expect(new Set(await colors()).size).toBe(5)
  }
  const light = await colors()
  await changeGallerySetting(page, 'Toggle theme')
  await expect(page.locator('html')).toHaveClass(/dark/)
  const dark = await colors()
  expect(new Set(dark).size).toBe(5)
  expect(dark.every((color, i) => color !== light[i])).toBe(true)
})

test('the component menu covers the catalog, opens active groups and keeps category links', async ({
  page,
  demo,
}) => {
  await demo('lightboard')
  const repo = (metadata as { repository?: { url: string } }).repository?.url
  if (repo?.includes('github.com/')) {
    const mark = page.locator('.lab-header a:visible:has(.lab-github)')
    await expect(mark).toHaveAttribute('href', repo.replace(/^git\+/, '').replace(/\.git$/, ''))
    await expect(mark.locator('svg')).toHaveAttribute('aria-hidden', 'true')
  }
  const nav = await menu(page)
  await expect(nav.locator('[aria-current="page"]')).toHaveText('LightBoard')
  await expect(nav.locator('[aria-current="page"]')).toBeInViewport()
  await expect(nav.locator('.lab-docs-link')).toBeInViewport()
  const ai = nav.locator('.lab-group').filter({ has: page.locator('[href="#/group/AI"]') })
  const toggle = ai.getByRole('button')
  await toggle.press('Enter')
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await expect(nav.locator('.lab-subnav h3')).toHaveText(['Inputs', 'Generative UI'])
  await toggle.press('Space')
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await nav
    .locator('button[aria-expanded="false"]')
    .evaluateAll((buttons) => buttons.forEach((button) => (button as HTMLButtonElement).click()))
  const links = nav.locator('.lab-subnav a')
  await expect(links).toHaveCount(items.length)
  expect(await links.evaluateAll((els) => els.map((a) => a.getAttribute('href')).sort())).toEqual(
    items.map((item) => '/components/' + item.id + '/').sort(),
  )
  await nav.getByRole('link', { name: 'Prompt Composer', exact: true }).click()
  await expect(page.locator('.lab-drawer')).toHaveCount(0)
  await expect(page).toHaveURL(/\/components\/prompt-composer\/$/)
  await menu(page)
  await expect(nav.locator('[aria-current="page"]')).toHaveText('Prompt Composer')
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await ai.getByRole('link').click()
  await expect(page.locator('.lab-tile-link')).toHaveCount(
    items.filter((item) => item.group === 'AI').length,
  )
})

test('the active link stays reachable across landscape, portrait and desktop widths', async ({
  page,
  demo,
}) => {
  await page.setViewportSize({ width: 844, height: 390 })
  await demo('lightboard')
  const nav = await menu(page)
  const current = nav.locator('[aria-current="page"]')
  await expect(current).toBeInViewport({ ratio: 0.98 })
  const close = page.locator('.lab-drawer header button')
  await expect(close).toBeInViewport()
  await page.setViewportSize({ width: 390, height: 844 })
  await expect(current).toBeInViewport({ ratio: 0.98 })
  await close.click()
  await page.setViewportSize({ width: 1280, height: 800 })
  await expect(current).toBeInViewport({ ratio: 0.98 })
})

test('copy and download use the current language, Markdown page and index', async ({ page, demo }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async (text: string) => Reflect.set(window, 'copiedDoc', text) },
    })
  })
  const copied = () => page.evaluate(() => Reflect.get(window, 'copiedDoc') as string)
  await demo('lightboard')
  const button = page.locator('.lab-doc-compact .cu-copy button')
  await button.click()
  expect(await copied()).toBe(read('site/components/lightboard.md'))
  await changeGallerySetting(page, 'Switch to Chinese')
  await expect(page.locator('link[rel="describedby"]')).toHaveAttribute('href', '/zh/llms.txt')
  await expect(page.locator('link[type="text/markdown"]')).toHaveAttribute(
    'href',
    '/zh/components/lightboard.md',
  )
  await button.click()
  const zh = read('site/zh/components/lightboard.md')
  expect(await copied()).toBe(zh)
  const nav = await menu(page)
  await nav.getByRole('button', { name: 'AI 文档' }).click()
  const docs = page.getByRole('dialog', { name: 'AI 文档' })
  await expect(docs.getByRole('link', { name: 'llms.txt' })).toHaveAttribute('href', '/zh/llms.txt')
  await expect(docs.getByRole('link', { name: 'lightboard.md' })).toHaveAttribute(
    'href',
    '/zh/components/lightboard.md',
  )
  await docs.getByRole('button', { name: '复制索引' }).click()
  expect(await copied()).toBe(read('site/zh/llms.txt'))
  if (JSON.parse(read('package.json')).homepage) {
    await expect(docs.getByRole('link', { name: 'mcp.md' })).toHaveAttribute('href', '/zh/mcp.md')
    await docs.getByRole('button', { name: '复制 MCP 指南' }).click()
    expect(await copied()).toBe(read('site/zh/mcp.md'))
  }
  const download = page.waitForEvent('download')
  await docs.getByRole('button', { name: '下载 lightboard.md' }).click()
  const file = await download
  expect(file.suggestedFilename()).toBe('lightboard.md')
  expect(read(await file.path())).toBe(zh)
  await page.keyboard.press('Escape')
  await expect(docs).toHaveCount(0)
})

test('an unavailable Markdown file can be retried and denied clipboard access selects the text', async ({
  page,
  demo,
}) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
  await page.route(
    '**/components/lightboard.md',
    (route) => route.fulfill({ contentType: 'text/html', body: '<html>Fallback</html>' }),
    { times: 1 },
  )
  await demo('lightboard')
  await page.getByRole('button', { name: 'Retry loading docs' }).click()
  await page.getByRole('button', { name: 'Copy Markdown' }).click()
  const field = page.getByRole('textbox', { name: 'Manual copy' })
  await expect(field).toBeFocused()
  const markdown = read('site/components/lightboard.md')
  expect(await field.inputValue()).toBe(markdown)
  expect(
    await field.evaluate((el: HTMLTextAreaElement) => [el.selectionStart, el.selectionEnd]),
  ).toEqual([0, markdown.length])
  await expect(field).toBeInViewport({ ratio: 0.98 })
  await field.press('Escape')
  await (await menu(page)).getByRole('button', { name: 'AI docs' }).click()
  await page.getByRole('button', { name: 'Copy index' }).click()
  await expect(field).toBeFocused()
  expect(await field.inputValue()).toBe(read('site/llms.txt'))
  await expect(field).toBeInViewport({ ratio: 0.98 })
})
