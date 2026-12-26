/**
 * Scan declarations without evaluating the upstream project. The committed
 * snapshot lets CI compare names even when no React checkout is available.
 */
import ts from 'typescript'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
const read = (file) => readFileSync(file, 'utf8').replaceAll('\r', '')
const catalog = JSON.parse(read('catalog/upstream.json'))
const library = JSON.parse(read('catalog/library.json'))
function surface(file, source) {
  const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const types = new Set(),
    values = new Set(),
    localTypes = new Set()
  let main = null
  for (const s of tree.statements)
    if (ts.isInterfaceDeclaration(s) || ts.isTypeAliasDeclaration(s)) localTypes.add(s.name.text)
  function add(key, type) {
    if (key && key !== 'default') (type ? types : values).add(key)
  }
  for (const node of tree.statements) {
    if (ts.isExportAssignment(node)) {
      if (ts.isIdentifier(node.expression)) main = node.expression.text
    } else if (
      ts.isExportDeclaration(node) &&
      node.exportClause &&
      ts.isNamedExports(node.exportClause)
    ) {
      for (const el of node.exportClause.elements) {
        const original = el.propertyName?.text ?? el.name.text
        if (el.name.text === 'default') main = original
        else add(el.name.text, node.isTypeOnly || el.isTypeOnly || localTypes.has(original))
      }
    } else if (node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) {
      const key = node.name?.text
      if (node.modifiers.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword)) {
        main = key ?? null
      } else if (ts.isVariableStatement(node)) {
        for (const decl of node.declarationList.declarations) {
          if (ts.isIdentifier(decl.name)) add(decl.name.text, false)
          else for (const el of decl.name.elements) add(el.name?.text, false)
        }
      } else add(key, ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node))
    }
  }
  return { values: [...values].sort(), types: [...types].sort(), ...(main ? { main } : {}) }
}
const root = process.argv.find((v, i) => i > 1 && !v.startsWith('--'))
if (root) {
  const entries = {}
  for (const row of [...catalog.ui, ...catalog.extras.filter((e) => !e.alias)]) {
    const source = read(join(root, 'apps/www', row.path))
    assert.equal(
      createHash('sha256').update(source).digest('hex'),
      row.sha256,
      'Source drift for ' + row.path,
    )
    entries[row.name] = surface(row.path, source)
  }
  writeFileSync(
    'catalog/api-upstream.json',
    JSON.stringify({ revision: catalog.revision, entries }, null, 2) + '\n',
  )
}
const upstream = JSON.parse(read('catalog/api-upstream.json'))
assert.equal(upstream.revision, catalog.revision)
const issues = [],
  missingTypes = []
let count = 0,
  typeCount = 0
for (const row of library) {
  const file = 'src/items/' + row.id + '.ts'
  const vue = surface(file, read(file))
  const expected = upstream.entries[row.id]
  if (!expected) throw new Error('Missing audit source ' + row.id)
  const absent = expected.values.filter((value) => !vue.values.includes(value))
  if (expected.main && (!vue.values.includes(expected.main) || !vue.main))
    absent.push('default ' + expected.main)
  if (absent.length) issues.push([row.id, ...absent])
  const unsupported = expected.types.filter((t) => !vue.types.includes(t))
  if (unsupported.length) missingTypes.push([row.id, ...unsupported])
  count += expected.values.length
  typeCount += expected.types.length
}
console.log(
  library.length,
  'modules ·',
  count,
  'named values ·',
  typeCount,
  'upstream type declarations',
)
for (const entry of issues) console.log(entry.join(' '))
console.log('Modules with differences', issues.length, '· type changes', missingTypes.length)
if (process.argv.includes('--types')) for (const entry of missingTypes) console.log(entry.join(' '))
if (process.argv.includes('--strict')) {
  assert.equal(issues.length, 0, 'Unmapped value exports')
  assert.equal(missingTypes.length, 0, 'Unmapped type exports')
  assert.deepEqual(library.map((item) => item.id).sort(), Object.keys(upstream.entries).sort())
}
