import type { Entry } from './catalog'
import { integrations } from '../registry/integrations.ts'

// Keep copyable commands and imports identical in the gallery and Markdown.
export const packageCommand = (archive: string) => 'npm install ./' + archive
export const jsxInstall = 'npm install -D @vitejs/plugin-vue-jsx'
export const jsxNote = (en: boolean) =>
  en
    ? 'For source installs in Vite, add jsx() to the plugins in vite.config.ts. Keep your existing settings.'
    : '在 Vite 中安装这份源码时，请把 jsx() 加入 vite.config.ts 的 plugins，保留已有配置。'
export const jsxConfig = `import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'

export default defineConfig({ plugins: [vue(), jsx()] })`

export const cliVersion = '2.9.0'
export const noticeKit = 'cult-ui-vue-notices.zip'
export const noticeCheck = 'node scripts/restore-notices.mjs "/path/to/your/project"'
export const noticeHelp = (en: boolean) =>
  en
    ? 'If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.'
    : '如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。'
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
