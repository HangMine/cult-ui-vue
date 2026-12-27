/** Exercise the code users actually copy, outside the gallery's path aliases.
 * Share node_modules to keep CI practical, but audit imports against each
 * individual installation before compiling the examples together. */
import { strict as assert } from 'node:assert'
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { parse } from '@vue/compiler-sfc'
import ts from 'typescript'
import { mediaFiles, prepareDemo } from '../../docs/demo.ts'
import { playground } from '../../docs/playground.ts'
import { starter } from '../../docs/starters.ts'
import { entryFile } from '../../docs/usage.ts'
import { install } from './install.mjs'
import { consumerOptions } from './registry-server.mjs'

const json = (p) => JSON.parse(readFileSync(p, 'utf8'))
// Chromium disables its HTTP cache with request interception. Limit requests to
// this test's local origin instead, so shared chunks can be cached across pages.
export const localPolicy = [
  "default-src 'self'",
  "img-src 'self' data: blob:",
  "media-src 'self' data: blob:",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "worker-src 'self' blob:",
].join('; ')

export function prepareExamples(nuxt) {
  const library = json('catalog/library.json')
  const pack = json('artifacts/pack-report.json')
  const root = resolve(mkdtempSync(nuxt ? 'artifacts/quick-nuxt-' : 'artifacts/quick-'))
  const save = (path, source) => {
    const dest = resolve(root, path)
    mkdirSync(dirname(dest), { recursive: true })
    writeFileSync(dest, source)
  }
  const shared = new Map()
  function merge(files, prefix = '') {
    for (const [path, content] of Object.entries(files)) {
      const name = prefix + path
      if (shared.has(name)) assert.equal(shared.get(name), content, 'File conflict in ' + name)
      else {
        shared.set(name, content)
        save(name, content)
      }
    }
  }
  const cases = []
  const dependencies = {}
  const devDependencies = {}
  let config
  for (const item of library) {
    const { id } = item
    const base = json('site/r/' + id + '.json')
    const manifest = json('site/r/' + id + '-demo.json')
    const demo = prepareDemo(item, manifest)
    const project = playground(demo, 'en')
    const { files } = project
    const pkg = JSON.parse(files['package.json'])
    assert.equal(project.template, 'node')
    assert.equal(pkg.scripts.dev, 'vite')
    assert.equal(files['src/App.vue'], demo.code('source', 'vite'))
    assert.equal(files['vite.config.ts'].includes('plugin-vue-jsx'), demo.tsx)
    assert.deepEqual(
      Object.keys(pkg.dependencies).sort(),
      ['vue', ...manifest.dependencies.map((spec) => spec.slice(0, spec.lastIndexOf('@')))].sort(),
      id,
    )
    for (const file of manifest.files) {
      const path = file.target.slice(2)
      if (path !== entryFile(id, 'demo'))
        assert.equal(files[path], file.content, id + ' missing ' + path)
    }
    Object.assign(dependencies, pkg.dependencies)
    Object.assign(devDependencies, pkg.devDependencies)
    if (!config || demo.tsx) config = files
    const media = demo.media ? mediaFiles(demo) : {}
    merge(media, 'package/')
    merge(Object.fromEntries(manifest.files.map((f) => [f.target.slice(2), f.content])))
    const quick =
      (mode, withDemo = false) =>
      (framework) =>
        starter(item, demo, mode, framework, withDemo, true)
    function check(name, generate, mode, full) {
      const source = generate('vite')
      const nuxtCode = generate('nuxt')
      const file = (mode === 'source' ? 'src/' : 'package/src/') + id + '-' + name + '.vue'
      assert.equal(nuxtCode, source.replaceAll("'./cult-ui/", "'~~/src/cult-ui/"), file)
      const { descriptor, errors } = parse(source, { filename: file })
      assert.deepEqual(errors, [], file)
      const expected =
        mode === 'source'
          ? (full ? manifest : base).files.map((f) => f.target.slice(2))
          : Object.keys(media)
      const script = descriptor.scriptSetup?.content ?? descriptor.script?.content
      assert(script && descriptor.template?.content, file)
      for (const { fileName: spec } of ts.preProcessFile(script, true, true).importedFiles) {
        if (spec === 'vue') continue
        if (spec.startsWith('./')) {
          const target = 'src/' + spec.slice(2)
          assert(
            expected.includes(target) || expected.includes(target + '.ts'),
            file + ' needs ' + spec,
          )
        } else if (spec.startsWith('cult-ui-vue/')) {
          assert.equal(mode, 'package', file)
        } else {
          assert(
            full && demo.examplePackages.some((dep) => dep.startsWith(spec + '@')),
            file + ' needs ' + spec,
          )
        }
      }
      save(file, nuxt ? nuxtCode : source)
      cases.push(file)
    }
    check('quick', quick('source'), 'source', false)
    check('wrapper', quick('source', true), 'source', true)
    check('full', (framework) => demo.code('source', framework), 'source', true)
    check('quick', quick('package'), 'package', false)
    check('full', (framework) => demo.code('package', framework), 'package', true)
  }

  const archive = pack.shasum + '.tgz'
  copyFileSync('site/' + pack.filename, resolve(root, archive))
  save(
    'package.json',
    JSON.stringify({
      private: true,
      type: 'module',
      dependencies: {
        ...dependencies,
        'cult-ui-vue': 'file:' + archive,
      },
      devDependencies: nuxt ? { nuxt, typescript: devDependencies.typescript } : devDependencies,
    }),
  )

  const opts = consumerOptions(root)
  install(opts)
  return { root, save, opts, cases, config, pack, devDependencies, library }
}
