/**
 * Package a source distribution per component. Shared dependencies keep stable
 * paths, so adding a second component reuses its ancestors instead of cloning them.
 * All binary imports are represented as TypeScript data URLs for the JSON transport.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { zipSync } from 'fflate'
import { noticeSources, noticeText } from './restore-notices.mjs'
import ts from 'typescript'
import { parse } from '@vue/compiler-sfc'
import { writeAgentDocs } from './agent-docs.mjs'
import { blockFiles, integrations } from '../registry/integrations.ts'
import { entryFile, itemName, noticeCheck, noticeHelp, noticeKit } from '../docs/usage.ts'
const read = (p) => readFileSync(p, 'utf8').replaceAll('\r', '')
const json = (p) => JSON.parse(read(p))
const pkg = json('package.json')
const upstream = json('catalog/upstream.json')
const entries = json('catalog/library.json')
const aliases = { ...upstream.aliases, 'expandable-card': 'expandable' }
const output = 'site/r'
mkdirSync(output, { recursive: true })
const save = (name, v) =>
  writeFileSync(output + '/' + name + '.json', JSON.stringify(v, null, 2) + '\n')
import { closure, bundled, css, styleFiles } from './source-files.mjs'
const filesByTarget = new Map()
function asFile(target, content) {
  const path = 'registry/cult-ui/' + target
  const dest = '~/src/cult-ui/' + target
  assert(!target.includes('..') && !target.startsWith('/'))
  if (filesByTarget.has(dest))
    assert.equal(filesByTarget.get(dest), content, 'Conflicting content at ' + dest)
  filesByTarget.set(dest, content)
  return { path, type: 'registry:file', target: dest, content }
}
// Until a public site is configured, identify this project's local Vite preview.
const homepage = pkg.homepage || 'http://localhost:4173/'
const license = (name) => asFile(name, noticeText(name))
const manifest = [],
  examples = [],
  blocks = []
const baseLicenses = [license('LICENSE.txt')]
// Split imports from the full library into the subpaths actually used by a demo.
// Parse only JavaScript declarations. Displayed code samples must remain unchanged.
const owners = new Map(entries.flatMap((e) => [e.component, ...e.parts].map((n) => [n, e.id])))
function rewriteExample(entry, imports, dependencies) {
  const name = 'examples/' + entry.id + '.vue'
  let result = read(name)
  const { descriptor } = parse(result, { filename: name })
  const replacements = []
  for (const block of [descriptor.script, descriptor.scriptSetup].filter(Boolean)) {
    const tree = ts.createSourceFile(
      name + '.ts',
      block.content,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TS,
    )
    for (const node of tree.statements) {
      if (!ts.isImportDeclaration(node)) continue
      const spec = node.moduleSpecifier.text
      const offset = block.loc.start.offset
      if (/^\.\.\/src\/demo\/[a-z-]+$/.test(spec)) {
        const module = spec.slice('../src/'.length)
        imports.push(module + '.ts')
        replacements.push([
          offset + node.moduleSpecifier.getStart(tree),
          offset + node.moduleSpecifier.end,
          "'../" + module + "'",
        ])
        continue
      }
      if (!/^cult-ui-vue($|\/)/.test(spec)) {
        if (spec === 'vue') continue
        const dep = spec
          .split('/')
          .slice(0, spec.startsWith('@') ? 2 : 1)
          .join('/')
        assert(pkg.dependencies[dep], 'Undeclared demo dependency ' + dep + ' in ' + name)
        dependencies.add(dep)
        continue
      }
      const child = spec.split('/')[1]
      if (child) {
        imports.push('items/' + child + '.ts')
        replacements.push([
          offset + node.moduleSpecifier.getStart(tree),
          offset + node.moduleSpecifier.end,
          "'../items/" + child + "'",
        ])
        continue
      }
      const groups = new Map()
      const bindings = node.importClause?.namedBindings
      assert(bindings && ts.isNamedImports(bindings), 'Expected named imports in ' + name)
      for (const part of bindings.elements) {
        const value = part.propertyName?.text ?? part.name.text
        const target = owners.get(value) ?? entry.id
        if (!groups.has(target)) groups.set(target, [])
        groups.get(target).push(part.getText(tree))
      }
      const lines = []
      for (const [target, names] of groups) {
        imports.push('items/' + target + '.ts')
        lines.push(
          'import ' +
            (node.importClause.isTypeOnly ? 'type ' : '') +
            '{ ' +
            names.join(', ') +
            " } from '../items/" +
            target +
            "'",
        )
      }
      replacements.push([offset + node.getStart(tree), offset + node.end, lines.join('\n')])
    }
  }
  for (const [start, end, text] of replacements.sort((a, b) => b[0] - a[0]))
    result = result.slice(0, start) + text + result.slice(end)
  return result
}
function register(item, list) {
  assert.equal(new Set(item.files.map((f) => f.target)).size, item.files.length)
  save(item.name, item)
  list.push({ ...item, files: item.files.map(({ content, ...file }) => file) })
}

// Keep blocks self-contained so both absolute URLs and namespaced installs work.
// The CLI maps registry/default/ui imports to the consumer's aliases.ui path.
function withShadcn(base) {
  const id = base.name
  const requires = new Set()
  const files = blockFiles(id).map((file) => {
    const content = read('registry/shadcn/' + file)
    const { descriptor, errors } = parse(content, { filename: file })
    assert.deepEqual(errors, [])
    const imports = ts.preProcessFile(descriptor.scriptSetup.content, true, true).importedFiles
    for (const { fileName } of imports) {
      const ui = fileName.match(/^@\/registry\/default\/ui\/([a-z-]+)$/)
      if (ui) requires.add(ui[1])
    }
    return asFile('shadcn/' + file, content)
  })
  assert(requires.size > 0, 'Block needs host controls: ' + id)
  register(
    {
      ...base,
      name: itemName(id, 'shadcn'),
      title: base.title + ' · shadcn-vue',
      type: 'registry:block',
      description: 'Use ' + base.title + ' with your shadcn-vue controls and Tailwind CSS v4 theme.',
      registryDependencies: [...requires].sort(),
      files: [...files, ...base.files],
      docs:
        'Vue ' +
        pkg.peerDependencies.vue +
        '. Import ' +
        integrations[id] +
        ' from ' +
        entryFile(id, 'shadcn') +
        '. Keep existing UI files when prompted.',
    },
    blocks,
  )
}

function declaration(name, entry, demo = false) {
  const main = 'items/' + name + '.ts'
  const imports = [main]
  const demoDeps = new Set()
  let example = demo ? rewriteExample(entry, imports, demoDeps) : ''
  const { files, deps: moduleDeps } = closure(imports)
  const deps = [...new Set([...moduleDeps, ...demoDeps])].sort()
  const styleList = styleFiles(files, example)
  // A demo may use an additional utility class on its own wrapper. Keep those
  // sheets local to the demo so the component entry remains byte-identical.
  if (demo) {
    const included = new Set(imports.flatMap((file) => styleFiles(closure([file]).files)))
    const extra = styleList.filter((style) => !included.has(style))
    if (extra.length) {
      const { descriptor } = parse(example)
      const block = descriptor.scriptSetup ?? descriptor.script
      assert(block, 'No script for ' + name)
      const pos = block.loc.start.offset
      example =
        example.slice(0, pos) +
        '\n' +
        extra.map((s) => "import '../styles/" + s + "'").join('\n') +
        '\n' +
        example.slice(pos)
    }
  }
  const styles = styleList.map((style) => asFile('styles/' + style, css.get(style).content))
  const modules = files.map((file) => {
    const { content, target } = bundled(file)
    // Derive imports from this entry only, so the same source has identical bytes
    // in individual, demo, and legacy-alias manifests.
    if (!file.startsWith('items/')) return asFile(target, content)
    const own = styleFiles(closure([file]).files)
    return asFile(
      target,
      own.map((name) => "import '../styles/" + name + "'").join('\n') + '\n' + content,
    )
  })
  const licenses = [...baseLicenses]
  if (styleList.includes('pixel.css')) licenses.push(license('licenses/geist-pixel.txt'))
  if (styleList.includes('dither-matrix.css')) licenses.push(license('licenses/dither-plugin.txt'))
  if (files.includes('shared/metal/runtime.ts')) licenses.push(license('licenses/metal-fx.txt'))
  if (files.includes('shared/beam/styles.ts')) licenses.push(license('licenses/border-beam.txt'))
  if (files.includes('shared/land.ts')) licenses.push(license('licenses/cobe.txt'))
  if (deps.includes('@paper-design/shaders')) {
    for (const name of ['paper-shaders', 'paper-shaders-notice'])
      licenses.push(license('licenses/' + name + '.txt'))
  }
  licenses.push(license('NOTICE.txt'))
  const tsx = files.some((f) => f.endsWith('.tsx'))
  const slug = itemName(name, demo ? 'demo' : 'component')
  const result = {
    $schema: 'https://shadcn-vue.com/schema/registry-item.json',
    name: slug,
    title: entry.title + (demo ? ' example' : ''),
    type: 'registry:item',
    description: entry.description || entry.zh,
    // Pin special effects and media libraries. A host may already use a newer
    // compatible Reka, VueUse or Lucide release in its own shadcn-vue controls.
    dependencies: deps.map((d) => {
      const shared = ['reka-ui', '@vueuse/core', '@lucide/vue'].includes(d)
      return d + '@' + (shared ? '^' : '') + pkg.dependencies[d]
    }),
    files: [
      ...modules,
      ...styles,
      ...licenses,
      ...(demo ? [asFile('examples/' + entry.id + '.vue', example)] : []),
    ],
    docs:
      'Vue ' +
      pkg.peerDependencies.vue +
      '. Import { ' +
      entry.component +
      " } from './cult-ui/items/" +
      name +
      "'. Styles are included." +
      (tsx ? ' Source includes Vue JSX. Use @vitejs/plugin-vue-jsx or Nuxt JSX support.' : ''),
  }
  register(result, demo ? examples : manifest)
  if (!demo && Object.hasOwn(integrations, name)) withShadcn(result)
  return { id: name, files: files.length, styles: styleList, tsx, dependencies: deps }
}
const report = {}
for (const entry of entries) {
  report[entry.id] = declaration(entry.id, entry)
  declaration(entry.id, entry, true)
}
for (const [old, id] of Object.entries(aliases))
  declaration(
    old,
    entries.find((e) => e.id === id),
  )
save('registry', {
  $schema: 'https://shadcn-vue.com/schema/registry.json',
  name: pkg.name,
  homepage,
  items: [...manifest, ...blocks, ...examples],
})
assert.equal(blocks.length, Object.keys(integrations).length)
writeAgentDocs({ entries, examples, blocks, pkg })
// Preserve the source layout so the same offline repair command works in both downloads.
const kit = ['scripts/restore-notices.mjs', ...Object.values(noticeSources)]
const instructions = [
  'Cult UI Vue ' + pkg.version,
  '',
  noticeHelp(true),
  '',
  noticeHelp(false),
  '',
  noticeCheck,
  '',
]
writeFileSync(
  'site/' + noticeKit,
  zipSync(
    {
      'README.txt': Buffer.from(instructions.join('\n')),
      ...Object.fromEntries(kit.map((path) => [path, readFileSync(path)])),
    },
    {
      mtime: new Date(2020, 0, 1),
    },
  ),
)
mkdirSync('artifacts', { recursive: true })
writeFileSync('artifacts/registry-report.json', JSON.stringify(report, null, 2) + '\n')
console.log(
  manifest.length,
  'registry entries,',
  blocks.length,
  'shadcn-vue blocks and',
  examples.length,
  'examples ·',
  filesByTarget.size,
  'distinct files',
)
console.log(
  'Check base styles only:',
  Object.values(report)
    .filter((d) => d.styles.length === 2)
    .map((d) => d.id)
    .join(' '),
)
