/** Package a Node-only launcher next to the offline HTML, without node_modules. */
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import assert from 'node:assert/strict'
const target = 'artifacts/phone'
mkdirSync(target, { recursive: true })
const modulePath = fileURLToPath(import.meta.resolve('uqr'))
copyFileSync(modulePath, join(target, 'uqr.mjs'))
copyFileSync(join(dirname(modulePath), '../LICENSE'), join(target, 'LICENSE-uqr.txt'))
const source = readFileSync('scripts/phone.mjs', 'utf8').replace(/from ['"]uqr['"]/, "from './uqr.mjs'")
assert(source.includes("from './uqr.mjs'"))
writeFileSync(join(target, 'preview.mjs'), source)
const cmd = [
  '@echo off',
  'chcp 65001 >nul',
  'node "%~dp0phone\\preview.mjs" %*',
  'if errorlevel 1 pause',
  '',
]
writeFileSync('artifacts/phone.cmd', cmd.join('\r\n'))
assert(existsSync('artifacts/cult-ui-vue.html'))
console.log('Optional phone launcher created. No network listener started.')
