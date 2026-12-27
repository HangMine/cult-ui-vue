import type { Entry } from './catalog'
import { entryFile } from './usage.ts'

export type InstallMode = 'source' | 'package'
export type InstallChoice = 'component' | 'demo' | 'package'
export type Framework = 'vite' | 'nuxt'
export type DemoItem = {
  name: string
  dependencies: string[]
  files: { target: string; content: string }[]
}

export const appFile = (framework: Framework) => (framework === 'nuxt' ? 'app/app.vue' : 'src/App.vue')
const localRoot = (framework: Framework) => (framework === 'nuxt' ? '~~/src/cult-ui/' : './cult-ui/')

/** Use the same standalone files as the CLI, including split imports, extra
 * stylesheets, media modules and license notices. Never collect the user's DOM. */
export function prepareDemo(item: Pick<Entry, 'id' | 'title'>, manifest: DemoItem) {
  const files: Record<string, string> = {}
  if (manifest.name !== item.id + '-demo' || !Array.isArray(manifest.dependencies))
    throw new Error('Unexpected demo: ' + item.id)
  for (const { target, content } of manifest.files) {
    if (
      !/^~\/src\/cult-ui\/(?:[\w-]+\/)*[\w.-]+$/.test(target) ||
      target.includes('..') ||
      typeof content !== 'string' ||
      Object.hasOwn(files, target.slice(2))
    )
      throw new Error('Unexpected registry file: ' + target)
    files[target.slice(2)] = content
  }
  const path = entryFile(item.id, 'demo')
  const example = files[path]
  if (!example || !files[entryFile(item.id, 'component')]) throw new Error('Missing demo entry')
  delete files[path]

  const imports = new Set<string>()
  const packages = new Set<string>()
  // The registry generator normalizes local imports to a single line. Match
  // only declarations, not strings such as the code sample in Code Block.
  const declaration = /^(import\s+(?:[^\n]*?\s+from\s+)?)(['"])([^'"\n]+)\2[ \t]*;?[ \t]*$/gm
  for (const [, , , spec] of example.matchAll(declaration)) {
    if (spec.startsWith('../')) imports.add(spec.slice(3))
    else if (spec !== 'vue')
      packages.add(
        spec
          .split('/')
          .slice(0, spec.startsWith('@') ? 2 : 1)
          .join('/'),
      )
  }
  const entries = [...imports].filter((name) => name.startsWith('items/'))
  const media = [...imports].some((name) => name.startsWith('demo/'))
  const extraStyles = [...imports].some((name) => name.startsWith('styles/'))
  const needsDemo = media || extraStyles || entries.some((name) => name !== 'items/' + item.id)

  function code(mode: InstallMode, framework: Framework) {
    const root = localRoot(framework)
    let result = example.replace(declaration, (line, prefix, _quote, spec: string) => {
      if (!spec.startsWith('../')) return line
      const relative = spec.slice(3)
      if (mode === 'package') {
        if (relative.startsWith('styles/')) return ''
        if (relative.startsWith('items/')) return prefix + "'cult-ui-vue/" + relative.slice(6) + "'"
      }
      return prefix + "'" + root + relative + "'"
    })
    if (mode === 'package') {
      const css = extraStyles
        ? ["import 'cult-ui-vue/style.css'"]
        : entries.map((name) => "import 'cult-ui-vue/styles/" + name.slice(6) + ".css'")
      result = result.replace(/^(<script\b[^>]*>)\s*/, '$1\n' + css.join('\n') + '\n')
    }
    return result
  }
  return {
    item,
    files,
    code,
    media,
    needsDemo,
    tsx: Object.keys(files).some((name) => name.endsWith('.tsx')),
    dependencies: manifest.dependencies,
    examplePackages: manifest.dependencies.filter((spec) =>
      packages.has(spec.slice(0, spec.lastIndexOf('@'))),
    ),
  }
}

export type PreparedDemo = ReturnType<typeof prepareDemo>

/** The component package excludes demo images. Keep them optional for the six
 * examples that use them and match the source installation's directory layout. */
export function mediaFiles(demo: PreparedDemo) {
  const files: Record<string, string> = {}
  for (const [path, source] of Object.entries(demo.files)) {
    if (/^src\/cult-ui\/(assets\/|demo\/|LICENSE\.txt|NOTICE\.txt)/.test(path))
      files[path] = source.replace(/from '\.\.\/components\/([\w-]+)\.vue'/g, "from 'cult-ui-vue/$1'")
  }
  return files
}
