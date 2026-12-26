/** Resolve the Vue/TS import graph and the style sheets used by each entry. */
import { readFileSync, statSync, readdirSync } from 'node:fs'
import { posix as path } from 'node:path'
import assert from 'node:assert/strict'
import ts from 'typescript'
import { parse } from '@vue/compiler-sfc'
const read = (p) => readFileSync(p, 'utf8').replaceAll('\r', '')
const json = (p) => JSON.parse(read(p))
const pkg = json('package.json')
const media = {
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.mp4': 'video/mp4',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
}
const dataUrl = (p) =>
  'data:' + media[path.extname(p)] + ';base64,' + readFileSync('src/' + p).toString('base64')
const css = new Map()
const fontTokens = ['CU Pixel', 'cu-pixel']
for (const file of readdirSync('src/styles')
  .filter((f) => f.endsWith('.css'))
  .sort()) {
  let source = read('src/styles/' + file)
  source = source.replace(
    /url\(['"]?\.\.\/fonts\/([^'")]+)['"]?\)/g,
    (_, file) => "url('" + dataUrl('fonts/' + file) + "')",
  )
  css.set(file, {
    content: source,
    classes: new Set([...source.matchAll(/\.(cu-[a-zA-Z0-9_-]+)/g)].map((m) => m[1])),
  })
}
const cache = new Map()
function bundled(item) {
  if (cache.has(item)) return cache.get(item)
  if (media[path.extname(item)]) {
    const value = {
      target: item.replace(/\.([a-z0-9]+)$/, '-$1.ts'),
      content: 'const url:string=' + JSON.stringify(dataUrl(item)) + '\nexport default url\n',
      children: [],
      deps: [],
    }
    cache.set(item, value)
    return value
  }
  let content = read('src/' + item)
  const children = new Set(),
    deps = new Set()
  let scripts = content
  if (item.endsWith('.vue')) {
    const { descriptor, errors } = parse(content, { filename: item })
    assert.equal(errors.length, 0, item + ': ' + errors.join(', '))
    scripts = [descriptor.script?.content, descriptor.scriptSetup?.content].filter(Boolean).join('\n')
  }
  const tree = ts.createSourceFile(
    item,
    scripts,
    ts.ScriptTarget.Latest,
    true,
    item.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  )
  const imports = new Set()
  function visit(node) {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier)
      imports.add(node.moduleSpecifier.text)
    if (ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument))
      imports.add(node.argument.literal.text)
    if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      ts.isStringLiteral(node.arguments[0])
    )
      imports.add(node.arguments[0].text)
    ts.forEachChild(node, visit)
  }
  visit(tree)
  for (const name of imports) {
    if (!name.startsWith('.')) {
      const dep = name
        .split('/')
        .slice(0, name.startsWith('@') ? 2 : 1)
        .join('/')
      if (dep === 'vue') continue
      assert(pkg.dependencies[dep], 'Undeclared ' + dep + ' in ' + item)
      deps.add(dep)
      continue
    }
    const base = path.join(path.dirname(item), name)
    assert(!base.startsWith('..') && !path.isAbsolute(base), 'Import outside src: ' + name)
    const target = [base, base + '.ts', base + '.tsx', base + '.vue', base + '/index.ts'].find((p) =>
      statSync('src/' + p, { throwIfNoEntry: false })?.isFile(),
    )
    assert(target, 'No source file for ' + item + ' ' + name)
    children.add(target)
    if (media[path.extname(target)])
      content = content.replaceAll(name, name.replace(/\.([a-z0-9]+)$/, '-$1'))
  }
  const result = { target: item, content, children: [...children], deps: [...deps] }
  cache.set(item, result)
  return result
}
const extraStyles = {
  'hero-dithering': ['pixel.css'],
  'dither-image': ['dither-matrix.css', 'dither.css'],
  'pixel-heading-character': ['pixel.css'],
  'pixel-heading-word': ['pixel.css'],
  'pixel-paragraph-words': ['pixel.css'],
  'pixel-paragraph-words-inverse': ['pixel.css'],
  'svg-shapes': ['geometry.css'],
  'svg-shapes-animated': ['geometry.css'],
  'svg-bands': ['geometry.css'],
  'halo-dropzone': ['upload.css', 'surface-cards.css'],
  'authentication-01': ['login.css', 'surface-cards.css'],
}
function styleFiles(files, example = '') {
  const text =
    example +
    '\n' +
    files
      .filter((f) => !media[path.extname(f)])
      .map((f) => bundled(f).content)
      .join('\n')
  const classNames = new Set(text.match(/\bcu-[a-zA-Z0-9_-]+/g))
  const extras = new Set(files.flatMap((f) => extraStyles[path.parse(f).name] ?? []))
  if (fontTokens.some((t) => text.includes(t))) extras.add('pixel.css')
  const found = new Set(['00-base.css', 'zz-motion.css', ...extras])
  // Include every stylesheet that defines one of the observed component classes.
  // Ignore common utilities that are already supplied by the base stylesheet.
  for (const [name, { classes }] of css) {
    if (found.has(name)) continue
    if ([...classes].some((c) => classNames.has(c) && !css.get('00-base.css').classes.has(c)))
      found.add(name)
  }
  return [...found].sort()
}
function closure(paths) {
  const files = new Set(),
    deps = new Set()
  function collect(item) {
    if (files.has(item)) return
    files.add(item)
    const source = bundled(item)
    source.deps.forEach((d) => deps.add(d))
    source.children.forEach(collect)
  }
  paths.forEach(collect)
  return { files: [...files].sort(), deps: [...deps].sort() }
}

export { closure, bundled, css, styleFiles }
