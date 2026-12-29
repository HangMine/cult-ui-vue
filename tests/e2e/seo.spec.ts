import { test, expect, changeGallerySetting } from './fixture'
import items from '../../catalog/library.json' with { type: 'json' }
import { readFileSync } from 'node:fs'

test('a direct Chinese URL switches languages in place and survives history traversal', async ({
  page,
}) => {
  const root = process.env.CULT_TEST_URL!
  const en = root + '/components/lightboard/?ref=sample'
  const zh = root + '/zh/components/lightboard/?ref=sample'
  await page.goto(zh)
  const input = page.getByRole('textbox', { name: 'Message' })
  await expect(input).toBeVisible()
  await expect(page).toHaveTitle('LightBoard · LED 点阵灯牌 · Cult UI Vue')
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
  await expect(input).toHaveValue('12:34')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  expect(await graph()).toMatchObject({ inLanguage: 'en', url: await canonical() })
  expect((await graph()).breadcrumb.itemListElement[0].item).not.toContain('/zh/')
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US')
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', await page.title())
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /seven-segment/)
  await page.locator('.lab-brand').click()
  await expect(page).toHaveURL(root + '/')
  await expect(page.locator('.lab-tile-link')).toHaveCount(items.length)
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
    await page.getByRole('link', { name: 'LightBoard', exact: true }).click()
    await expect(page).toHaveURL(root + '/zh/components/lightboard/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('LightBoard · LED 点阵灯牌')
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
    await expect(page.locator('details pre code')).toHaveText(
      readFileSync('examples/lightboard.vue', 'utf8').trimEnd(),
    )
    const json = page.getByRole('link', { name: '含示例的源码' })
    const file = new URL((await json.getAttribute('href'))!, page.url())
    expect(file.href).toBe(root + '/r/lightboard-demo.json')
    const download = await page.request.get(file.href)
    expect((await download.body()).equals(readFileSync('site/r/lightboard-demo.json'))).toBeTruthy()
    await page.getByRole('link', { name: 'English' }).click()
    await expect(page).toHaveURL(root + '/components/lightboard/')
    await expect(page).toHaveTitle('LightBoard for Vue 3 · Cult UI Vue')
    await expect(page.locator('main p').filter({ hasText: 'For a fixed time' })).toContainText(
      'Include demo (lightboard-demo.json)',
    )
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await page.getByRole('link', { name: 'Cult UI Vue' }).click()
    await expect(page).toHaveURL(root + '/')
    await expect(page.locator('main li a')).toHaveCount(items.length)
  })
})
