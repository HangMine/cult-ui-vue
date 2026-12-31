import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, linkSync, mkdirSync, readFileSync, symlinkSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { unzipSync } from 'fflate'

// Compare to the originals, independent of the registry formatter and recovery kit.
const sources = {
  'LICENSE.txt': 'LICENSE',
  'NOTICE.txt': 'NOTICE.md',
  'licenses/geist-pixel.txt': 'src/fonts/LICENSE.txt',
  'licenses/border-beam.txt': 'licenses/border-beam.txt',
  'licenses/cobe.txt': 'licenses/cobe.txt',
  'licenses/dither-plugin.txt': 'licenses/dither-plugin.txt',
  'licenses/metal-fx.txt': 'licenses/metal-fx.txt',
  'licenses/paper-shaders.txt': 'licenses/paper-shaders.txt',
  'licenses/paper-shaders-notice.txt': 'licenses/paper-shaders-notice.txt',
}
const names = Object.keys(sources)
const text = (path) => readFileSync(path, 'utf8').replaceAll('\r\n', '\n')

export function checkNotice(name, content) {
  assert(Object.hasOwn(sources, name), 'Unknown notice: ' + name)
  const body = content.replaceAll('\r\n', '\n').trimEnd()
  const unwrapped = body.match(/^\/\*\n([\s\S]+)\n\*\/(?:\n;)?$/)?.[1] ?? body
  assert(unwrapped.length > 0, 'Empty notice: ' + name)
  assert.equal(unwrapped, text(sources[name]).trimEnd(), 'Changed notice: ' + name)
}

export function checkInstalledNotices(cwd, all = false) {
  const expected = all ? names : ['LICENSE.txt', 'NOTICE.txt']
  for (const name of expected) checkNotice(name, text(resolve(cwd, 'src/cult-ui', name)))
  console.log('Verified the installed text of', expected.length, 'notices')
  return expected.length
}

// Exercise the downloadable ZIP, not a script imported from the source checkout.
export function checkRecovery(cwd) {
  const kit = resolve(cwd, 'notices-kit')
  const zip = unzipSync(readFileSync('site/cult-ui-vue-notices.zip'))
  const script = 'scripts/restore-notices.mjs'
  assert.deepEqual(Object.keys(zip).sort(), ['README.txt', script, ...Object.values(sources)].sort())
  assert.match(Buffer.from(zip['README.txt']).toString('utf8'), /node scripts\/restore-notices\.mjs/)
  for (const [name, bytes] of Object.entries(zip)) {
    const file = resolve(kit, name)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, bytes)
  }
  const repair = (...args) =>
    execFileSync(process.execPath, [resolve(kit, script), cwd, ...args], {
      encoding: 'utf8',
      windowsHide: true,
    })
  const file = (name) => resolve(cwd, 'src/cult-ui', name)
  const custom = file('items/lightboard.ts')
  const edited = text(custom) + '\n// Local change\n'
  writeFileSync(custom, edited)
  const broken = names.map((name, i) => [file(name), ['', '\n', '\r\n'][i % 3]])
  for (const [path, value] of broken) writeFileSync(path, value)
  assert.throws(() => checkInstalledNotices(cwd), /Empty notice/)
  assert.throws(() => checkNotice('LICENSE.txt', '/*\npartial\n*/\n;'), /Changed notice/)
  assert.match(repair(), /9 empty notices/)
  for (const [path, value] of broken) assert.equal(readFileSync(path, 'utf8'), value)
  assert.match(repair('--apply'), /9 notices restored/)
  checkInstalledNotices(cwd, true)
  assert.match(repair('--apply'), /0 notices restored/)
  assert.equal(text(custom), edited)

  const other = resolve(cwd, 'other')
  const nested = resolve(other, 'src/cult-ui')
  mkdirSync(nested, { recursive: true })
  writeFileSync(resolve(nested, 'LICENSE.txt'), 'OK')
  writeFileSync(resolve(nested, 'mine.txt'), '\n')
  linkSync(resolve(nested, 'mine.txt'), resolve(nested, 'NOTICE.txt'))
  const outside = resolve(cwd, 'outside')
  mkdirSync(outside)
  symlinkSync(outside, resolve(nested, 'licenses'), 'junction')
  writeFileSync(resolve(outside, 'cobe.txt'), '\n')
  execFileSync(process.execPath, [resolve(kit, script), other, '--apply'], { windowsHide: true })
  assert.equal(text(resolve(nested, 'LICENSE.txt')), 'OK')
  assert.equal(text(resolve(nested, 'mine.txt')), '\n')
  assert.equal(text(resolve(outside, 'cobe.txt')), '\n')
  assert(!existsSync(resolve(outside, 'metal-fx.txt')))
}
