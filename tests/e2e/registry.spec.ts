import { readFileSync } from 'node:fs'
import { test, expect } from './fixture'
import pkg from '../../package.json' with { type: 'json' }
import { agentPrompt, clients, mcpConfig } from '../../docs/mcp'
import { registryConfig, remoteCommand } from '../../docs/usage'

const site = (pkg as { homepage?: string }).homepage

test('remote installer switches formats and copies only the current command', async ({
  demo,
  page,
}) => {
  await demo('lightboard')
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        async writeText(text: string) {
          document.documentElement.dataset.copy = text
        },
      },
    })
  })
  await page.locator('.lab-detail-row button').click()
  const dialog = page.getByRole('dialog', { name: 'Install LightBoard' })
  if (!site) {
    await expect(dialog.getByRole('button', { name: 'shadcn-vue' })).toHaveCount(0)
    return
  }
  const button = (name: string) => dialog.getByRole('button', { name, exact: true })
  const copy = async (name: string, expected: string) => {
    await button(name).click()
    await expect(page.locator('html')).toHaveAttribute('data-copy', expected)
  }
  const fits = async () => {
    expect(await dialog.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1)
  }
  await expect(button('shadcn-vue')).toHaveAttribute('aria-pressed', 'true')
  await copy('Copy install command', remoteCommand('lightboard', site))
  const imports = dialog.getByText('Show Vite and Nuxt imports', { exact: true })
  await imports.click()
  await copy('Copy Vite import', "import { LightBoard } from './cult-ui/items/lightboard'")
  await copy('Copy Nuxt import', "import { LightBoard } from '~~/src/cult-ui/items/lightboard'")
  await imports.click()
  await dialog.getByRole('checkbox').check()
  await copy('Copy install command', remoteCommand('lightboard-demo', site))
  await expect(dialog).toContainText('src/cult-ui/examples/lightboard.vue')
  await button('Namespace').click()
  await copy('Copy registry config', registryConfig(site))
  await copy('Copy install command', remoteCommand('lightboard-demo'))
  await fits()
  await button('Install with AI').click()
  await expect(button('Back to install')).toBeFocused()
  for (const client of clients) {
    await button(client.name).click()
    await expect(dialog).toContainText(client.file)
    await expect(dialog.locator('code').filter({ hasText: 'shadcn_vue' })).toHaveText(
      mcpConfig(client.name),
    )
    await fits()
  }
  await dialog.getByRole('checkbox').check()
  await copy('Copy MCP config', mcpConfig('Codex', true))
  await copy('Copy prompt', agentPrompt('lightboard-demo', true))
  await button('Back to install').click()
  await expect(button('Install with AI')).toBeFocused()
  await expect(button('Namespace')).toHaveAttribute('aria-pressed', 'true')
  await expect(dialog.getByRole('checkbox')).toBeChecked()
})

test('shadcn blocks resolve the local JSON, remote URL and custom item name', async ({
  demo,
  page,
}) => {
  await demo('prompt-library')
  await page.locator('.lab-detail-row button').click()
  const dialog = page.getByRole('dialog', { name: 'Install Prompt Library' })
  const selector = dialog.getByLabel('Source variant')
  const name = 'prompt-library-shadcn'
  if (site) {
    await selector.selectOption('shadcn')
    await expect(dialog).toContainText(remoteCommand(name, site))
    await expect(dialog).toContainText('src/cult-ui/shadcn/PromptLibraryShadcn.vue')
    await dialog.getByRole('button', { name: 'Namespace' }).click()
    await expect(dialog).toContainText(remoteCommand(name))
  }
  await dialog.getByRole('button', { name: 'Source files' }).click()
  await selector.selectOption('shadcn')
  const link = dialog.getByRole('link', { name: 'Download JSON' })
  const response = await page.request.get(new URL((await link.getAttribute('href'))!, page.url()).href)
  expect((await response.body()).equals(readFileSync('site/r/' + name + '.json'))).toBe(true)
  expect((await response.json()).registryDependencies).toEqual([
    'button',
    'command',
    'dialog',
    'input',
    'popover',
    'textarea',
  ])
  await expect(dialog).toContainText('add ./' + name + '.json')
})

test('Chinese global installer handles JSX, namespaced blocks and narrow screens', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto('/zh/')
  await page.locator('.lab-header').getByRole('button', { name: '安装', exact: true }).click()
  const dialog = page.getByRole('dialog', { name: '安装 Cult UI Vue' })
  if (!site) await dialog.getByRole('button', { name: '源码文件' }).click()
  const selected = dialog.getByRole('combobox', { name: '组件', exact: true })
  await selected.selectOption('hero-heatmap')
  await expect(dialog).toContainText('此组件含 TSX')
  await selected.selectOption('ai-instructions')
  await expect(dialog).not.toContainText('此组件含 TSX')
  await dialog.getByLabel('源码内容').selectOption('shadcn')
  await expect(dialog).toContainText('InstructionsShadcn.vue')
  if (site) await dialog.getByRole('button', { name: '命名空间' }).click()
  expect(await dialog.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1)
  await selected.selectOption('lightboard')
  await expect(dialog).not.toContainText('lightboard-shadcn')
  await expect(dialog).toContainText('src/cult-ui/items/lightboard.ts')
})
