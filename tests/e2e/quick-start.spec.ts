import { readFileSync } from 'node:fs'
import { unzipSync, strFromU8 } from 'fflate'
import { test, expect } from './fixture'
import pkg from '../../package.json' with { type: 'json' }
import { packageCommand, remoteCommand, sourceCommand } from '../../docs/usage'

test('quick start keeps displayed commands, clipboard and example imports in sync', async ({
  page,
  demo,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async (text: string) => Reflect.set(window, 'copied', text) },
    })
  })
  await demo('lightboard')
  const quick = page.locator('#quick-start')
  const code = quick.locator('pre code')
  const command = quick.locator('.quick-command')
  const include = quick.getByRole('switch', { name: 'Include demo' })
  const copied = () => page.evaluate(() => Reflect.get(window, 'copied'))
  const source = (name: string) =>
    pkg.homepage ? remoteCommand(name, pkg.homepage) : sourceCommand(name + '.json')
  const check = async (expected: string, path: string, usage: string) => {
    await expect(code).toContainText(usage)
    await expect(quick.locator('.lab-file')).toHaveText(path)
    expect(await command.locator('code').textContent()).toBe(expected)
    await command.getByRole('button').click()
    expect(await copied()).toBe(expected)
    const copy = quick.locator('.quick-example button')
    await expect(copy).toHaveAccessibleName('Copy code · ' + path)
    await copy.click()
    expect(await copied()).toBe(await code.textContent())
    await expect(copy).toHaveAccessibleName('Copied')
  }
  await expect(include).not.toBeChecked()
  await check(source('lightboard'), 'src/App.vue', "from './cult-ui/items/lightboard'")
  await quick.getByRole('button', { name: 'Nuxt 4' }).click()
  await check(source('lightboard'), 'app/app.vue', "from '~~/src/cult-ui/items/lightboard'")
  await page.locator('.lab-panes').getByRole('button', { name: 'Example' }).click()
  await expect(page.locator('.lab-code')).toContainText("from '~~/src/cult-ui/items/lightboard'")
  await page.locator('.lab-example-note').getByRole('button', { name: 'Include demo' }).click()
  await expect(include).toBeChecked()
  await check(source('lightboard-demo'), 'app/app.vue', "from '~~/src/cult-ui/examples/lightboard.vue'")
  await expect(code).toContainText('<LightBoardDemo language="en" />')
  await page.getByLabel('Example install method').selectOption('package')
  await expect(include).toHaveCount(0)
  await expect(page.locator('.lab-extra-deps code')).toContainText('@vueuse/core@')
  await expect(page.locator('.lab-code')).toContainText("from 'cult-ui-vue/lightboard'")
  await check(
    packageCommand(pkg.name + '-' + pkg.version + '.tgz'),
    'app/app.vue',
    'cult-ui-vue/styles/lightboard.css',
  )
  await quick.getByRole('button', { name: 'shadcn-vue' }).click()
  await quick.getByRole('button', { name: 'Vite' }).click()
  await expect(page.getByLabel('Example install method')).toHaveValue('source')
  await check(source('lightboard-demo'), 'src/App.vue', "from './cult-ui/examples/lightboard.vue'")
  await quick.getByRole('button', { name: 'More options' }).click()
  const dialog = page.getByRole('dialog', { name: 'Install LightBoard' })
  await expect(dialog.getByRole('checkbox')).toBeChecked()
  await expect(dialog).toContainText(source('lightboard-demo'))
})

test('the StackBlitz SDK submits the standalone project without preview input', async ({
  page,
  demo,
}) => {
  // Capture the actual SDK form before submission. Never send a project during tests.
  await page.context().route('https://stackblitz.com/**', (route) => route.abort())
  await page.addInitScript(() => {
    HTMLFormElement.prototype.submit = function () {
      Reflect.set(window, 'projectForm', {
        action: this.action,
        target: this.target,
        fields: Object.fromEntries(new FormData(this)),
      })
    }
  })
  const board = await demo('lightboard')
  await board.getByRole('textbox', { name: 'Message' }).fill('private-preview-text')
  const run = page.getByRole('button', { name: 'Run in StackBlitz' })
  await run.click()
  const { action, target, fields } = await page.evaluate(() => Reflect.get(window, 'projectForm'))
  const url = new URL(action)
  expect(url.origin + url.pathname).toBe('https://stackblitz.com/run')
  expect(target).toBe('_blank')
  expect(fields['project[template]']).toBe('node')
  expect(fields['project[files][src/App.vue]']).toContain("from './cult-ui/items/lightboard'")
  expect(fields['project[files][src/cult-ui/components/lightboard.vue]']).toBeTruthy()
  expect(fields['project[files][src/cult-ui/LICENSE.txt]']).toBeTruthy()
  expect(JSON.parse(fields['project[files][package.json]']).dependencies).toHaveProperty('vue')
  expect(JSON.stringify(fields)).not.toContain('private-preview-text')
  expect(JSON.stringify(fields)).not.toContain('src/cult-ui/items/halo-button')
})

test('a blocked online launch offers a working ZIP fallback', async ({ page, demo }) => {
  await page.addInitScript(() => {
    HTMLFormElement.prototype.submit = function () {
      this.remove()
      throw new Error('Blocked')
    }
  })
  await demo('halo-button')
  await page.getByRole('button', { name: 'Run in StackBlitz' }).click()
  const message = page.locator('.lab-play').getByRole('alert')
  await expect(message).toContainText('Could not open StackBlitz')
  const pending = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Download Vite project' }).click()
  const download = await pending
  expect(download.suggestedFilename()).toBe('halo-button-vite.zip')
  const files = unzipSync(readFileSync(await download.path()))
  expect(strFromU8(files['src/App.vue']!)).toContain("from './cult-ui/items/halo-button'")
  await expect(message).toHaveCount(0)
})

test('the package media download includes only the files needed alongside the package', async ({
  page,
  demo,
}) => {
  await demo('dither-image')
  await page.locator('.lab-panes').getByRole('button', { name: 'Example' }).click()
  await page.getByLabel('Example install method').selectOption('package')
  await expect(page.locator('.lab-code')).toContainText("from './cult-ui/demo/demo-media'")
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Download media' }).click()
  const archive = await download
  expect(archive.suggestedFilename()).toBe('dither-image-media.zip')
  const files = unzipSync(readFileSync(await archive.path()))
  expect(strFromU8(files['src/cult-ui/demo/demo-media.ts']!)).toContain('twilightPoster')
  expect(files['src/cult-ui/LICENSE.txt']).toBeTruthy()
  expect(
    Object.keys(files).every((name) =>
      /^src\/cult-ui\/(assets\/|demo\/|LICENSE\.txt|NOTICE\.txt)/.test(name),
    ),
  ).toBe(true)
})

test('unavailable registry data preserves preview and source and can be retried', async ({
  page,
  demo,
}) => {
  await page.route('**/r/hero-heatmap-demo.json', (route) => route.fulfill({ json: {} }), { times: 1 })
  await demo('hero-heatmap')
  const retry = page.locator('.lab-play').getByRole('button', { name: 'Retry', exact: true })
  await expect(retry).toBeVisible()
  await expect(page.locator('.lab-run')).toHaveCount(0)
  await page.locator('.lab-panes').getByRole('button', { name: 'Source' }).click()
  await expect(page.locator('.lab-code')).not.toBeEmpty()
  await retry.click()
  await expect(page.locator('.lab-run')).toBeEnabled()
  await expect(page.locator('.quick-example')).toContainText('HeroHeatmap')
  await expect(page.locator('.quick-jsx')).toBeVisible()
  await page.locator('.quick-env').getByRole('button', { name: 'Nuxt 4' }).click()
  await expect(page.locator('.quick-jsx')).toHaveCount(0)
})
