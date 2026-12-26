import { publicTypes } from './public-types.mjs'
import { closure } from './source-files.mjs'
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs'
import { strict as assert } from 'node:assert'
const read = (path) => JSON.parse(readFileSync(path, 'utf8'))
const upstream = read('catalog/upstream.json')
const extras = read('catalog/extras.json')
const descriptions = read('catalog/descriptions.json')
const info = Object.assign(
  {},
  ...readdirSync('catalog/groups')
    .filter((n) => n.endsWith('.json'))
    .sort()
    .map((f) => read('catalog/groups/' + f)),
)
const complete = process.argv.includes('--strict')
const all = [...upstream.ui, ...extras]
const items = []
const typeExports = new Map()
const api = new Set()
const localNames = {
  onboarding: 'OnboardingFeatureCarousel as FeatureCarousel',
  'authentication-01': 'description, containerClassName, iframeHeight',
  'hero-color-panel': 'AISDKIcon, NextjsIcon',
  'hero-heatmap': 'AISDKIcon, NextjsIcon',
  'hero-liquid-metal': 'AISDKIcon, NextjsIcon',
  'hero-static-radial-gradient': 'AISDKIcon, NextjsIcon',
  'gateway-endpoint-illustration': 'VercelLogo',
  'merging-bubbles': 'VercelLogo',
  'gateway-route-illustration': 'AnthropicIcon',
  popover: 'PopoverForm',
  'prompt-composer': 'AiBlobWarpAvatar',
  'halo-search': 'AiBlobWarpAvatar',
  'pixel-heading-word': 'PixelHeadingWord as PixelHeading',
}
const failures = []
const output = (file, text) => {
  if (!existsSync(file) || readFileSync(file, 'utf8') !== text) writeFileSync(file, text)
}
mkdirSync('src/items', { recursive: true })
for (const row of all) {
  const id = row.name
  const meta = info[id]
  if (!meta) {
    failures.push(id)
    continue
  }
  const [component, zh, source = id + '.vue', additional = ''] = meta
  const module = '../components/' + source.replace(/\.tsx?$/, '')
  const members = additional.split(' ').filter(Boolean)
  const names = [component, ...members]
  for (const name of names) {
    const n = name.split('~').at(-1)
    assert(!api.has(n), 'Duplicate public export ' + n)
    api.add(n)
  }
  const namesInModule = [...names]
  if (source.endsWith('.vue')) {
    namesInModule[0] = 'default as ' + component
    for (let i = 1; i < namesInModule.length; i++)
      if (namesInModule[i].startsWith(component + '~'))
        namesInModule[i] = namesInModule[i].replace(component + '~', 'default~')
  }
  const exports = namesInModule.map((n) => n.replace('~', ' as ')).join(', ')
  assert(existsSync('src/components/' + source), 'Missing ' + source)
  assert(existsSync('examples/' + id + '.vue'), 'Missing example for ' + id)
  // Keep unqualified names available in subpaths when several components share a name.
  if (id === 'svg-shapes-animated')
    localNames[id] = names
      .filter((n) => n.startsWith('Animated'))
      .map((n) => n.slice(8))
      .join(', ')
  const local = localNames[id] ? ', ' + localNames[id] : ''
  let entry = 'export { ' + exports + local + " } from '" + module + "'\n"
  const declared = publicTypes(id, component, module, exports + local)
  entry += declared.entry
  typeExports.set(id, declared.root)
  output('src/items/' + id + '.ts', entry)
  const copy = descriptions[id]
  assert(copy?.en?.trim() && copy?.zh?.trim(), 'Missing Vue gallery description for ' + id)
  items.push({
    id,
    component,
    source,
    title: row.title,
    zh,
    group: row.group,
    subgroup: row.subgroup,
    slug: row.slug,
    description: copy.en,
    descriptionZh: copy.zh,
    parts: members.map((n) => n.split('~').at(-1)),
    extra: !!row.extra,
  })
}
const root = ["import './style.css'"]
const typeNames = new Set()
for (const item of items) {
  const endpoint = "'./items/" + item.id + "'"
  root.push('export { ' + [item.component, ...item.parts].join(', ') + ' } from ' + endpoint)
  const names = typeExports.get(item.id)
  for (const alias of names) {
    const key = alias.split(' as ').at(-1)
    assert(!typeNames.has(key), 'Duplicate type ' + key)
    typeNames.add(key)
  }
  if (names.length) root.push('export type { ' + names.join(', ') + ' } from ' + endpoint)
}
for (const [id, canonical] of Object.entries({
  ...upstream.aliases,
  'expandable-card': 'expandable',
})) {
  const target = items.find((i) => i.id === canonical)
  if (!target) continue
  const alias = id
    .split('-')
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join('')
  const line = 'export { ' + target.component + ' as ' + alias + " } from './" + canonical + "'"
  const already = api.has(alias)
  const src = "export * from './" + canonical + "'\n" + (!already ? line + '\n' : '')
  output('src/items/' + id + '.ts', src)
  if (!already) root.push(line.replace("from './", "from './items/"))
}
output('src/index.ts', root.join('\n') + '\n')
// A TypeScript entry can pull in JSX indirectly through shared code.
for (const item of items) {
  if (closure(['items/' + item.id + '.ts']).files.some((name) => name.endsWith('.tsx'))) item.jsx = true
}
output('catalog/library.json', JSON.stringify(items, null, 2) + '\n')
output(
  'src/style.css',
  readdirSync('src/styles')
    .filter((f) => f.endsWith('.css'))
    .sort()
    .map((f) => "@import './styles/" + f + "';")
    .join('\n') + '\n',
)
for (const id of Object.keys(info))
  assert(
    items.some((x) => x.id === id),
    'Unknown item ' + id,
  )
console.log(
  'Vue components',
  items.filter((i) => !i.extra).length,
  '/',
  upstream.ui.length,
  '· extras',
  items.filter((i) => i.extra).length,
  '· named exports',
  api.size,
)
if (complete) assert.equal(failures.length, 0, 'Missing ' + failures.join(', '))
