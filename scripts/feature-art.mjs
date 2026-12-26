// Regenerate the gallery's illustrative slides from the local Vue components.
// Run with the locked Playwright Chromium build after editing their examples.
import { mkdir, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { chromium } from '@playwright/test'
import { createServer } from 'vite'

const scenes = [
  {
    id: 'lightboard',
    selector: '.cu-board-demo',
    title: 'LightBoard',
    width: 560,
    background:
      'repeating-linear-gradient(0deg,transparent 0 3px,#0001 3px 4px),radial-gradient(ellipse at 47% 85%,#2a5549,#142824 60%,#0a1917)',
  },
  {
    id: 'dynamic-island',
    selector: '.cu-island',
    title: 'Dynamic Island',
    width: 460,
    background:
      'radial-gradient(circle at 80% 110%,#f9c984 0%,#dc8866 31%,#bd877e 48%,#685979 75%,#464762 95%)',
  },
  {
    id: 'globe',
    selector: '.cu-planet',
    title: 'Globe',
    width: 560,
    background: 'radial-gradient(ellipse at 50% 100%,#2f7282,#14272e 60%,#09161e)',
  },
  {
    id: 'halo-select',
    selector: '.cu-select-trigger',
    title: 'Halo Select',
    width: 460,
    background: 'radial-gradient(ellipse at 5% 5%,#ffe0bd,#eba696 52%,#a57384)',
  },
  {
    id: 'halo-button',
    selector: '.cu-halo-button',
    title: 'Halo Button',
    width: 720,
    background: 'radial-gradient(ellipse at 50% 110%,#dfefa9,#70d6ba 31%,#21665d 64%,#0e2b2c)',
  },
]
const server = await createServer({
  server: { host: '127.0.0.1', port: 0, open: false, hmr: false },
  logLevel: 'error',
})
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
try {
  await server.listen()
  await mkdir('src/assets/gallery', { recursive: true })
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1.5,
    reducedMotion: 'reduce',
    colorScheme: 'light',
    locale: 'en-US',
  })
  const errors = []
  page.setDefaultTimeout(120000)
  page.on('pageerror', (err) => errors.push(err))
  const captures = new Map()
  for (const scene of scenes) {
    await page.goto(server.resolvedUrls.local[0] + '#/' + scene.id, { waitUntil: 'commit' })
    const panel = page.locator('[data-preview="' + scene.id + '"]:not(.lab-compact)')
    const target = panel.locator(scene.selector).first()
    await target.scrollIntoViewIfNeeded()
    if (scene.id === 'lightboard') await panel.getByLabel('Message').fill('LIGHTBOARD')
    await page.evaluate(() => document.fonts.ready)
    if (scene.id === 'globe') await panel.locator('.cu-planet[data-renderer]').waitFor()
    await target.evaluate((el, { id, width, title, background }) => {
      const stage = document.createElement('div')
      stage.id = 'capture'
      stage.style.cssText = `width:${width}px;height:396px;position:fixed;z-index:9999;overflow:hidden;top:0;left:0;display:grid;place-items:center;grid-template-columns:minmax(0,1fr);background:${background}`
      const label = document.createElement('b')
      label.textContent = title.toUpperCase()
      label.style.cssText =
        'position:absolute;top:21px;left:22px;z-index:2;letter-spacing:0.1em;font:500 13px/1.3 var(--cu-mono);color:#ffffffcf'
      if (id === 'halo-select') label.style.color = '#5f3341'
      const wrap = document.createElement('div')
      wrap.style.cssText =
        'display:grid;place-items:center;max-width:100%;filter:drop-shadow(0 14px 22px #0003)'
      if (id === 'globe') wrap.style.cssText += ';width:356px;margin-top:20px;filter:none'
      if (id === 'lightboard') wrap.style.cssText += ';width:500px'
      if (id === 'dynamic-island') wrap.style.cssText += ';width:385px'
      if (id.startsWith('halo'))
        wrap.style.transform = id === 'halo-button' ? 'scale(1.65)' : 'scale(1.35)'
      document.body.append(stage)
      stage.append(label, wrap)
      wrap.append(el)
    }, scene)
    // Let layout observers settle, especially the WebGL canvas and dot matrix.
    await page.evaluate(async () => {
      for (let i = 0; i < 8; i++) await new Promise(requestAnimationFrame)
    })
    const data = await page.locator('#capture').screenshot({ animations: 'disabled' })
    const webp = execFileSync(
      'ffmpeg',
      [
        '-hide_banner',
        '-loglevel',
        'error',
        '-i',
        'pipe:0',
        '-map_metadata',
        '-1',
        '-c:v',
        'libwebp',
        '-quality',
        '91',
        '-compression_level',
        '6',
        '-frames:v',
        '1',
        '-f',
        'webp',
        'pipe:1',
      ],
      { input: data, windowsHide: true },
    )
    captures.set(scene.id, webp)
    console.log(scene.id, webp.byteLength)
    await page.goto('about:blank')
  }
  if (errors.length) throw new AggregateError(errors, 'One of the gallery examples failed')
  for (const [name, bytes] of captures) await writeFile('src/assets/gallery/' + name + '.webp', bytes)
} finally {
  await browser.close()
  await server.close()
}
