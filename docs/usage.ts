import type { Entry } from './catalog'
import { integrations } from '../registry/integrations.ts'

// Keep copyable commands and imports identical in the gallery and Markdown.
export const packageCommand = (archive: string) => 'npm install ./' + archive
export const cliVersion = '2.9.0'
export const cli = 'shadcn-vue@' + cliVersion
export const namespace = '@cult-ui-vue'
const add = 'npx ' + cli + ' add '
export const sourceCommand = (filename: string) => add + './' + filename
export const registryTemplate = (root: string) => root + 'r/{name}.json'
export const registryConfig = (root: string) =>
  JSON.stringify({ registries: { [namespace]: registryTemplate(root) } }, null, 2)
export const remoteCommand = (name: string, root?: string) =>
  add + (root ? registryTemplate(root).replace('{name}', name) : namespace + '/' + name)

export type Flavor = 'component' | 'demo' | 'shadcn'
export const itemName = (id: string, flavor: Flavor) =>
  flavor === 'component' ? id : id + '-' + flavor

export function entryFile(id: string, flavor: Flavor) {
  if (flavor === 'shadcn') return 'src/cult-ui/shadcn/' + integrations[id] + '.vue'
  if (flavor === 'demo') return 'src/cult-ui/examples/' + id + '.vue'
  return 'src/cult-ui/items/' + id + '.ts'
}

export function sourceImport(item: Pick<Entry, 'component' | 'id'>, flavor: Flavor, nuxt = false) {
  const entry = entryFile(item.id, flavor)
    .replace(/^src\//, nuxt ? '~~/src/' : './')
    .replace(/\.ts$/, '')
  const binding =
    flavor === 'shadcn'
      ? integrations[item.id]
      : flavor === 'demo'
        ? item.component + 'Demo'
        : '{ ' + item.component + ' }'
  return 'import ' + binding + " from '" + entry + "'"
}

export function importSnippet({ component, id }: Pick<Entry, 'component' | 'id'>) {
  return `import { ${component} } from 'cult-ui-vue/${id}'
import 'cult-ui-vue/styles/${id}.css'`
}
