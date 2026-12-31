// Also shipped in the standalone notices ZIP. No network or dependencies.
import {
  closeSync,
  fstatSync,
  lstatSync,
  openSync,
  readFileSync,
  readSync,
  writeFileSync,
} from 'node:fs'
import { resolve } from 'node:path'

export const noticeSources = {
  'LICENSE.txt': 'LICENSE',
  'NOTICE.txt': 'NOTICE.md',
  'licenses/geist-pixel.txt': 'src/fonts/LICENSE.txt',
  ...Object.fromEntries(
    ['border-beam', 'cobe', 'dither-plugin', 'metal-fx', 'paper-shaders', 'paper-shaders-notice']
      .map((name) => 'licenses/' + name + '.txt')
      .map((path) => [path, path]),
  ),
}

export function noticeText(name) {
  const source = readFileSync(resolve(import.meta.dirname, '..', noticeSources[name]), 'utf8')
    .replaceAll('\r\n', '\n')
    .trimEnd()
  if (!source || source.includes('*/')) throw new Error('Invalid notice: ' + name)
  // shadcn-vue 2.9.0 runs resolveImports on text files, too. An empty
  // statement keeps the transform from dropping comment-only notices.
  return '/*\n' + source + '\n*/\n;\n'
}

function restore(project, apply) {
  const root = resolve(project, 'src/cult-ui')
  const stat = (path) => lstatSync(path, { throwIfNoEntry: false })
  // Never follow links in the install tree, create missing files, or touch code.
  for (const path of [resolve(project), resolve(project, 'src'), root]) {
    if (!stat(path)?.isDirectory()) throw new Error('Expected a regular directory: ' + path)
  }
  let count = 0
  for (const name of Object.keys(noticeSources)) {
    if (name.startsWith('licenses/') && !stat(resolve(root, 'licenses'))?.isDirectory()) continue
    const path = resolve(root, name)
    const info = stat(path)
    if (!info?.isFile() || info.nlink !== 1 || info.size > 2) continue
    const fd = openSync(path, apply ? 'r+' : 'r')
    try {
      const current = fstatSync(fd)
      if (
        current.dev !== info.dev ||
        current.ino !== info.ino ||
        current.nlink !== 1 ||
        current.size > 2
      )
        continue
      // The broken CLI output is a single newline. Leave any other content alone.
      const bytes = Buffer.alloc(3)
      const length = readSync(fd, bytes, 0, bytes.length, 0)
      if (!['', '\n', '\r\n'].includes(bytes.toString('utf8', 0, length))) continue
      const replacement = noticeText(name)
      if (apply) writeFileSync(fd, replacement)
      console.log(apply ? 'Restored' : 'Would restore', path)
      count++
    } finally {
      closeSync(fd)
    }
  }
  console.log(count, apply ? 'notices restored.' : 'empty notices. Dry run only.')
}

if (import.meta.main) {
  const [project, flag, extra] = process.argv.slice(2)
  if (!project || project.startsWith('-') || (flag && flag !== '--apply') || extra !== undefined) {
    console.error('Usage: node scripts/restore-notices.mjs <project-root> [--apply]')
    process.exitCode = 1
  } else restore(project, flag === '--apply')
}
