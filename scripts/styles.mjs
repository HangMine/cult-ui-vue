/** Enable CSS imports per entry. Keep font files separate for lazy browser loading. */
import { readFileSync, readdirSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { closure, styleFiles, css } from './source-files.mjs'

for (const dir of ['dist/styles', 'dist/css', 'dist/fonts']) mkdirSync(dir, { recursive: true })
for (const name of css.keys()) copyFileSync('src/styles/' + name, 'dist/css/' + name)
const entries = readdirSync('src/items').filter((name) => name.endsWith('.ts'))
for (const entry of entries) {
  const parts = styleFiles(closure(['items/' + entry]).files)
  const code = parts.map((name) => "@import '../css/" + name + "';").join('\n')
  writeFileSync('dist/styles/' + entry.slice(0, -3) + '.css', code + '\n')
}
// Library mode inlines font data by default. Browsers should fetch a particular
// face only if a pixel text component actually uses it.
let combined = readFileSync('dist/style.css', 'utf8')
let fonts = 0
for (const font of readdirSync('src/fonts').filter((f) => f.endsWith('.woff2'))) {
  const encoded = readFileSync('src/fonts/' + font).toString('base64')
  if (!combined.includes(encoded)) continue
  copyFileSync('src/fonts/' + font, 'dist/fonts/' + font)
  const i = combined.indexOf(encoded)
  const start = combined.lastIndexOf('data:', i)
  assert(start >= 0 && i - start < 65)
  combined = combined.replaceAll(combined.slice(start, i) + encoded, './fonts/' + font)
  fonts++
}
assert(fonts === 5 || combined.includes('./fonts/GeistPixel-'), 'Pixel font extraction failed')
writeFileSync('dist/style.css', combined)
console.log(
  entries.length,
  'style entry points ·',
  fonts,
  'external fonts · combined CSS',
  Buffer.byteLength(combined),
  'bytes',
)
