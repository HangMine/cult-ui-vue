/** Exercise the actual packaged command on loopback. Never advertise a LAN service in tests. */
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { readFileSync, writeFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'
import { webkit } from '@playwright/test'
import jsQR from 'jsqr'

function decode(lines) {
  const size = lines[0].length
  const scale = 6
  const width = size * scale,
    height = lines.length * 2 * scale
  const pixels = new Uint8ClampedArray(width * height * 4)
  for (let y = 0; y < height; y++) {
    const line = lines[Math.floor(y / (scale * 2))]
    for (let x = 0; x < width; x++) {
      const char = line[Math.floor(x / scale)]
      const white = char === '█' || char === (Math.floor(y / scale) % 2 ? '▄' : '▀')
      const i = (y * width + x) * 4
      pixels[i] = pixels[i + 1] = pixels[i + 2] = white ? 255 : 0
      pixels[i + 3] = 255
    }
  }
  return jsQR(pixels, width, height)?.data
}
const launcher = spawn(process.execPath, ['artifacts/phone/preview.mjs', '--host=127.0.0.1'], {
  windowsHide: true,
  stdio: ['ignore', 'pipe', 'pipe'],
})
const done = once(launcher, 'exit')
let browser
try {
  const output = await new Promise((accept, reject) => {
    let data = ''
    const timer = setTimeout(() => reject(Error('Local launcher timed out')), 15000)
    launcher.stdout.setEncoding('utf8')
    launcher.stdout.on('data', (part) => {
      data += part
      if (data.includes('Ctrl+C')) {
        clearTimeout(timer)
        accept(data)
      }
    })
    launcher.once('error', reject)
    launcher.stderr.on('data', (e) => {
      clearTimeout(timer)
      reject(Error(String(e)))
    })
  })
  const lines = output.replaceAll('\r', '').trimEnd().split('\n')
  const url = lines[1]
  assert.match(url, /^http:\/\/127\.0\.0\.1:\d+\/[\w-]{22}\/$/)
  assert.equal(decode(lines.slice(2, -1)), url, 'QR must match printed URL')
  const { origin } = new URL(url)
  const bytes = readFileSync('artifacts/cult-ui-vue.html')
  const result = await fetch(url)
  assert.equal(result.status, 200)
  assert.equal(result.headers.get('content-encoding'), 'gzip')
  assert(Buffer.from(await result.arrayBuffer()).equals(bytes))
  const head = await fetch(url, { method: 'HEAD', headers: { 'Accept-Encoding': 'identity' } })
  assert.equal(Number(head.headers.get('content-length')), bytes.length)
  assert.equal((await fetch(origin + '/')).status, 404)
  assert.equal((await fetch(origin + '/package.json')).status, 404)
  assert.equal((await fetch(url + 'src/index.ts')).status, 404)
  assert.equal((await fetch(url, { method: 'POST' })).status, 405)
  browser = await webkit.launch()
  const page = await browser.newPage({
    isMobile: true,
    hasTouch: true,
    viewport: { width: 390, height: 844 },
    locale: 'zh-CN',
    reducedMotion: 'reduce',
  })
  const issues = []
  page.on('pageerror', (err) => issues.push(err.message))
  page.on('request', (request) => {
    if (/^https?:/.test(request.url()) && !request.url().startsWith(url))
      issues.push('Unexpected HTTP request')
  })
  await page.goto(url)
  await page.locator('.lab-tile-link').first().waitFor()
  await page.locator('.lab-tile-link[href="#/halo-button"]').tap()
  const panel = page.locator('[data-preview="halo-button"]:not(.lab-compact)')
  await panel.getByRole('button').tap()
  await panel.locator('[aria-busy=true]').waitFor()
  async function search(term, id) {
    await page.locator('.lab-search').tap()
    const dialog = page.getByRole('dialog')
    await dialog.getByRole('combobox').fill(term)
    const result = dialog.getByRole('option')
    await result.first().waitFor()
    assert.equal(await result.count(), 1)
    await result.first().tap()
    const example = page.locator('[data-preview="' + id + '"]:not(.lab-compact)')
    await example.waitFor()
    return example
  }

  const lightboard = await search('LED 点阵灯牌', 'lightboard')
  const field = lightboard.getByRole('textbox', { name: 'Message' })
  const canvas = lightboard.locator('canvas.cu-lightboard')
  await field.fill('你好 VUE 3')
  await field.blur()
  await canvas.scrollIntoViewIfNeeded()
  const pixels = () =>
    canvas.evaluate((el) => {
      const data = el.getContext('2d').getImageData(0, 0, el.width, el.height).data
      let ink = 0,
        drawn = 0
      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 1] > 185 && data[i] < 115) ink++
        if (data[i] > 185 && data[i + 1] > 150 && data[i + 2] < 155) drawn++
      }
      return { ink, drawn }
    })
  assert((await pixels()).ink > 40)
  await lightboard.getByRole('button', { name: 'Draw' }).tap()
  await canvas.tap({ position: { x: 12, y: 16 } })
  assert((await pixels()).drawn > 0, 'Touch did not paint the canvas')
  await lightboard.getByRole('button', { name: 'Reset' }).tap()
  assert.equal((await pixels()).drawn, 0)
  await lightboard.getByRole('button', { name: 'Draw' }).tap()
  await page.setViewportSize({ width: 844, height: 390 })
  await canvas.scrollIntoViewIfNeeded()
  assert.equal(await field.inputValue(), '你好 VUE 3')
  assert((await pixels()).ink > 40)
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
  await page.setViewportSize({ width: 390, height: 844 })
  const select = await search('halo-select', 'halo-select')
  const trigger = select.getByRole('combobox', { name: 'Region' })
  await trigger.tap()
  await page.getByRole('option', { name: 'Hong Kong' }).tap()
  assert.match(await trigger.textContent(), /Hong Kong/)
  await page.goBack()
  await lightboard.waitFor()
  assert.equal(new URL(page.url()).hash, '#/lightboard')
  assert.deepEqual(issues, [])
  const report = {
    loopback: true,
    qrMatches: true,
    bytes: bytes.length,
    readOnly: true,
    webkitTap: true,
    chineseSearch: true,
    touchDrawing: true,
    landscape: true,
    selectAndBack: true,
    issues,
  }
  writeFileSync('artifacts/phone-report.json', JSON.stringify(report, null, 2) + '\n')
  console.log(
    'QR decoded. HTML verified. WebKit search, taps, drawing, rotation, select and history passed on loopback.',
  )
} finally {
  if (launcher.exitCode === null) launcher.kill()
  await done
  await browser?.close()
}
