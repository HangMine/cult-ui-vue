/** Collect notices from the built chunks, including transitive dependencies. */
import { build } from 'vite'
import { existsSync, readFileSync, writeFileSync, readdirSync, mkdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { writePages } from './pages.mjs'
import { gallerySettings } from './growth.ts'

const read = (path) => readFileSync(path, 'utf8').replaceAll('\r', '').trim()
const sections = new Map()
const origins = new Map()
const report = []
function add(label, body) {
  if (!sections.has(body)) sections.set(body, [])
  sections.get(body).push(label)
}
const { homepage } = JSON.parse(read('package.json'))
const { verification, analytics } = gallerySettings(homepage, process.env)
const result = await build({
  define: { 'import.meta.env.CULT_ANALYTICS': JSON.stringify(analytics) },
})
const pages = writePages({ homepage, verification, template: read('site/index.html') + '\n' })
console.log('Static gallery pages', pages.length)
for (const chunk of result.output) {
  if (chunk.type !== 'chunk') continue
  for (const id of chunk.moduleIds ?? Object.keys(chunk.modules)) {
    const clean = id.replaceAll('\\', '/').replaceAll('\0', '').split('?')[0]
    const start = clean.lastIndexOf('/node_modules/')
    if (start < 0) continue
    const parts = clean.slice(start + 14).split('/')
    const pkg = parts.slice(0, parts[0].startsWith('@') ? 2 : 1).join('/')
    const folder = clean.slice(0, start + 14) + pkg
    if (!existsSync(join(folder, 'package.json'))) continue
    origins.set(folder, pkg)
  }
}
for (const [folder, name] of origins) {
  const info = JSON.parse(read(join(folder, 'package.json')))
  const files = readdirSync(folder).filter(
    (n) => /^(?:licen[sc]e|copying|notice)(?:\.|-|$)/i.test(n) && statSync(join(folder, n)).isFile(),
  )
  const label = name + '@' + info.version
  if (report.some((r) => r.name === name && r.version === info.version)) continue
  report.push({ name, version: info.version, license: info.license, files })
  for (const file of files) add(label + ' / ' + file, read(join(folder, file)))
}
report.sort((a, b) => a.name.localeCompare(b.name))
for (const file of readdirSync('licenses').sort()) add('licenses/' + file, read('licenses/' + file))
const parts = [
  read('NOTICE.md'),
  read('LICENSE'),
  'Bundled dependencies',
  ...report.map((row) => row.name + '@' + row.version + ' (' + row.license + ')'),
]
for (const [text, sources] of sections)
  parts.push('\n' + sources.join(', '), '─'.repeat(60), text + '\n')
mkdirSync('artifacts', { recursive: true })
writeFileSync('artifacts/credits.json', JSON.stringify(report, null, 2) + '\n')
writeFileSync('site/credits.txt', parts.join('\n') + '\n')
const missing = report.filter((r) => !r.files.length)
console.log('Bundled packages', report.length, '· licenses and notices', sections.size)
if (missing.length)
  console.warn(
    'Missing license files',
    missing.map((i) => i.name),
  )
// Vue's ESM barrel can be removed by tree shaking, so check concrete runtime modules.
for (const name of ['@vue/runtime-dom', '@vue/runtime-core', 'reka-ui', '@paper-design/shaders']) {
  assert(
    report.some((r) => r.name === name),
    'Missing module provenance for ' + name,
  )
}
assert.equal(missing.length, 0, 'Missing bundled dependency license')
