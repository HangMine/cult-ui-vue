import { test, expect, changeGallerySetting } from './fixture'
import items from '../../catalog/library.json' with { type: 'json' }
import { readFileSync } from 'node:fs'

test('the station prompt leads to a labelled, editable sign and a safe upgrade path', async ({
  page,
}) => {
  const root = process.env.CULT_TEST_URL!
  if (page.viewportSize()!.width < 670) await page.setViewportSize({ width: 375, height: 812 })
  await page.goto(root + '/zh/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Vue 3 组件画廊')
  const tile = page.locator('.lab-tile-link').first()
  await expect(tile).toHaveAccessibleName(/LightBoard.*输入你的站名，试试点阵灯牌/)
  await expect(tile).toHaveAttribute('href', '/zh/components/lightboard/')
  await tile.click()
  await expect(page).toHaveURL(root + '/zh/components/lightboard/')
  const input = page.getByRole('textbox', { name: '灯牌文字' })
  const board = page.locator('canvas.cu-lightboard')
  await page.getByText('灯牌文字', { exact: true }).click()
  await expect(input).toBeFocused()
  for (const value of ['静安寺', '08:45', '中山公园']) {
    await input.fill(value)
    await expect(board).toHaveAccessibleName(value)
    await expect(board).toHaveAttribute('data-font', value === '08:45' ? '7segment' : 'default')
  }
  await page.locator('.lab-board-answers summary').first().click()
  await expect(page.locator('.lab-board-answers details[open]')).toContainText('font="7segment"')
  const repair = page.locator('.quick-repair')
  await repair.locator('summary').click()
  await expect(repair.locator('code')).toContainText('node scripts/restore-notices.mjs')
  await expect(repair.locator('code')).not.toContainText('--apply')
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    repair.getByRole('link').click(),
  ])
  expect(download.suggestedFilename()).toBe('cult-ui-vue-notices.zip')
  expect(
    readFileSync((await download.path())!).equals(readFileSync('site/cult-ui-vue-notices.zip')),
  ).toBeTruthy()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('a direct Chinese URL switches languages in place and survives history traversal', async ({
  page,
}) => {
  const root = process.env.CULT_TEST_URL!
  const en = root + '/components/lightboard/?ref=sample'
  const zh = root + '/zh/components/lightboard/?ref=sample'
  await page.goto(zh)
  const input = page.locator('.cu-board-field input')
  await expect(input).toHaveAccessibleName('灯牌文字')
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(
    '用 Vue 3 做一块能改字的 LED 灯牌',
  )
  await expect(input).toBeVisible()
  await expect(page).toHaveTitle('Vue 3 点阵灯牌 LightBoard · 中文滚动与七段数字 | Cult UI Vue')
  const schema = page.locator('head script[type="application/ld+json"]')
  await expect(schema).toHaveCount(1)
  const graph = () => schema.evaluate((el) => JSON.parse(el.textContent!))
  const canonical = () => page.locator('link[rel="canonical"]').getAttribute('href')
  expect(await graph()).toMatchObject({
    '@type': 'WebPage',
    inLanguage: 'zh-CN',
    url: await canonical(),
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { position: 1, item: expect.stringMatching(/\/zh\/$/) },
        { position: 2, name: 'LightBoard', item: await canonical() },
      ],
    },
  })
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /七段数字/)
  await expect(page.locator('footer a[download="credits.txt"]')).toHaveAttribute('href', '/credits.txt')
  await input.fill('12:34')
  await changeGallerySetting(page, '切换至英文')
  await expect(page).toHaveURL(en)
  await expect(input).toHaveAccessibleName('Message')
  await expect(input).toHaveValue('12:34')
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(
    'Build a Vue 3 LED sign with LightBoard',
  )
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  expect(await graph()).toMatchObject({ inLanguage: 'en', url: await canonical() })
  expect((await graph()).breadcrumb.itemListElement[0].item).not.toContain('/zh/')
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US')
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', await page.title())
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /seven-segment/)
  await page.locator('.lab-brand').click()
  await expect(page).toHaveURL(root + '/')
  await expect(page.locator('.lab-tile-link')).toHaveCount(items.length)
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Vue 3 component gallery')
  await expect(page.locator('.lab-tile-link').first()).toHaveAccessibleName(
    /Put your station name on LightBoard/,
  )
  expect(await graph()).toMatchObject({ '@type': 'CollectionPage', url: await canonical() })
  expect(await graph()).not.toHaveProperty('breadcrumb')
  await page.goBack()
  await expect(page).toHaveURL(en)
  await expect(input).toBeVisible()
  await page.goForward()
  await expect(page).toHaveURL(root + '/')
  await expect(page.locator('.lab-tile-link').first()).toHaveAttribute(
    'href',
    '/components/lightboard/',
  )
})

test('old bookmarks on the built site resolve to shareable paths', async ({ page }) => {
  const root = process.env.CULT_TEST_URL!
  await page.goto(root + '/?from=bookmark#/lightboard')
  await expect(page.getByRole('textbox', { name: 'Message' })).toBeVisible()
  await expect(page).toHaveURL(root + '/components/lightboard/?from=bookmark')
  await page.goto(root + '/#halo-button')
  await expect(page.locator('.cu-halo-button')).toBeVisible()
  await expect(page).toHaveURL(root + '/components/halo-button/')
  await page.reload()
  await expect(page.locator('.cu-halo-button')).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})

test.describe('static pages', () => {
  test.use({ javaScriptEnabled: false })

  test('the index, Vue example, language links and source downloads work without JavaScript', async ({
    page,
  }) => {
    const root = process.env.CULT_TEST_URL!
    await page.goto(root + '/zh/')
    await expect(page.locator('main li a')).toHaveCount(items.length)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Vue 3 组件画廊')
    await page
      .getByRole('link', { name: 'LightBoard · 输入你的站名，试试点阵灯牌', exact: true })
      .click()
    await expect(page).toHaveURL(root + '/zh/components/lightboard/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('用 Vue 3 做一块能改字的 LED 灯牌')
    await expect(page.locator('main p').filter({ hasText: '只显示固定时间' })).toContainText(
      'font="7segment"',
    )
    await expect(page.locator('pre.install code')).toContainText(' add ./lightboard-demo.json')
    await expect(page.locator('pre.vite code')).toContainText(
      "from './cult-ui/examples/lightboard.vue'",
    )
    await expect(page.locator('pre.nuxt code')).toContainText(
      "from '~~/src/cult-ui/examples/lightboard.vue'",
    )
    await expect(page.locator('details pre:not(.notice-check) code')).toHaveText(
      readFileSync('examples/lightboard.vue', 'utf8').trimEnd(),
    )
    const json = page.getByRole('link', { name: '含示例的源码' })
    const file = new URL((await json.getAttribute('href'))!, page.url())
    expect(file.href).toBe(root + '/r/lightboard-demo.json')
    const download = await page.request.get(file.href)
    expect((await download.body()).equals(readFileSync('site/r/lightboard-demo.json'))).toBeTruthy()
    await page.getByRole('link', { name: 'English' }).click()
    await expect(page).toHaveURL(root + '/components/lightboard/')
    await expect(page).toHaveTitle('Vue 3 LED matrix with text and seven-segment digits | Cult UI Vue')
    await expect(page.locator('main p').filter({ hasText: 'For a fixed time' })).toContainText(
      'Include demo (lightboard-demo.json)',
    )
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await page.getByRole('link', { name: 'Cult UI Vue' }).click()
    await expect(page).toHaveURL(root + '/')
    await expect(page.locator('main li a')).toHaveCount(items.length)
  })
})
