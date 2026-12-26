// Regenerate only when changing the bundled vector or Paper Shaders version.
import { readFile, writeFile } from 'node:fs/promises'
import { build } from 'vite'
import { chromium } from '@playwright/test'

const svg = await readFile('src/assets/mint-fold.svg', 'utf8')
// Heatmap reads luminance on white, while liquid metal samples alpha. Keep the
// same silhouette in both masks regardless of the static artwork's highlights.
const silhouette = svg.replace(/(fill|stroke)="(?!none")[^"]+"/g, '$1="black"')
const built = await build({
  configFile: false,
  logLevel: 'error',
  publicDir: false,
  build: {
    write: false,
    lib: {
      entry: 'node_modules/@paper-design/shaders/dist/index.js',
      formats: ['iife'],
      name: 'PaperShaders',
    },
  },
})
const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  await page.addScriptTag({ content: built[0].output[0].code })
  for (const effect of ['heatmap', 'liquid-metal']) {
    const mask = await page.evaluate(
      async ({ src, artwork, effect }) => {
        const paper = window.PaperShaders
        const full =
          effect === 'heatmap'
            ? (await paper.toProcessedHeatmap(src)).blob
            : (await paper.toProcessedLiquidMetal(src)).pngBlob
        // Sampled channels encode distances rather than a photograph. 1024px covers the
        // 500 CSS px desktop disk at 2x, without shipping a 4096px texture for it.
        const bitmap = await createImageBitmap(full, { resizeWidth: 1024, resizeQuality: 'high' })
        const canvas = document.createElement('canvas')
        canvas.width = bitmap.width
        canvas.height = bitmap.height
        const context = canvas.getContext('2d', { willReadFrequently: true })
        context.drawImage(bitmap, 0, 0)
        bitmap.close()
        if (effect === 'heatmap') {
          // Bake the fold highlights into the inset channel. Keep Paper's
          // outline and halo intact, with no second texture at runtime.
          const { width, height } = canvas
          const field = context.getImageData(0, 0, width, height)
          const mark = new Image()
          mark.src = artwork
          await mark.decode()
          const pad = (width * 0.375) / 1.75
          context.clearRect(0, 0, width, height)
          context.filter = 'blur(1.5px)'
          context.drawImage(mark, pad, pad, width - 2 * pad, height - 2 * pad)
          const face = context.getImageData(0, 0, width, height).data
          for (let i = 0; i < face.length; i += 4) {
            const shade = (255 - face[i + 1]) * (face[i + 3] / 255)
            field.data[i + 2] += 0.52 * shade
          }
          context.putImageData(field, 0, 0)
        }
        const blob = await new Promise((resolve) => canvas.toBlob(resolve))
        return await new Promise((resolve, reject) => {
          const reader = new FileReader()
          reader.onload = () => resolve(reader.result.split(',')[1])
          reader.onerror = () => reject(reader.error)
          reader.readAsDataURL(blob)
        })
      },
      {
        src: 'data:image/svg+xml;base64,' + Buffer.from(silhouette).toString('base64'),
        artwork: 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64'),
        effect,
      },
    )
    const bytes = Buffer.from(mask, 'base64')
    if (bytes.toString('ascii', 1, 4) !== 'PNG') throw new Error('Invalid mask')
    await writeFile('src/assets/' + effect + '-mask.png', bytes)
    console.log(effect, bytes.readUInt32BE(16), bytes.readUInt32BE(20), bytes.length, 'bytes')
  }
} finally {
  await browser.close()
}
