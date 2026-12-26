import { expect, test } from './fixture'
import type { Locator } from '@playwright/test'

// Validate the actual SVG paint references. IDs are generated per Vue instance.
async function localPaint(root: Locator) {
  const report = await root.evaluate((el) => {
    const ids = Array.from(el.querySelectorAll('[id]'), (node) => node.id)
    const used = new Set<string>()
    for (const node of el.querySelectorAll('*')) {
      for (const attr of node.attributes) {
        for (const match of attr.value.matchAll(/url\(["']?#([^"')]+)["']?\)/g)) used.add(match[1])
        if (node instanceof SVGUseElement && attr.name.endsWith('href') && attr.value.startsWith('#'))
          used.add(attr.value.slice(1))
      }
    }
    return {
      duplicates: ids.filter((v, i) => ids.indexOf(v) !== i),
      missing: [...used].filter((v) => !ids.includes(v)),
    }
  })
  expect(report).toEqual({ duplicates: [], missing: [] })
}

for (const [id, minimum] of [
  ['gateway-endpoint-illustration', 14],
  ['gateway-route-illustration', 19],
  ['gateway-svg-illustration', 8],
  ['illustration-fluid-rendering', 26],
  ['illustration-graph', 10],
  ['fluid-ai-workloads', 21],
  ['circuit-board', 36],
] as const) {
  test(id + ' draws its shapes with local SVG references', async ({ demo }) => {
    const panel = await demo(id)
    const svg = panel.locator('svg').first()
    await expect(svg).toBeVisible()
    // The routing glyphs mix paths, three stacked bars and a circular tile.
    // Count the icon geometry without counting the surrounding bubble frames.
    const routes = id === 'gateway-route-illustration'
    const shapes = svg.locator(routes ? 'path, g[data-slot$="-icon"] :is(rect, circle)' : 'path')
    const lengths = await shapes.evaluateAll((nodes) =>
      nodes.map((node) => (node as SVGGeometryElement).getTotalLength()),
    )
    expect(lengths.filter((n) => Number.isFinite(n) && n > 0).length).toBeGreaterThanOrEqual(minimum)
    if (routes) {
      const glyphs = svg.locator('g[data-slot$="-icon"], [data-slot="gateway-routing-center"] > g')
      await expect(glyphs).toHaveCount(4)
      for (const glyph of await glyphs.all()) await expect(glyph).toBeVisible()
    }
    await localPaint(panel)
  })
}

test('the illustration grid can mount all three independent gateway drawings together', async ({
  demo,
}) => {
  const panel = await demo('illustration-card-grid')
  const cells = panel.locator('.cu-illustration-foot')
  await expect(cells).toHaveCount(3)
  for (const cell of await cells.all()) await expect(cell.locator('svg').first()).toBeVisible()
  await localPaint(panel)
})

test('the deployment globe follows status, accent and node controls', async ({ demo }) => {
  const panel = await demo('illustration-globe-vercel')
  const status = panel.getByRole('status')
  const accent = panel.getByRole('button', { name: 'Teal' })
  const nodes = panel.getByRole('button', { name: 'Dots' })
  await expect(status).toHaveText('deployed')
  await accent.click()
  await expect(accent).toHaveAttribute('aria-pressed', 'true')
  await nodes.click()
  await expect(nodes).toHaveAttribute('aria-pressed', 'true')
  await panel.getByRole('button', { name: /^error$/i }).click()
  await expect(status).toHaveText('failed')
  await expect(accent).toBeDisabled()
  await panel.getByRole('button', { name: /^deploying$/i }).click()
  await expect(status).toHaveText('deploying…')
  await expect(accent).toBeEnabled()
  await panel.getByRole('button', { name: 'Replay globe animation' }).click()
  await expect(panel.locator('.cu-deploy-svg')).toBeVisible()
  await localPaint(panel)
})

test('the two suggestion cards retain distinct progress and mixed result clips', async ({ demo }) => {
  const panel = await demo('agent-suggest-card-stack')
  await expect(panel).toContainText('Review styles')
  await expect(panel).toContainText('Check changes')
  const primary = panel.locator('[data-slot="agent-suggest-progress-primary"]')
  const secondary = panel.locator('[data-slot="agent-suggest-progress-secondary"]')
  await expect(primary.locator('rect').first()).toBeVisible()
  const bars = secondary.locator('g[clip-path] rect')
  await expect(bars).toHaveCount(3)
  expect(Number(await bars.nth(1).getAttribute('width'))).toBeCloseTo(352 * 0.56, 0)
  await localPaint(panel)
})

test('the checkpoint keeps both line layers while the status card is readable', async ({ demo }) => {
  const panel = await demo('security-checkpoint')
  await expect(panel.locator('.cu-check-card')).toContainText('Security Checkpoint')
  await expect(panel.locator('.cu-check-layer')).toHaveCount(2)
  const counts = await panel
    .locator('.cu-check-layer')
    .evaluateAll((nodes) => nodes.map((n) => n.childElementCount))
  expect(counts.every((n) => n > 0)).toBeTruthy()
})

test('the merging illustration places custom artwork alongside the default shapes', async ({
  demo,
}) => {
  const panel = await demo('merging-bubbles')
  const start = panel.getByRole('img', { name: 'Mint layers', exact: true })
  await expect(start).toBeVisible()
  await expect(start.locator('path')).toHaveCount(3)
  const end = panel.locator('.cu-bubble-join > span:last-child svg')
  await expect(end).toBeVisible()
  await expect(end.locator('path')).toHaveCount(6)
  await expect(panel.locator('.cu-bubble-join > svg').first()).toBeVisible()
  await localPaint(panel)
})

test('collaborator cursors retain all six unique names', async ({ demo }) => {
  const panel = await demo('illustration-cursor')
  await expect(panel.locator('.cu-illus-cursor b')).toHaveText([
    'John',
    'Jane',
    'Jim',
    'Jill',
    'Jack',
    'Mina',
  ])
  await expect(panel.locator('.cu-illus-cursor svg')).toHaveCount(6)
})

test('comment annotations preserve inline code, author identity and device marks', async ({ demo }) => {
  const panel = await demo('illustration-comment-bubble')
  await expect(panel.getByRole('img', { name: 'Jane' })).toHaveText('JA')
  await expect(panel.locator('.cu-comment-code')).toHaveText('beta')
  expect(await panel.locator('svg').count()).toBeGreaterThanOrEqual(3)
})

for (const id of ['bg-animated-fractal-dot-grid', 'canvas-fractal-grid']) {
  test(id + ' draws a nonblank transparent canvas with reduced motion', async ({ demo }) => {
    const panel = await demo(id)
    const canvas = panel.locator('canvas.cu-artboard')
    await canvas.scrollIntoViewIfNeeded()
    await expect
      .poll(() =>
        canvas.evaluate((el: HTMLCanvasElement) => {
          const ctx = el.getContext('2d')
          if (!ctx || !el.width || !el.height) return false
          const pixels = ctx.getImageData(0, 0, el.width, el.height).data
          let painted = 0
          for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 0) painted++
          return painted > 80 && painted < el.width * el.height * 0.7
        }),
      )
      .toBe(true)
  })
}
test('the stripe background respects column count and explicit solid columns', async ({ demo }) => {
  const panel = await demo('stripe-bg-guides')
  const columns = panel.locator('.cu-guide')
  await expect(columns).toHaveCount(8)
  expect(
    await columns.evaluateAll((cols) =>
      cols.flatMap((n, i) => (n.getAttribute('data-solid') === 'true' ? [i + 1] : [])),
    ),
  ).toEqual([2, 4, 6])
})
test('the gradient scene keeps a visible static frame with reduced motion', async ({ demo }) => {
  const panel = await demo('bg-animated-gradient')
  const layers = panel.locator('.cu-gradient-frames > *')
  await expect(layers.first()).toHaveCSS('opacity', '1')
  await expect(layers.first()).toHaveCSS('background-image', /gradient/)
  for (const layer of (await layers.all()).slice(1)) await expect(layer).toHaveCSS('opacity', '0')
})
test('the glass displacement filter links to its local SVG noise source', async ({ demo }) => {
  const panel = await demo('distorted-glass')
  const id = await panel.locator('filter').getAttribute('id')
  expect(id).toBeTruthy()
  await expect(panel.locator('.cu-glass-noise')).toHaveCSS('filter', new RegExp('#' + id))
  await expect(panel.locator('feDisplacementMap')).toHaveAttribute('in2', 'warp')
  await localPaint(panel)
})
test('top and bottom edge blur size and layer separately', async ({ demo }) => {
  const panel = await demo('edge-blur')
  const layers = panel.locator('.cu-edge-blur')
  await expect(layers).toHaveCount(2)
  await expect(layers.first()).toHaveCSS('height', '90px')
  await expect(layers.last()).toHaveCSS('height', '92px')
  for (const side of await layers.all()) await expect(side.locator('.cu-overlay')).toHaveCount(5)
})

for (const [id, target] of [
  ['hero-dithering', 'dither-image'],
  ['hero-color-panel', 'bg-animated-gradient'],
  ['hero-static-radial-gradient', 'bg-image-texture'],
] as const) {
  test(id + ' renders a shader or a fallback and opens the linked effect', async ({ demo, page }) => {
    const panel = await demo(id)
    const shader = panel.locator('.cu-shader:visible')
    await expect(shader).toHaveCount(1)
    await shader.scrollIntoViewIfNeeded()
    await expect
      .poll(() =>
        shader.evaluate((el) => {
          if (el.getAttribute('data-shader') === 'webgl') return !!el.querySelector('canvas')
          return getComputedStyle(el).backgroundImage.includes('gradient')
        }),
      )
      .toBe(true)
    await panel
      .locator('a[href="#/' + target + '"]:visible')
      .first()
      .click()
    await expect(page.locator('[data-preview="' + target + '"]:not(.lab-compact)')).toBeVisible()
  })
}
