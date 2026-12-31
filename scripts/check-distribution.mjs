/** Inspect a built local release. --public also checks the configured public identity. */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { checkPages } from './check-pages.mjs'
import { integrations } from '../registry/integrations.ts'
import { noticeKit } from '../docs/usage.ts'

const text = (path) => readFileSync(path, 'utf8')
const json = (path) => JSON.parse(text(path))
const pkg = json('package.json')
const manifest = json('site/r/registry.json')
const library = json('catalog/library.json')
const pack = json('artifacts/pack-report.json')
const peer = pkg.peerDependencies.vue
const homepage = pkg.homepage || 'http://localhost:4173/'
const report = {
  name: pkg.name,
  homepage,
  peer,
  components: 0,
  blocks: 0,
  examples: 0,
  mediaExamples: [],
  pages: checkPages(pkg.homepage),
  integrity: pack.integrity,
}
assert.equal(manifest.name, pkg.name)
assert.equal(manifest.homepage, homepage, 'Rebuild the gallery after changing homepage')
assert.notEqual(new URL(homepage).pathname.replace(/\/$/, ''), '/nolly-studio/cult-ui')
assert.equal(pack.name, pkg.name)
assert.equal(pack.version, pkg.version)
const tgz = readFileSync('site/' + pack.filename)
assert.equal('sha512-' + createHash('sha512').update(tgz).digest('base64'), pack.integrity)
const offline = text('artifacts/cult-ui-vue.html')
const galleryOnly =
  /posthog|pg_campaign|pg_entry|pg_schema|lightboard_rendered|google-site-verification/i
assert(!galleryOnly.test(offline), 'Online measurement code leaked into the offline gallery')
assert(offline.includes(tgz.toString('base64')), 'Offline package is stale')
assert(
  offline.includes(readFileSync('site/' + noticeKit).toString('base64')),
  'Offline notice kit is stale',
)
for (const path of ['README.md', 'README.zh-CN.md']) {
  assert(text(path).includes(peer), path + ' needs the peer range ' + peer)
  assert(text(path).includes(pack.filename), path + ' needs the current archive name')
}
const seen = new Set()
for (const item of manifest.items) {
  const name = item.name
  assert(!seen.has(name), 'Duplicate entry ' + name)
  seen.add(name)
  const entry = json('site/r/' + name + '.json')
  assert(!galleryOnly.test(JSON.stringify(entry)), 'Analytics leaked into ' + name)
  assert.equal(entry.name, name)
  assert(entry.docs.startsWith('Vue ' + peer + '.'), 'Incorrect Vue range for ' + name)
  const demo = name.endsWith('-demo')
  const itemInfo = library.find((row) => row.id === name.replace(/-demo$/, ''))
  if (itemInfo)
    assert.equal(
      entry.files.some((f) => f.target.endsWith('.tsx')),
      !!itemInfo.jsx,
      name,
    )
  if (name.endsWith('-shadcn')) {
    assert.equal(entry.type, 'registry:block')
    assert(entry.registryDependencies.includes('button'))
    report.blocks++
  } else if (demo) report.examples++
  else report.components++
  const hasMedia = entry.files.some((f) => /\/demo\//.test(f.target))
  if (hasMedia) {
    assert(demo, 'Gallery media in a component: ' + name)
    report.mediaExamples.push(name)
  }
  for (const file of entry.files) {
    assert(!file.content.includes('../src/demo/'), 'Unresolved demo import in ' + name)
    assert(!file.content.includes('data:video/') || demo, 'Demo video in ' + name)
  }
}
// Check the actual names against the pinned source, including extra aliases.
// Counting files alone would miss a stale item replacing a required one.
const upstream = json('catalog/upstream.json')
const expected = new Set(Object.keys(upstream.aliases))
for (const item of [...upstream.ui, ...upstream.extras]) {
  expected.add(item.name)
  if (!item.alias) expected.add(item.name + '-demo')
}
for (const id of Object.keys(integrations)) expected.add(id + '-shadcn')
assert.equal(report.blocks, Object.keys(integrations).length)
assert.deepEqual(seen, expected)
assert.equal(readdirSync('site/r').filter((n) => n.endsWith('.json')).length, seen.size + 1)
assert(report.mediaExamples.includes('feature-carousel-demo'))
assert(report.mediaExamples.includes('hover-video-player-demo'))
const libraryJs = pack.files
  .filter((f) => f.path.endsWith('.js'))
  .map((f) => text(f.path))
  .join('\n')
for (const asset of [
  'twilight.mp4',
  'twilight.jpg',
  ...readdirSync('src/assets/gallery').map((f) => 'gallery/' + f),
]) {
  assert(
    !libraryJs.includes(readFileSync('src/assets/' + asset).toString('base64')),
    asset + ' leaked into the compiled library',
  )
}
assert(!libraryJs.includes('data:video/'), 'Unexpected embedded demo movie')
assert(!galleryOnly.test(libraryJs), 'Online measurement code leaked into the library')
writeFileSync('artifacts/distribution-report.json', JSON.stringify(report, null, 2) + '\n')
console.log(
  'Validated',
  report.components,
  'components,',
  report.examples,
  'examples,',
  report.mediaExamples.length,
  'examples with local media and Vue',
  peer,
)
if (process.argv.includes('--public')) {
  const repo = typeof pkg.repository === 'string' ? pkg.repository : pkg.repository?.url
  const fields = {
    homepage: pkg.homepage,
    repository: repo?.replace(/^git\+/, ''),
    bugs: typeof pkg.bugs === 'string' ? pkg.bugs : pkg.bugs?.url,
  }
  const pending = Object.entries(fields)
    .filter(([, value]) => {
      if (!URL.canParse(value)) return true
      const url = new URL(value)
      return (
        url.protocol !== 'https:' ||
        ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) ||
        url.pathname.startsWith('/nolly-studio/cult-ui') ||
        url.username ||
        url.password
      )
    })
    .map(([field]) => field)
  if (pending.length) {
    console.error(
      'Public release metadata is incomplete. Set the Vue project URLs in package.json and rebuild:',
      pending.join(', '),
    )
    process.exitCode = 1
  } else
    console.log('Public URL configuration looks complete. Confirm ownership and access separately.')
}
