import { test, expect, changeGallerySetting } from './fixture'
import metadata from '../../package.json' with { type: 'json' }

test.use({ viewport: { width: 390, height: 844 } })

test('the English heading clears the gallery mark and narrow screens keep room for input', async ({
  page,
}) => {
  await page.setViewportSize({ width: 671, height: 812 })
  await page.goto(process.env.CULT_TEST_URL!)
  await page.locator('.lab-gallery-heading').waitFor()
  await page.evaluate(() => document.fonts.ready)
  const gap = await page.locator('.lab-title-row').evaluate((row) => {
    const title = document.createRange()
    title.selectNodeContents(row.querySelector('h1')!)
    return (
      row.querySelector('.lab-dot-art svg')!.getBoundingClientRect().left -
      title.getBoundingClientRect().right
    )
  })
  expect(gap).toBeGreaterThan(8)
  await page.setViewportSize({ width: 320, height: 720 })
  await page.locator('.lab-tile-link').first().click()
  const input = page.getByRole('textbox', { name: 'Message' })
  await input.fill('East Gate')
  await expect(page.locator('canvas.cu-lightboard')).toHaveAccessibleName('East Gate')
  await expect
    .poll(() => input.evaluate((el) => el.scrollWidth - el.clientWidth))
    .toBeLessThanOrEqual(1)
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})

test('mobile header keeps installation, search and repository within reach on short screens', async ({
  page,
}) => {
  await page.goto(process.env.CULT_TEST_URL! + '/zh/')
  const top = page.locator('.lab-header')
  const repo = top.locator('.lab-repository')
  await expect(repo).toBeVisible()
  for (const width of [320, 360, 375, 390, 430, 768]) {
    await page.setViewportSize({ width, height: 720 })
    await expect(top.getByRole('button', { name: '安装', exact: true })).toBeVisible()
    await expect(top.getByRole('button', { name: '搜索组件' })).toBeVisible()
    await expect(repo).toBeInViewport({ ratio: 0.99 })
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await page.evaluate(() => window.scrollTo(0, 800))
  await expect(repo).toBeInViewport({ ratio: 0.99 })
  const configured = (metadata as { repository?: string | { url: string } }).repository
  if (configured) {
    const url = typeof configured === 'string' ? configured : configured.url
    await expect(repo).toHaveAttribute('href', url.replace(/^git\+/, '').replace(/\.git$/, ''))
    await expect(repo).toHaveAttribute('rel', 'noreferrer')
    await expect(repo).toHaveAttribute('target', '_blank')
  } else {
    await expect(repo).toHaveRole('button')
    await repo.click()
    const dialog = page.getByRole('dialog', { name: 'Cult UI Vue · GitHub' })
    await expect(dialog).toContainText('尚未配置公开仓库')
    await expect(dialog.locator('a[download]').first()).toBeVisible()
    await dialog.getByRole('button', { name: '关闭' }).click()
    await expect(dialog).toHaveCount(0)
  }
  await top.getByRole('button', { name: '安装', exact: true }).click()
  await expect(page.getByRole('dialog', { name: '安装 Cult UI Vue' })).toBeVisible()
})

test('mobile categories, saved cards and drawer preferences stay in sync', async ({ page }) => {
  await page.goto(process.env.CULT_TEST_URL! + '/zh/')
  const first = page.locator('.lab-tile').first()
  const save = first.getByRole('button', { name: '收藏 LightBoard' })
  await expect(first.locator('.cu-board-cover')).toBeVisible()
  await expect(first.locator('.cu-board-heart')).toBeVisible()
  const cardBottom = (await first.locator('.lab-compact').boundingBox())!
  expect((await save.boundingBox())!.y).toBeGreaterThanOrEqual(cardBottom.y + cardBottom.height)
  await save.click()
  await expect(save).toHaveAttribute('aria-pressed', 'true')
  await page.locator('.lab-strip').getByRole('button', { name: '分类' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog.locator('[aria-current=page]')).toContainText('全部组件')
  await expect(dialog.getByRole('button', { name: /深色模式/ })).toBeVisible()
  await expect(dialog.getByRole('link', { name: /我的收藏/ })).toContainText('1')
  await dialog.getByRole('heading', { name: '按分类浏览' }).click()
  await dialog.getByRole('link', { name: /文字与排版/ }).click()
  await expect(dialog).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('文字与排版')
  await changeGallerySetting(page, '切换主题')
  await expect(page.locator('html')).toHaveClass(/dark/)
  await page.getByRole('button', { name: '菜单', exact: true }).click()
  await expect(dialog.locator('[aria-current=page]')).toContainText('文字与排版')
  await expect(dialog.getByRole('button', { name: /浅色模式/ })).toBeVisible()
  await dialog.getByRole('link', { name: /我的收藏/ }).click()
  await expect(page.locator('.lab-tile')).toHaveCount(1)
  await save.click()
  await expect(page.locator('.lab-empty')).toBeVisible()
})

test('mobile presets select glyphs, exit drawing and preserve edited text across locale switches', async ({
  page,
}) => {
  await page.goto(process.env.CULT_TEST_URL! + '/zh/components/lightboard/')
  const board = page.locator('.cu-lightboard')
  const input = page.locator('.cu-board-field input')
  await expect(input).toHaveAccessibleName('灯牌文字')
  await expect(input).toHaveAttribute('placeholder', '站名或 08:45')
  const presets = page.locator('.cu-board-presets')
  await expect(input).toHaveValue('HELLO VUE')
  await expect(page.locator('.cu-board-heart')).toBeVisible()
  await page.getByRole('button', { name: '播放', exact: true }).click()
  await page.getByRole('button', { name: '暂停', exact: true }).click()
  await expect(page.locator('.cu-board-heart')).toHaveCount(0)
  await presets.getByRole('button', { name: '中文' }).click()
  await expect(input).toHaveValue('你好 VUE')
  await expect(presets.getByRole('button', { name: '中文' })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: '绘画', exact: true }).click()
  await presets.getByRole('button', { name: '数字' }).click()
  await expect(input).toHaveValue('08:45')
  await expect(board).toHaveAttribute('data-font', '7segment')
  await expect(board).toHaveCSS('touch-action', 'auto')
  await presets.getByRole('button', { name: '英文' }).click()
  await expect(input).toHaveValue('CULT UI')
  await expect(board).toHaveAttribute('data-font', 'default')
  await input.fill('my own text')
  await expect(presets.locator('[aria-pressed=true]')).toHaveCount(0)
  await changeGallerySetting(page, '切换至英文')
  await expect(input).toHaveAccessibleName('Message')
  await expect(input).toHaveValue('my own text')
  await presets.getByRole('button', { name: 'Chinese' }).click()
  await expect(board).toHaveAccessibleName('你好 VUE')
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(presets).toBeHidden()
  await expect(input).toHaveValue('你好 VUE')
})
