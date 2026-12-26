/** Make the scope reviewable directly from a source checkout. */
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const read = (name) => JSON.parse(readFileSync('catalog/' + name + '.json', 'utf8'))
const entries = read('library')
const { repository, revision, ui, extras, aliases } = read('upstream')
const base = 'https://github.com/' + repository + '/blob/' + revision + '/apps/www/'
const sources = new Map([...ui, ...extras].map((item) => [item.name, item]))
const groups = Map.groupBy(entries, (item) => item.group)
const allAliases = {
  ...aliases,
  ...Object.fromEntries(extras.filter((x) => x.alias).map((x) => [x.name, x.alias])),
}
const lines = [
  '# Component map',
  '',
  'Generated from the [upstream registry](' +
    base +
    'registry.json) at `' +
    revision +
    '`. Each row links the Vue implementation to its local demo and original source. Additional files are marked with †.',
  '',
  ui.length +
    ' registry components, ' +
    entries.filter((i) => i.extra).length +
    ' extra files, ' +
    Object.keys(allAliases).length +
    ' compatibility paths.',
  '',
]
assert.equal(new Set(entries.map((item) => item.id)).size, entries.length)
for (const [group, items] of groups) {
  lines.push(
    '## ' + group + ' (' + items.length + ')',
    '',
    '| Component | Vue export | Example | Upstream |',
    '| --- | --- | --- | --- |',
  )
  for (const item of items) {
    const source = sources.get(item.id)
    assert(source, 'Missing origin for ' + item.id)
    const demo = 'examples/' + item.id + '.vue'
    const component = 'src/components/' + item.source
    assert(readFileSync(demo).length && readFileSync(component).length)
    lines.push(
      '| [' +
        item.id +
        '](../' +
        component +
        ')' +
        (item.extra ? ' †' : '') +
        ' | `' +
        item.component +
        '` | [Vue demo](../' +
        demo +
        ') | [React source](' +
        base +
        encodeURI(source.path) +
        ') |',
    )
  }
  lines.push('')
}
lines.push('## Compatibility paths', '', '| Alias | Canonical entry |', '| --- | --- |')
for (const [alias, id] of Object.entries(allAliases)) {
  assert(entries.some((e) => e.id === id))
  lines.push(
    '| [' + alias + '](../src/items/' + alias + '.ts) | [' + id + '](../src/items/' + id + '.ts) |',
  )
}
writeFileSync('catalog/PORTS.md', lines.join('\n') + '\n')
console.log(entries.length, 'component rows and', Object.keys(allAliases).length, 'aliases')
