/** Reconstruct the source registry in isolation, without the package's Vite or TS aliases. */
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync } from 'node:fs'
import { resolve, dirname, posix } from 'node:path'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { parse } from '@vue/compiler-sfc'
import ts from 'typescript'
import { build } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'
import { contracts } from './type-contracts.mjs'
import { checkNotice } from './notices.mjs'
import { blockFiles } from '../../registry/integrations.ts'

const read = (p) => JSON.parse(readFileSync(p, 'utf8'))
const registry = read('site/r/registry.json')
const pkg = read('package.json')
const library = read('catalog/library.json')
const gathered = new Map()
const references = new Map()
const root = mkdtempSync('artifacts/registry-consumer-')
const prefix = '~/src/cult-ui/'
const save = (path, text) => {
  const dest = resolve(root, path)
  mkdirSync(dirname(dest), { recursive: true })
  writeFileSync(dest, text)
}
function deps(name, source) {
  if (references.has(name)) return references.get(name)
  const refs = new Set()
  if (name.endsWith('.vue')) {
    const { descriptor, errors } = parse(source, { filename: name })
    assert.deepEqual(errors, [])
    source = [descriptor.script?.content, descriptor.scriptSetup?.content].filter(Boolean).join('\n')
  }
  // Check relative imports against THIS item's files, including CSS setup imports.
  if (/\.(tsx?|vue)$/.test(name)) {
    for (const dep of ts.preProcessFile(source, true, true).importedFiles) refs.add(dep.fileName)
  }
  references.set(name, refs)
  return refs
}
for (const entry of registry.items) {
  const item = read('site/r/' + entry.name + '.json')
  assert.equal(item.name, entry.name)
  const block = item.name.endsWith('-shadcn')
  assert.equal(item.type, block ? 'registry:block' : 'registry:item')
  const ui = new Set()
  const blockPaths = block ? blockFiles(item.name.slice(0, -7)).map((f) => prefix + 'shadcn/' + f) : []
  assert.equal(item.files.length, entry.files.length)
  const paths = new Set(item.files.map((f) => f.target))
  for (const name of ['LICENSE.txt', 'NOTICE.txt'])
    assert(paths.has(prefix + name), item.name + ' missing ' + name)
  assert.deepEqual(
    [...paths].filter((f) => f.startsWith(prefix + 'shadcn/')),
    blockPaths,
  )
  const external = new Set()
  for (const file of item.files) {
    const { target, content } = file
    if (target.endsWith('.txt')) checkNotice(target.slice(prefix.length), content)
    assert(
      target.startsWith(prefix) &&
        !target.includes('\\') &&
        !target.includes('..') &&
        content.length > 0,
    )
    if (gathered.has(target)) assert.equal(content, gathered.get(target), 'File conflict at ' + target)
    else {
      gathered.set(target, content)
      // The shadcn-vue consumer compiles these after real alias transformation.
      if (!blockPaths.includes(target)) save(target.slice(2), content)
    }
    for (const ref of deps(target, content)) {
      if (ref === 'vue') continue
      if (blockPaths.includes(target) && ref.startsWith('@/registry/default/ui/')) {
        ui.add(ref.split('/').at(-1))
      } else if (ref.startsWith('.')) {
        const name = posix.join(posix.dirname(target), ref)
        assert(
          ['', '.ts', '.tsx', '.vue', '/index.ts'].some((s) => paths.has(name + s)),
          entry.name + ' missing ' + ref + ' in ' + target,
        )
      } else {
        const dep = ref
          .split('/')
          .slice(0, ref.startsWith('@') ? 2 : 1)
          .join('/')
        assert(pkg.dependencies[dep], entry.name + ': unexpected import of ' + ref + ' in ' + target)
        const range = ['reka-ui', '@vueuse/core', '@lucide/vue'].includes(dep) ? '^' : ''
        external.add(dep + '@' + range + pkg.dependencies[dep])
      }
    }
  }
  assert.deepEqual([...external].sort(), [...item.dependencies].sort(), entry.name + ' dependencies')
  assert.deepEqual([...ui].sort(), item.registryDependencies ?? [], item.name + ' UI dependencies')
}
const demos = registry.items.filter((i) => i.name.endsWith('-demo'))
assert.equal(demos.length, library.length)
console.log(registry.items.length, 'JSON items validated.', gathered.size, 'distinct files.')
save(
  'tsconfig.json',
  JSON.stringify(
    {
      compilerOptions: {
        target: 'ES2022',
        module: 'ESNext',
        moduleResolution: 'Bundler',
        lib: ['ES2023', 'DOM', 'DOM.Iterable'],
        jsx: 'preserve',
        jsxImportSource: 'vue',
        strict: true,
        noUncheckedIndexedAccess: true,
        noEmit: true,
        skipLibCheck: true,
        verbatimModuleSyntax: true,
        isolatedModules: true,
        types: ['vite/client'],
      },
      vueCompilerOptions: { strictTemplates: true, dataAttributes: ['data-*', 'aria-*'] },
      include: ['src/**/*'],
    },
    null,
    2,
  ),
)
save('src/contracts.ts', contracts('./cult-ui/items/'))
save(
  'src/main.ts',
  `import {createApp} from 'vue'
const demos=import.meta.glob<{default:import('vue').Component}>('./cult-ui/examples/*.vue')
const key=location.hash.slice(1)||'halo-button'
const load=demos['./cult-ui/examples/'+key+'.vue']
if (!load) throw new Error('Unknown demo '+key)
load().then(m=>createApp(m.default).mount('#app'))`,
)
save(
  'index.html',
  '<!doctype html><html lang="en"><meta charset="utf-8"><title>Consumer</title><body><main id="app"></main><script type="module" src="./src/main.ts"></script></body></html>',
)
console.log('Consumer', root)
execFileSync(process.execPath, ['node_modules/vue-tsc/bin/vue-tsc.js', '-p', root + '/tsconfig.json'], {
  stdio: 'inherit',
})
const result = await build({
  root,
  configFile: false,
  plugins: [vue(), jsx()],
  logLevel: 'error',
  build: { target: 'es2022' },
})
const chunks = result.output.filter((x) => x.type === 'chunk')
assert(chunks.length >= library.length)
console.log('Standalone registry build passed.', chunks.length, 'chunks.')
writeFileSync(
  'artifacts/registry-consumer.json',
  JSON.stringify(
    { root, modules: registry.items.length, files: gathered.size, chunks: chunks.length },
    null,
    2,
  ),
)
