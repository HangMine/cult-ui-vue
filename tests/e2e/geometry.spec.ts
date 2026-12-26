import { test, expect } from './fixture'
for (const [slug, count] of [
  ['svg-shapes', 26],
  ['svg-shapes-animated', 39],
  ['svg-bands', 22],
] as const) {
  test('check every geometry in ' + slug, async ({ demo, page }) => {
    test.setTimeout(55000)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const v = await demo(slug)
    const select = v.locator('select')
    const options = await select
      .locator('option')
      .evaluateAll((o) => o.map((e) => (e as HTMLOptionElement).value))
    expect(options).toHaveLength(count)
    const svg = v.locator('.main-shape svg')
    for (const name of options) {
      await select.selectOption(name)
      await expect(svg).toBeVisible()
      const ok = await svg.evaluate((el) => {
        const box = (el as SVGSVGElement).getBBox()
        return (
          box.width > 0 &&
          box.height > 0 &&
          !/NaN|undefined/.test(el.outerHTML) &&
          [...el.querySelectorAll('[data-cu-pen]')].every(
            (p) => getComputedStyle(p).animationName === 'none' && getComputedStyle(p).opacity !== '0',
          )
        )
      })
      expect(ok, name).toBe(true)
    }
  })
}
test('draw animation replays when requested', async ({ demo, page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const v = await demo('svg-shapes-animated')
  const el = v.locator('.main-shape svg')
  await expect(el).toHaveAttribute('data-cu-draw', 'active')
  await el.evaluate((e) => e.setAttribute('data-before-replay', 'true'))
  await v.getByText('Replay').click()
  await expect(el).not.toHaveAttribute('data-before-replay', 'true')
  await expect(el).toHaveAttribute('data-cu-draw', 'active')
  await expect(el.locator('[data-cu-pen]').first()).toHaveCSS('animation-name', 'cu-path-in')
})
