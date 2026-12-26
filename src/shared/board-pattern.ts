import { defaultFont, sevenSegmentFont } from './board-font'

type Glyph = { width: number; pixels: Uint8Array }
type Sampler = (value: string) => Glyph | undefined

// Rasterize only unsupported characters, in a scratch canvas at most 256×128.
// The display stays free of bitmap font downloads and repeated reads per frame.
function sampler(rows: number, source?: Document): Sampler {
  const scale = rows <= 32 ? 3 : 1
  const height = rows * scale
  const surface = source?.createElement('canvas')
  if (!surface) return () => undefined
  surface.width = 2 * height
  surface.height = height
  const ctx = surface.getContext('2d', { willReadFrequently: true })
  if (!ctx) return () => undefined
  ctx.font =
    '500 ' +
    Math.max(1, rows - 1) * scale +
    'px system-ui, "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", "Apple Color Emoji", "Segoe UI Emoji", sans-serif'
  ctx.fillStyle = 'white'
  return (character) => {
    const m = ctx.measureText(character)
    const width = Math.max(1, Math.min(rows * 2, Math.ceil(m.width / scale)))
    const left = m.actualBoundingBoxLeft || 0
    const right = m.actualBoundingBoxRight || m.width
    const ascent = m.actualBoundingBoxAscent || height * 0.75
    const descent = m.actualBoundingBoxDescent || 0
    ctx.clearRect(0, 0, surface.width, height)
    ctx.fillText(
      character,
      (width * scale + left - right) / 2,
      (height + ascent - descent) / 2,
      width * scale,
    )
    const rgba = ctx.getImageData(0, 0, width * scale, height).data
    const pixels = new Uint8Array(width * rows)
    let ink = false
    for (let i = 0; i < pixels.length; i++) {
      const x = (i % width) * scale
      const y = Math.floor(i / width) * scale
      let alpha = 0
      for (let j = 0; j < scale; j++) {
        let at = ((y + j) * width * scale + x) * 4 + 3
        for (let k = 0; k < scale; k++, at += 4) alpha += rgba[at] ?? 0
      }
      if (alpha >= scale * scale * 70) {
        pixels[i] = 3
        ink = true
      }
    }
    return ink ? { width, pixels } : undefined
  }
}

function bitmap(lines: string[][], rows: number, zoom: number) {
  const width = (lines[0]?.length ?? 0) * zoom
  const pixels = new Uint8Array(rows * width)
  const top = Math.floor((rows - lines.length * zoom) / 2)
  for (let y = 0; y < rows; y++) {
    const line = lines[Math.floor((y - top) / zoom)]
    if (!line) continue
    for (let i = 0; i < line.length; i++) {
      if (line[i] === '1') pixels.fill(3, y * width + i * zoom, y * width + (i + 1) * zoom)
    }
  }
  return { width, pixels }
}

function characters(value: string) {
  const text = value.trim().toUpperCase().replace(/\s+/g, ' ')
  if (/^[\x20-\x7e]*$/.test(text)) return text.slice(0, 2048).split('')
  if (typeof Intl.Segmenter !== 'function') return Array.from(text).slice(0, 2048)
  const items: string[] = []
  for (const item of new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text)) {
    items.push(item.segment)
    if (items.length === 2048) break
  }
  return items
}

/** Return the actual storage and first visible column. Keep the original three-space gap. */
export function buildBoardPattern(
  text: string,
  rows: number,
  font: 'default' | '7segment',
  source?: Document,
) {
  const zoom = Math.max(1, Math.floor(rows / defaultFont.A.length))
  const cache = new Map<string, Glyph>()
  let read: Sampler | undefined
  function glyph(c: string) {
    const cached = cache.get(c)
    if (cached) return cached
    const lines = (font === '7segment' && sevenSegmentFont[c]) || defaultFont[c]
    let result: Glyph | undefined
    if (lines) result = bitmap(lines, rows, zoom)
    else {
      read ??= sampler(rows, source)
      try {
        result = read(c)
      } catch {
        /* Canvas read-back may be disabled. Keep the missing glyph visible. */
      }
    }
    result ??= bitmap(defaultFont['?'], rows, zoom)
    cache.set(c, result)
    return result
  }
  // The upstream three-space pause still separates repetitions. A full
  // 15-column word break scales too far between mixed CJK and Latin glyphs.
  const start = (glyph(' ').width + zoom) * 3
  const spaceWidth = /[^\x00-\x7f]/.test(text) ? zoom : start - zoom
  const space = { width: spaceWidth, pixels: new Uint8Array(rows * spaceWidth) }
  const run = characters(text).map((c) => (c === ' ' ? space : glyph(c)))
  const width = run.reduce((n, letter) => n + letter.width + zoom, 2 * start)
  const data = Array.from({ length: rows }, () => new Uint8Array(width))
  let offset = start
  for (const { width: w, pixels } of run) {
    for (const [y, row] of data.entries()) row.set(pixels.subarray(y * w, (y + 1) * w), offset)
    offset += w + zoom
  }
  return { start, data }
}
