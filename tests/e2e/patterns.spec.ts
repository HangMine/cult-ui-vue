import { test, expect } from './fixture'

for (const [id, before, after] of [
  ['cosmic-button', 'Launch app', 'In orbit'],
  ['organic-button', 'Add to library', 'Added to library'],
  ['cutout-card', 'Save print', 'Saved'],
  ['texture-button', 'Save preset', 'Saved'],
  ['shift-card', 'Choose Studio', 'Selected'],
  ['halo-card', 'Save report', 'Saved'],
] as const) {
  test(id + ' emits one change per activation', async ({ demo }) => {
    const panel = await demo(id)
    const toggle = panel.getByRole('button', { name: before, exact: true })
    if (id === 'cutout-card') {
      const action = panel.locator('.cu-cutout-action')
      if (
        await panel.evaluate(
          () =>
            matchMedia('(hover: hover) and (pointer: fine) and (not (any-pointer: coarse))').matches,
        )
      ) {
        await expect(action).toHaveCSS('opacity', '0')
        await panel.getByRole('article').hover()
        await expect(action).toHaveCSS('opacity', '1')
        await toggle.click()
      } else {
        await expect(action).toHaveCSS('opacity', '1')
        if (test.info().project.use.hasTouch) await toggle.tap()
        else await toggle.click()
      }
    } else await toggle.click()
    await panel.getByRole('button', { name: after, exact: true }).press('Enter')
    await expect(toggle).toBeVisible()
  })
}

test('the textured invitation lets visitors change their answer', async ({ demo }) => {
  const panel = await demo('texture-card')
  await panel.getByRole('button', { name: 'Decline' }).click()
  await expect(panel.getByRole('button', { name: 'Declined' })).toHaveAttribute('aria-pressed', 'true')
  await panel.getByRole('button', { name: 'Accept' }).click()
  await expect(panel.getByRole('button', { name: 'Accepted' })).toHaveAttribute('aria-pressed', 'true')
  await expect(panel.getByRole('button', { name: 'Decline' })).toHaveAttribute('aria-pressed', 'false')
})

test('a busy button suppresses further submissions and recovers on cancellation', async ({ demo }) => {
  const panel = await demo('neumorph-button')
  const confirm = panel.getByRole('button', { name: 'Confirm' })
  await confirm.click()
  const busy = panel.getByRole('button', { name: 'Loading' })
  await expect(busy).toBeDisabled()
  await expect(busy).toHaveAttribute('aria-busy', 'true')
  await panel.getByRole('button', { name: 'Cancel' }).click()
  await expect(confirm).toBeEnabled()
})

test('gradient button cycles through the available color presets', async ({ demo }) => {
  const panel = await demo('bg-animate-button')
  const button = panel.getByRole('button', { name: 'Try another' })
  await expect(button).toHaveAttribute('data-gradient', 'candy')
  await button.press('Enter')
  await expect(button).toHaveAttribute('data-gradient', 'ocean')
  await button.click()
  await expect(button).toHaveAttribute('data-gradient', 'forest')
})

test('the glow variant follows the chosen color and restores it on a second click', async ({
  demo,
}) => {
  const button = (await demo('glow-button')).getByRole('button', { name: 'Explore collection' })
  await button.click()
  await expect(button).toHaveCSS('--glow', '#56f9cc')
  await button.press('Space')
  await expect(button).toHaveCSS('--glow', '#ffaa81')
})

test('beam buttons use the same new color and clean up old styles', async ({ demo, page }) => {
  const panel = await demo('border-beam-button')
  const beams = panel.locator('.cu-beam-effect')
  await expect(beams).toHaveCount(2)
  const key = await beams.first().getAttribute('data-beam')
  expect(key).toBeTruthy()
  await panel.getByRole('button', { name: 'Next color' }).click()
  for (const el of await beams.all()) await expect(el).not.toHaveAttribute('data-beam', key!)
  await expect(page.locator('style[data-cu-beam="' + key + '"]')).toHaveCount(0)
  const next = await beams.first().getAttribute('data-beam')
  await panel.getByRole('button', { name: 'Generate' }).click()
  await expect(beams.first()).not.toHaveAttribute('data-beam', next!)
})

for (const [id, choice] of [
  ['texture-overlay', 'paperGrain'],
  ['bg-image-texture', 'inflicted'],
] as const) {
  test(id + ' swaps its actual texture and supports a plain surface', async ({ demo }) => {
    const panel = await demo(id)
    const select = panel.getByRole('combobox')
    const paint = panel.locator(
      id === 'bg-image-texture' ? '.cu-image-texture:not(button > *) > .cu-overlay' : '.cu-overlay',
    )
    const initial = await paint.getAttribute('style')
    if (id === 'bg-image-texture') {
      const samples = panel.getByRole('group', { name: 'Texture samples' }).getByRole('button')
      await expect(samples).toHaveCount(5)
      const paints = new Set<string>()
      for (const sample of await samples.all()) {
        await sample.click()
        await expect(sample).toHaveAttribute('aria-pressed', 'true')
        const background = await paint.evaluate((el) => getComputedStyle(el).backgroundImage)
        expect(background).toContain('gradient(')
        expect(background).not.toContain('url(')
        paints.add(background)
      }
      expect(paints.size).toBe(5)
    }
    await select.selectOption(choice)
    await expect(paint).not.toHaveAttribute('style', initial!)
    await select.selectOption('none')
    await expect(paint).toHaveCount(0)
    await select.selectOption({ index: 0 })
    await expect(paint).toHaveAttribute('style', initial!)
  })
}

test('the terminal shows output from the active tab without retaining stale lines', async ({
  demo,
}) => {
  const panel = await demo('terminal-animation')
  await expect(panel).toContainText('Studio is ready.')
  const commands = panel.getByRole('group', { name: 'Commands' })
  await commands.getByRole('button', { name: 'dev' }).click()
  await expect(commands.getByRole('button', { name: 'dev' })).toHaveAttribute('aria-pressed', 'true')
  await expect(panel).toContainText('pnpm dev')
  await expect(panel).not.toContainText('Studio is ready.')
  await commands.getByRole('button', { name: 'build' }).click()
  await expect(panel).toContainText('Build complete.')
  await expect(panel).not.toContainText('http://localhost')
})

test('the local background video starts paused with reduced motion and remains controllable', async ({
  demo,
}) => {
  const panel = await demo('bg-media')
  const video = panel.locator('video')
  await expect(video).toHaveJSProperty('paused', true)
  await expect(video).toHaveJSProperty('muted', true)
  await panel.getByRole('button', { name: 'Play video' }).click()
  await expect(video).toHaveJSProperty('paused', false)
  await panel.getByRole('button', { name: 'Pause video' }).click()
  await expect(video).toHaveJSProperty('paused', true)
})

test('an animated text fill switches to a static image on a motion preference change', async ({
  demo,
  page,
}) => {
  const panel = await demo('text-gif')
  const image = panel.locator('.cu-gif-wrap img')
  await expect(image).not.toHaveAttribute('src', /animateTransform/)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(image).toHaveAttribute('src', /animateTransform/)
  await expect(panel.locator('.cu-text-gif')).toHaveCSS('background-image', /animateTransform/)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(panel.locator('.cu-text-gif')).toHaveCSS('background-image', /data:image/)
  await expect(image).not.toHaveAttribute('src', /animateTransform/)
})

// A successful WebGL 2 check is insufficient. A mismatched vertex/fragment uniform can
// still reject the program on Safari or Firefox even after a context is created.
for (const id of ['shader-lens-blur', 'shader-shape-lens-blur'] as const) {
  test(id + ' links every variation, including after a live switch', async ({ demo, page }) => {
    const panel = await demo(id)
    const shader = panel.locator('.cu-shader')
    await shader.scrollIntoViewIfNeeded()
    const supports = await page.evaluate(() => {
      const gl = document.createElement('canvas').getContext('webgl2')
      gl?.getExtension('WEBGL_lose_context')?.loseContext()
      return !!gl
    })
    const canvas = shader.locator('canvas')
    for (const variation of id === 'shader-lens-blur' ? [3, 2, 1, 0] : [0, 1, 2, 3]) {
      const previous = (await canvas.count()) ? await canvas.elementHandle() : null
      if (id === 'shader-lens-blur') {
        if (variation !== 3) await panel.getByRole('slider', { name: 'Variation' }).press('ArrowLeft')
        await expect(panel.getByRole('slider')).toHaveValue(String(variation))
      } else {
        await panel
          .getByRole('combobox', { name: 'Variation' })
          .selectOption({ label: String(variation) })
      }
      if (supports) {
        await expect(shader).toHaveAttribute('data-shader', 'webgl')
        await expect(canvas).toHaveCount(1)
        await expect(canvas).toBeVisible()
        if (previous && variation !== (id === 'shader-lens-blur' ? 3 : 0)) {
          await expect.poll(() => previous.evaluate((el) => el.isConnected)).toBe(false)
        }
      } else {
        await expect(shader).toHaveAttribute('data-shader', 'fallback')
        await expect(shader).toHaveCSS('background-image', /radial-gradient/)
      }
      await previous?.dispose()
    }
  })
}
test('fluted glass stays visible after changing distortion and grid style', async ({ demo, page }) => {
  const panel = await demo('fluted-glass')
  const shape = panel.getByRole('combobox', { name: 'Glass shape' })
  const amount = panel.getByRole('slider', { name: 'Distortion' })
  const root = panel.locator('.cu-fluted-glass')
  await root.scrollIntoViewIfNeeded()
  const shader = root.locator('.cu-shader')
  await expect(shader).toBeAttached()
  const supports = await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2'))
  if (supports) await expect(shader).toHaveAttribute('data-shader', 'webgl')
  await shape.selectOption('zigzag')
  await amount.press('Home')
  await expect(amount).toHaveValue('0')
  await amount.press('End')
  await expect(amount).toHaveValue('1')
  await expect(shape).toHaveValue('zigzag')
  if (supports) await expect(shader.locator('canvas')).toBeVisible()
  else await expect(root.locator('.cu-fluted-fallback')).toHaveCSS('background-image', /data:image/)
})
