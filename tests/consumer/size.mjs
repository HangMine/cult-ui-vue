import { build } from 'vite'
import { gzipSync } from 'node:zlib'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'

const version = process.env.CONSUMER_NUXT || '4.5.2'
assert.match(version, /^4\.\d+\.\d+$/)
const root = resolve('artifacts/pack-' + version, 'size')
mkdirSync(root, { recursive: true })
const stats = {}
for (const [name, path, style] of [
  ['subpath', 'cult-ui-vue/halo-button', 'cult-ui-vue/styles/halo-button.css'],
  ['root', 'cult-ui-vue', 'cult-ui-vue/styles/halo-button.css'],
  ['allStyles', 'cult-ui-vue/halo-button', 'cult-ui-vue/style.css'],
]) {
  writeFileSync(
    root + '/main.js',
    "import { HaloButton } from '" + path + "'\nimport '" + style + "'\nwindow.Demo = HaloButton",
  )
  const result = await build({
    root,
    configFile: false,
    logLevel: 'error',
    build: {
      target: 'es2022',
      minify: true,
      write: false,
      rolldownOptions: { input: root + '/main.js', external: ['vue'] },
    },
  })
  const files = result.output
  const js = files
    .filter((f) => f.type === 'chunk')
    .map((f) => f.code)
    .join('')
  const css = files
    .filter((f) => f.fileName.endsWith('.css'))
    .map((f) => f.source)
    .join('')
  const fonts = files.filter((f) => f.fileName.endsWith('.woff2'))
  assert(
    js.includes('cu-halo-button') && css.includes('.cu-halo-button'),
    'Missing component in ' + name,
  )
  assert(
    !js.includes('data:video/') && !js.includes('data:image/jpeg') && !js.includes('ShaderMount'),
    'Unexpected transitive JS in ' + name,
  )
  const stat = (stats[name] = {
    bytes: Buffer.byteLength(js),
    gzip: gzipSync(js).length,
    css: Buffer.byteLength(css),
    cssGzip: gzipSync(css).length,
    fonts: fonts.length,
  })
  console.log(name, stat)
  if (name !== 'allStyles') {
    assert.equal(fonts.length, 0)
    assert(!css.includes('data:font/') && !css.includes('.cu-hero-canvas'))
    assert(stat.cssGzip < 10000, 'Excessive single-button CSS')
  } else assert.equal(fonts.length, 5)
  assert(stat.gzip < 12000, 'Excessive button JS, Vue externalized')
}
assert(stats.subpath.cssGzip < stats.allStyles.cssGzip)
const { integrity } = JSON.parse(readFileSync('artifacts/pack-report.json', 'utf8'))
writeFileSync('artifacts/bundle-size.json', JSON.stringify({ integrity, stats }, null, 2))
