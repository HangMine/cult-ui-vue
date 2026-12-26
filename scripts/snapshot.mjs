/**
 * Refresh the upstream inventory from a local checkout. Only JSON and the
 * syntax tree of the navigation file are read. No upstream scripts are run.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import ts from 'typescript'

const root = process.argv[2]
if (!root) throw new Error('Supply the local Cult UI checkout path')
const revision = execFileSync('git', ['-C', root, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
const www = join(root, 'apps/www')
const read = (path) => readFileSync(join(www, path), 'utf8').replace(/\r\n/g, '\n')
const tree = ts.createSourceFile('docs.ts', read('config/docs.ts'), ts.ScriptTarget.Latest)
function literal(n) {
  if (ts.isObjectLiteralExpression(n))
    return Object.fromEntries(n.properties.map((p) => [p.name.text, literal(p.initializer)]))
  if (ts.isArrayLiteralExpression(n)) return n.elements.map(literal)
  return n.text
}
const docs = literal(
  tree.statements.find(ts.isVariableStatement).declarationList.declarations[0].initializer,
)
const nav = []
function walk(items, parents) {
  for (const i of items) {
    if (i.href?.startsWith('/docs/components/'))
      nav.push({
        slug: i.href.split('/').at(-1),
        title: i.title,
        group: parents[0],
        subgroup: parents[1],
      })
    if (i.items) walk(i.items, [...parents, i.title])
  }
}
walk(docs.sidebarNav.find((d) => d.title === 'Components').items, [])
const reg = JSON.parse(read('registry.json')).items
const aliases = {}
const demos = {}
const ui = []
const docsSlugs = {
  'bg-animated-fractal-dot-grid': 'bg-animated-fractal-grid',
  'hero-color-panel': 'hero-color-panels',
}
const extraNav = {
  'base-select': ['Base Select', 'Form Controls'],
  'base-tooltip': ['Base Tooltip', 'Navigation & Overlays'],
  'bg-animated-gradient': ['Animated Gradient', 'Backgrounds & Effects'],
}
const hash = (content) => createHash('sha256').update(content).digest('hex')
for (const item of reg) {
  const { name, files, type } = item
  const target = files[0]?.path
  const alias = target
    ? null
    : item.registryDependencies[0]
        .split('/')
        .at(-1)
        .replace(/\.json$/, '')
  if (type === 'registry:component') {
    demos[name] = target ? { path: target, sha256: hash(read(target)) } : { alias }
  } else if (alias) aliases[name] = alias
  else {
    const page = nav.find((n) => n.slug === (docsSlugs[name] ?? name))
    const source = read(target)
    ui.push({
      name,
      ...(page ?? { title: extraNav[name][0], group: extraNav[name][1] }),
      description: item.description ?? '',
      path: target,
      sha256: hash(source),
    })
  }
}
ui.sort(
  (a, b) =>
    (nav.findIndex((i) => i.slug === a.slug) + 1 || 999) -
    (nav.findIndex((i) => i.slug === b.slug) + 1 || 999),
)
const extras = []
for (const dir of ['ui', 'block']) {
  for (const file of readdirSync(join(www, 'registry/default', dir))) {
    const path = 'registry/default/' + dir + '/' + file
    if (ui.some((i) => i.path === path)) continue
    const sha256 = hash(read(path))
    const alias = ui.find((i) => i.sha256 === sha256)?.name
    extras.push({ name: file.replace(/( copy)?\.tsx$/, ''), path, sha256, alias })
  }
}
mkdirSync('catalog', { recursive: true })
writeFileSync(
  'catalog/upstream.json',
  JSON.stringify(
    { repository: 'nolly-studio/cult-ui', revision, ui, aliases, demos, extras },
    null,
    2,
  ) + '\n',
)
console.log({
  revision,
  components: ui.length,
  aliases: Object.keys(aliases).length,
  examples: Object.keys(demos).length,
  extras: extras.map((e) => e.name),
})
