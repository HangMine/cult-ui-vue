import { test, expect } from './fixture'
import type { Locator } from '@playwright/test'

async function decoded(image: Locator) {
  await image.scrollIntoViewIfNeeded()
  await expect(image).toBeVisible()
  expect(
    await image.evaluate(async (el: HTMLImageElement) => {
      await el.decode()
      return el.naturalWidth > 0 && el.naturalHeight > 0
    }),
  ).toBe(true)
}
test('changing code files copies the latest source exactly and preserves line breaks', async ({
  page,
  demo,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        async writeText(text: string) {
          document.body.dataset.code = text
        },
      },
    })
  })
  const panel = await demo('code-block')
  const code = panel.getByRole('tabpanel').locator('code')
  await expect(code).toContainText('<HaloButton>Save</HaloButton>')
  await panel.getByRole('tab', { name: 'main.ts' }).click()
  await expect(code).toContainText('createApp(App)')
  await panel.getByRole('tab', { name: 'main.ts' }).press('ArrowRight')
  await expect(code).toContainText('.studio')
  await panel.getByRole('button', { name: 'Copy code' }).click()
  await expect(page.locator('body')).toHaveAttribute(
    'data-code',
    '.studio {\n  color: #16b981;\n  display: grid;\n}',
  )
  await panel.getByRole('tab', { name: 'App.vue' }).click()
  await expect(panel.getByRole('button', { name: 'Copy code' })).toBeVisible()
})
test('the file icon chooser resolves every bundled name to labelled vector artwork', async ({
  demo,
}) => {
  const panel = await demo('file-icons')
  const icons = panel.getByRole('img')
  await expect(icons).toHaveCount(19)
  const labels = await icons.evaluateAll((nodes) => nodes.map((el) => el.getAttribute('aria-label')))
  expect(new Set(labels).size).toBe(19)
  expect(labels).toEqual(expect.arrayContaining(['ts', 'css', 'bash', 'json', 'gitHub']))
  expect(
    await icons.evaluateAll((nodes) =>
      nodes.every(
        (el) => el instanceof SVGSVGElement && el.childElementCount > 0 && el.hasAttribute('viewBox'),
      ),
    ),
  ).toBe(true)
})
test('avatar initials support one or two names and keep full accessible labels', async ({ demo }) => {
  const panel = await demo('collab-avatar')
  const initials = { 'Daniel Lo': 'DL', 'Mei Wong': 'MW', Lee: 'LE', 'Taylor Jensen': 'TJ' }
  for (const [name, value] of Object.entries(initials)) {
    const avatar = panel.getByRole('img', { name, exact: true })
    await expect(avatar).toHaveText(value)
    await expect(avatar).toHaveCSS('width', '48px')
  }
})
test('the speech cursor and tail stay outside the spoken heading', async ({ demo }) => {
  const panel = await demo('speech-bubble')
  await expect(panel.getByRole('heading', { name: 'Made with Vue', exact: true })).toBeVisible()
  await expect(panel.locator('.cu-speech-tail')).toHaveAttribute('aria-hidden', 'true')
  await expect(panel.locator('.cu-speech-cursor')).toHaveAttribute('aria-hidden', 'true')
})
test('minimal card decodes its local image and keeps the title semantic', async ({ demo }) => {
  const panel = await demo('minimal-card')
  await decoded(panel.getByRole('img', { name: 'Pale green hills at sunrise' }))
  await expect(panel.getByRole('heading', { name: 'Early light' })).toBeVisible()
})
test('the grid on a folded card has internal lines at the chosen proportions', async ({ demo }) => {
  const panel = await demo('folded-card')
  await expect(panel.getByRole('heading', { name: 'Team chat' })).toBeVisible()
  const grid = panel.locator('.cu-fold-grid')
  await expect(grid.locator('i')).toHaveCount(4)
  await expect(grid.locator('b')).toHaveCount(6)
  expect(
    await grid
      .locator('i')
      .first()
      .evaluate((el) => el.style.top),
  ).toBe('20%')
})
test('the shadow card renders its complete palette', async ({ demo }) => {
  const panel = await demo('shadow-card')
  const pixels = panel.locator('.cu-shadow-pixels span')
  await expect(pixels).toHaveCount(100)
  const colors = await pixels.evaluateAll((nodes) =>
    nodes.map((el) => getComputedStyle(el).backgroundColor),
  )
  expect(new Set(colors).size).toBeGreaterThan(12)
  expect(colors).not.toContain('rgba(0, 0, 0, 0)')
})
for (const [id, next, alt] of [
  ['organic-card', 'organic-card-small', 'Layered hills under an apricot sky'],
  ['organic-card-small', 'organic-card', 'Indigo hills'],
]) {
  test(id + ' opens the companion card from the keyboard', async ({ demo, page }) => {
    const panel = await demo(id)
    await decoded(panel.getByRole('img', { name: alt }))
    const link = panel.getByRole('link')
    await expect(link).toHaveAttribute('href', '#/' + next)
    await link.press('Enter')
    await expect(page.locator('[data-preview="' + next + '"]:not(.lab-compact)')).toBeVisible()
  })
}
test('the social grid keeps six local posts, names and counts with no external frames', async ({
  demo,
}) => {
  const panel = await demo('tweet-grid')
  const posts = panel.getByRole('article')
  await expect(posts).toHaveCount(6)
  await expect(posts.first()).toContainText('@ada_demo')
  await expect(posts.last()).toContainText('@eli_demo')
  await expect(posts.last()).toContainText('29')
  await expect(panel.locator('iframe')).toHaveCount(0)
})
test('the Mac screen decodes both frame and content and places the content inside the frame', async ({
  demo,
}) => {
  const panel = await demo('mac-screen')
  const frame = panel.getByRole('img', { name: 'Retro desktop display' })
  const image = panel.getByRole('img', { name: 'Pixel mountains' })
  await decoded(frame)
  await decoded(image)
  const a = (await frame.boundingBox())!
  const b = (await image.boundingBox())!
  expect(b.x).toBeGreaterThan(a.x)
  expect(b.y).toBeGreaterThan(a.y)
  expect(b.x + b.width).toBeLessThan(a.x + a.width)
  expect(b.y + b.height).toBeLessThan(a.y + a.height)
})
test('the logo carousel respects pause, resume and a change to reduced motion', async ({
  demo,
  page,
}) => {
  const time = new Date('2026-01-01T09:00:00Z')
  await page.clock.install({ time })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const panel = await demo('logo-carousel')
  const logos = panel.getByRole('group', { name: 'Logos' }).getByRole('img')
  const names = () => logos.evaluateAll((els) => els.map((el) => el.getAttribute('aria-label')))
  await panel.scrollIntoViewIfNeeded()
  await page.clock.pauseAt(new Date(time.getTime() + 60000))
  await panel.getByRole('button', { name: 'Pause logos' }).click()
  await expect(logos).toHaveCount(4)
  const initial = await names()
  await page.clock.fastForward(6000)
  expect(await names()).toEqual(initial)
  await panel.getByRole('button', { name: 'Resume logos' }).click()
  await page.clock.fastForward(2500)
  await expect.poll(names).not.toEqual(initial)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(panel.getByRole('button', { name: 'Pause logos' })).toHaveCount(0)
  await expect(logos).toHaveCount(4)
  const reduced = await names()
  await page.clock.fastForward(6000)
  expect(await names()).toEqual(reduced)
})
test('a multi-font heading has a single accessible name and real font faces', async ({
  demo,
  page,
}) => {
  const panel = await demo('pixel-heading-character')
  const heading = panel.getByRole('heading', { level: 2, name: '✺ Cult UI Vue', exact: true })
  await expect(heading).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  const fonts = await heading
    .locator('span[class*="cu-pixel-"]')
    .evaluateAll((spans) => spans.map((s) => getComputedStyle(s).fontFamily))
  expect(new Set(fonts).size).toBeGreaterThanOrEqual(3)
  await expect(heading.locator('[data-font-label]')).toHaveAttribute('aria-hidden', 'true')
})
test('pixel paragraphs change only requested words and keep punctuation', async ({ demo }) => {
  const panel = await demo('pixel-paragraph-words')
  await expect(panel.locator('p')).toHaveText('Build something playful with Vue and a few pixels.')
  await expect(panel.locator('.cu-pixel-grid')).toHaveText(['playful', 'Vue', 'pixels'])
})
test('inverse paragraphs exempt normal words from the pixel font', async ({ demo }) => {
  const panel = await demo('pixel-paragraph-words-inverse')
  await expect(panel.locator('p')).toHaveText('A different rhythm for every word.')
  await expect(panel.locator('.cu-pixel-mono')).toHaveText(['rhythm', 'word'])
  await expect(panel.locator('.cu-pixel-circle')).toHaveCount(3)
})
test('the two gradient headings use distinct color palettes', async ({ demo }) => {
  const headings = (await demo('gradient-heading')).getByRole('heading')
  await expect(headings).toHaveText(['Dream big.', 'Ship small.'])
  const colors = await headings.evaluateAll((nodes) =>
    nodes.map((el) => getComputedStyle(el).backgroundImage),
  )
  expect(colors.every((bg) => bg.includes('gradient'))).toBe(true)
  expect(colors[0]).not.toBe(colors[1])
})
test('eyebrow variants preserve labels and default, primary and secondary styles', async ({ demo }) => {
  const badges = (await demo('neumorph-eyebrow')).locator('.cu-eyebrow')
  await expect(badges).toHaveText(['Design', 'Templates', 'Available'])
  expect(
    await badges.evaluateAll((nodes) => nodes.map((el) => el.getAttribute('data-intent'))),
  ).toEqual(['default', 'primary', 'secondary'])
})
test('all three squiggles have a different stroke and the left arrow is reversed', async ({ demo }) => {
  const arrows = (await demo('squiggle-arrow')).getByRole('img', { name: 'Squiggly arrow' })
  await expect(arrows).toHaveCount(3)
  const strokes = await arrows.evaluateAll((nodes) =>
    nodes.map((el) => el.querySelector('path')?.getAttribute('d')),
  )
  expect(new Set(strokes).size).toBe(3)
  await expect(arrows.nth(1).locator('g')).toHaveAttribute('transform', 'rotate(180 100 50)')
})
test('type animation shows a complete phrase to readers with reduced motion', async ({ demo }) => {
  const panel = await demo('type-animate')
  await expect(panel.locator('.cu-typewriter .cu-sr-only')).toHaveText(
    'Create a launch page for my app',
  )
  await expect(panel.locator('.cu-typewriter > span[aria-hidden]')).toHaveText(
    'Create a launch page for my app',
  )
})
