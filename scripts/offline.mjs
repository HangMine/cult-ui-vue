/** Self-contained gallery that can be opened from file:// without a server. */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { deflateSync } from 'node:zlib'
import { build } from 'vite'
import assert from 'node:assert/strict'
import { documentPath } from '../docs/seo.ts'
import { noticeKit } from '../docs/usage.ts'

const read = (p) => JSON.parse(readFileSync(p, 'utf8'))
const registry = read('site/r/registry.json')
const pack = read('artifacts/pack-report.json')
const archive = readFileSync('site/' + pack.filename)
const items = {},
  contents = {}
for (const summary of registry.items) {
  const item = read('site/r/' + summary.name + '.json')
  for (const file of item.files) {
    if (contents[file.target] !== undefined)
      assert.equal(contents[file.target], file.content, 'Conflicting content at ' + file.target)
    contents[file.target] = file.content
  }
  items[summary.name] = summary
}
const sources = deflateSync(Buffer.from(JSON.stringify({ items, contents })), { level: 9 })
// Include the exact same Markdown as the HTTP build. file:// cannot fetch siblings.
const docs = {}
for (const entry of [null, ...read('catalog/library.json')]) {
  for (const en of [true, false]) {
    const path = documentPath(entry?.id, en)
    docs[path] = readFileSync('site/' + path, 'utf8')
  }
}
if (read('package.json').homepage) {
  for (const path of ['mcp.md', 'zh/mcp.md']) docs[path] = readFileSync('site/' + path, 'utf8')
}
const documents = deflateSync(Buffer.from(JSON.stringify(docs)), { level: 9 })

const buildResult = await build({
  mode: 'offline',
  publicDir: false,
  logLevel: 'error',
  build: {
    write: false,
    cssCodeSplit: false,
    assetsInlineLimit: 4000000,
    modulePreload: false,
    rolldownOptions: { output: { codeSplitting: false } },
  },
})
const files = buildResult.output
const chunks = files.filter((f) => f.type === 'chunk')
assert.equal(chunks.length, 1, 'Unexpected split JS')
const script = chunks[0].code.replace(/<\/script/gi, '<\\/script')
const css = files.find((f) => f.fileName.endsWith('.css')).source
let html = files.find((f) => f.fileName === 'index.html').source
html = html
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
  .replace(
    /<script type="module"[^>]*><\/script>/,
    () => '<script type="module">' + script + '</script>',
  )
  .replace(/href="\.\/assets\/[^"]+\.svg"/, () => {
    const svg = files.find((f) => f.fileName.endsWith('.svg'))
    return 'href="data:image/svg+xml;base64,' + Buffer.from(svg.source).toString('base64') + '"'
  })
function embedded(id, buffer) {
  return (
    '<script type="application/octet-stream" id="cult-' +
    id +
    '">' +
    buffer.toString('base64') +
    '</script>'
  )
}
const end = html.lastIndexOf('</body>')
assert(end > 0)
html =
  html.slice(0, end) +
  embedded('archive', archive) +
  embedded('notices', readFileSync('site/' + noticeKit)) +
  embedded('registry', sources) +
  embedded('documents', documents) +
  embedded('credits', readFileSync('site/credits.txt')) +
  html.slice(end)
assert(html.includes('<style>') && html.includes('<script type="module">'))
assert(!/(src|href)="\.\/assets\//.test(html), 'Unbundled asset')
mkdirSync('artifacts', { recursive: true })
writeFileSync('artifacts/cult-ui-vue.html', html)
console.log(
  'Offline HTML',
  Buffer.byteLength(html),
  'bytes ·',
  Object.keys(items).length,
  'registry downloads ·',
  archive.length,
  'package bytes',
)
