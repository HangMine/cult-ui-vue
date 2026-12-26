/** Pack the already built output. No hooks, publishing, or registry writes. */
import { execSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { posix } from 'node:path'
const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
mkdirSync('site', { recursive: true })
mkdirSync('artifacts', { recursive: true })
const raw = execSync('npm pack --ignore-scripts --pack-destination site --json', {
  encoding: 'utf8',
  windowsHide: true,
  env: {
    ...Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^npm_/i.test(key))),
    npm_config_audit: 'false',
    npm_config_fund: 'false',
  },
})
const [pack] = JSON.parse(raw)
const names = new Set(pack.files.map((f) => f.path))
assert.equal(pack.filename, pkg.name + '-' + pkg.version + '.tgz')
for (const file of [
  'dist/index.js',
  'dist/index.d.ts',
  'dist/style.css',
  'package.json',
  'LICENSE',
  'README.md',
  'README.zh-CN.md',
  'NOTICE.md',
  'licenses/geist-pixel.txt',
  'licenses/metal-fx.txt',
  'licenses/border-beam.txt',
  'PORTING.md',
  'CONTRIBUTING.md',
  'docs/images/gallery.png',
  'docs/images/gallery-zh.png',
]) {
  assert(names.has(file), 'Missing ' + file)
}
for (const f of names) {
  assert(
    !/^dist\/(?:demo\/|(?:items|styles)\/(?:demo-media|feature-images)\.)/.test(f),
    'Gallery-only module in the library package: ' + f,
  )
  assert(
    /^(?:dist\/|licenses\/|README(?:\.zh-CN)?\.md$|(?:PORTING|CONTRIBUTING)\.md$|docs\/images\/gallery(?:-zh)?\.png$|NOTICE\.md$|package\.json$|LICENSE$)/.test(
      f,
    ),
    'Unexpected published file ' + f,
  )
}
// A link that works in the repository can still be broken in a tarball.
for (const name of names) {
  if (!name.endsWith('.md')) continue
  const body = readFileSync(name, 'utf8')
  for (const [, link] of body.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    if (/^(?:https?:|#)/.test(link)) continue
    const target = posix.join(posix.dirname(name), link.split('#')[0])
    assert(names.has(target), name + ' links to a file missing from the package: ' + target)
  }
}
writeFileSync('artifacts/pack-report.json', JSON.stringify(pack, null, 2) + '\n')
console.log(pack.filename, pack.entryCount, 'files,', pack.size, 'bytes,', pack.integrity)
