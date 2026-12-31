/** Human-readable docs for the same entries and dependency graph as the source registry. */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { prepareDemo } from '../docs/demo.ts'
import { demoSnippet, starter } from '../docs/starters.ts'
import { groupEntries, groups } from '../docs/groups.ts'
import { installChoice, lightboardQuestions, publicRoot, pagePath } from '../docs/seo.ts'
import {
  entryFile,
  importSnippet,
  itemName,
  jsxConfig,
  jsxInstall,
  jsxNote,
  noticeCheck,
  noticeHelp,
  noticeKit,
  packageCommand,
  registryConfig,
  remoteCommand,
  sourceCommand,
  sourceImport,
} from '../docs/usage.ts'
import { agentPrompt, clients, mcpConfig } from '../docs/mcp.ts'

const read = (path) => readFileSync(path, 'utf8').replaceAll('\r', '')
const literal = (s) => '`' + s + '`'
const link = (title, url) => '[' + title + '](' + url + ')'
function fence(lang, content) {
  // A demo can itself contain Markdown code blocks.
  const ticks = '`'.repeat(Math.max(3, ...(content.match(/`+/g) ?? []).map((m) => m.length + 1)))
  return ticks + lang + '\n' + content.trimEnd() + '\n' + ticks
}

function apiText(api, en) {
  const lines = []
  for (const [name, { props, events, slots, slotProps }] of Object.entries(api)) {
    if (!props.length && !events.length && !slots.length) continue
    lines.push('### ' + literal(name))
    for (const [key, type, required] of props)
      lines.push(
        '- ' +
          literal(key + (required ? '' : '?') + ': ' + type) +
          (required ? (en ? ' (required)' : '（必填）') : ''),
      )
    for (const [key, type] of events)
      lines.push('- ' + literal('@' + key + ' ' + type.replace(/ => any$/, ' => void')))
    for (const key of slots) {
      const keys = slotProps?.[key]
      lines.push('- ' + literal('#' + key + (keys?.length ? ' { ' + keys.join(', ') + ' }' : '')))
    }
    lines.push('')
  }
  return lines.join('\n').trim()
}

function mcpGuide(t, root, en, blocks) {
  const lines = [
    '# Cult UI Vue · shadcn-vue MCP',
    t(
      '在 Vue 3 + TypeScript 工程根目录操作。使用 shadcn-vue 的 MCP 服务，不需要额外的 Cult UI 服务或密钥。',
      'Work at the root of a Vue 3 + TypeScript project. The shadcn-vue MCP server needs no additional Cult UI server or API key.',
    ),
    '## 1. ' + t('连接注册表', 'Connect the registry'),
    t(
      '先按官方指引初始化 shadcn-vue，再把下方条目合并到 components.json，保留原有字段和注册表。',
      'Initialize shadcn-vue first. Merge the entry below into components.json and keep existing fields and registries.',
    ),
    link('shadcn-vue', 'https://www.shadcn-vue.com/docs/installation'),
    fence('json', registryConfig(root)),
    t(
      '保存后启动项目中的 MCP 服务。可以在编辑器里直接核对注册表和文件。',
      'Start the MCP server in your project after saving. You can inspect the registry and files in your editor.',
    ),
    '## 2. ' + t('配置一个客户端', 'Configure one client'),
    t(
      '只选择你的客户端。合并下列项目级配置，在信任的项目中启用服务器并重新启动客户端。',
      'Choose your client. Merge the project settings, enable the server in a trusted project and restart your client.',
    ),
  ]
  for (const client of clients) {
    const lang = client.name === 'Codex' ? 'toml' : 'json'
    lines.push('### ' + client.name + ' · ' + literal(client.file), fence(lang, mcpConfig(client.name)))
  }
  lines.push(
    t(
      '在原生 Windows 上，如果客户端无法直接启动 npx，改用下方命令和参数。保留现有的服务器名称及配置格式。',
      'If your native Windows client cannot launch npx, use these command and argument values. Keep the client’s existing file format and server name.',
    ),
    fence('toml', mcpConfig('Codex', true).split('\n').slice(1).join('\n')),
    '## 3. ' + t('验证搜索与安装', 'Check search and installation'),
    '> ' + agentPrompt('lightboard', en),
    t(
      '用 get_project_registries 检查项目配置，用 search_items_in_registries、view_items_in_registries 和 get_item_examples_from_registries 查阅文件。MCP 提供信息，实际写入由 CLI 完成。',
      'Use get_project_registries to check the project settings, then search_items_in_registries, view_items_in_registries and get_item_examples_from_registries to inspect the source. The CLI performs the installation.',
    ),
    t(
      'shadcn-vue 2.9.0 可能返回 [object Promise]、undefined 或 npm shadcn-vue 开头的提示。请直接使用下列经过验证的命令。',
      'shadcn-vue 2.9.0 can display [object Promise], undefined or a command starting with npm shadcn-vue. Use the pinned npx invocation below.',
    ),
    fence('sh', remoteCommand('lightboard')),
    t(
      '在 Windows 上使用 Node 24.18.0 时，如果 CLI 的 view 或 search 退出时报 UV_HANDLE_CLOSING，请用上面的 MCP 工具查看，或使用实测通过的 Node 22.24.0。',
      'On Windows with Node 24.18.0, CLI view or search may report UV_HANDLE_CLOSING on exit. Inspect items with the MCP tools above or use Node 22.24.0, which passed the same checks.',
    ),
    t(
      '在 src/App.vue 中导入组件。入口自动载入样式。',
      'Import from src/App.vue. The entry loads its own styles.',
    ),
    fence(
      'vue',
      '<script setup lang="ts">\nimport { LightBoard } from \'./cult-ui/items/lightboard\'\n</script>\n\n<template>\n  <LightBoard text="08:45" font="7segment" />\n</template>',
    ),
    t(
      '默认的 Nuxt 4 项目从 app/app.vue 引用根目录下的源码。使用下面的导入语句。',
      'For the default Nuxt 4 layout, use this import in app/app.vue to reference the project root.',
    ),
    fence('ts', sourceImport({ id: 'lightboard', component: 'LightBoard' }, 'component', true)),
    t(
      '如需可运行示例，可把名称改成 lightboard-demo。如果命名空间未配置，可以直接使用 URL。',
      'Use lightboard-demo for a working example. A direct URL also works without the namespace.',
    ),
    fence('sh', remoteCommand('lightboard-demo', root)),
    '## ' + t('复用宿主控件', 'Reuse host UI components'),
    t(
      '以下可选条目需要 Tailwind CSS v4 和已初始化的 shadcn-vue。遇到覆盖确认时保留原有控件。',
      'These optional blocks use Tailwind CSS v4 and an initialized shadcn-vue project. Decline overwrite prompts for your customized controls.',
    ),
    ...blocks.map(
      (block) => '- ' + literal(block.name) + ' · ' + block.registryDependencies.join(', '),
    ),
    fence('sh', remoteCommand('prompt-library-shadcn')),
    link('MCP', 'https://www.shadcn-vue.com/docs/mcp') +
      ' · ' +
      link('llms.txt', root + (en ? '' : 'zh/') + 'llms.txt'),
  )
  return lines.join('\n\n').replaceAll('\n\n- ', '\n- ') + '\n'
}

export function writeAgentDocs({ entries, examples, blocks, pkg, outDir = 'site' }) {
  const root = publicRoot(pkg.homepage)
  const reference = JSON.parse(read('catalog/reference.json'))
  const manifests = new Map(examples.map((item) => [item.name, item]))
  const version = pkg.version
  const vue = 'Vue ' + pkg.peerDependencies.vue
  const archive = pkg.name + '-' + version + '.tgz'
  for (const en of [true, false]) {
    const t = (zh, english) => (en ? english : zh)
    const prefix = en ? '' : 'zh/'
    const langDir = join(outDir, prefix)
    mkdirSync(join(langDir, 'components'), { recursive: true })
    const about = t(
      'Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。',
      'An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.',
    )
    const index = [
      '# Cult UI Vue',
      '> ' + about + ' ' + entries.length + t(' 个交互示例。', ' interactive examples.'),
      vue + ' · ' + pkg.name + ' v' + version + ' · MIT',
      t(
        '先试 LightBoard。输入站名，再试 08:45。示例会自动切换字体，单独使用组件时要指定 `font="7segment"`。使用 @cult-ui-vue 命名空间前请先配置注册表。',
        'Start with LightBoard. Enter a station name, then 08:45. The demo selects the font automatically. Pass `font="7segment"` to the standalone component. Configure the registry before using @cult-ui-vue.',
      ),
      t(
        '在组件页分别打开「示例代码」和「组件源码」，再用 shadcn-vue 安装。选择「包含交互示例」可同时获取示例。也可以下载组件压缩包。当前版本未发布到 npm。',
        'Use Example and Source to inspect the Vue code before installing with shadcn-vue. Choose Include demo to get the example too. A package archive is also available. This version is not published on npm.',
      ),
      '## ' + t('相关资源', 'Resources'),
      '- ' +
        link(t('源码注册表', 'Source registry'), (root || (en ? './' : '../')) + 'r/registry.json'),
      '- ' +
        link(
          t('旧版空白声明补齐包', 'Repair empty notices from older installs'),
          (root || (en ? './' : '../')) + noticeKit,
        ),
      '- ' +
        link(
          t('英文索引', 'Chinese index'),
          (root || (en ? './' : '../')) + (en ? 'zh/' : '') + 'llms.txt',
        ),
    ]
    if (root) {
      writeFileSync(join(langDir, 'mcp.md'), mcpGuide(t, root, en, blocks))
      index.push('- ' + link('shadcn-vue MCP · Cursor, Claude Code, Codex', root + prefix + 'mcp.md'))
    }
    for (const { name, entries: members } of groupEntries(entries)) {
      index.push('## ' + t(groups[name] ?? name, name))
      for (const item of members) {
        const url = (root ? root + prefix : '') + 'components/' + item.id + '.md'
        index.push('- ' + link(item.title, url) + ': ' + t(item.descriptionZh, item.description))
      }
    }
    for (const item of entries) {
      const { id, source, title } = item
      const demo = manifests.get(id + '-demo')
      const block = blocks.find((entry) => entry.name === itemName(id, 'shadcn'))
      const summary = t(item.descriptionZh, item.description)
      const base = root || (en ? '../' : '../../')
      const prepared = prepareDemo(item, JSON.parse(read(join(outDir, 'r', id + '-demo.json'))))
      const example = prepared.code('source', 'vite')
      const sourceCode = read('src/components/' + source)
      const api = apiText(reference[id] ?? {}, en)
      const lines = [
        '# ' + title + ' · Cult UI Vue',
        summary,
        ...(id === 'lightboard'
          ? lightboardQuestions(en).flatMap(({ question, answer }, i) => [
              '## ' + question,
              answer,
              ...(i === 0 ? [fence('vue', '<LightBoard text="08:45" font="7segment" />')] : []),
            ])
          : [installChoice(id, en), about]),
        link(t('在线示例', 'Live example'), base + pagePath(id, en)) +
          ' · ' +
          link(t('源码 JSON', 'Source JSON'), base + 'r/' + id + '.json') +
          ' · ' +
          link(t('含示例的 JSON', 'Source with example'), base + 'r/' + id + '-demo.json'),
        '## ' + t('安装与依赖', 'Installation and dependencies'),
        ...(prepared.tsx ? [jsxNote(en), fence('sh', jsxInstall), fence('ts', jsxConfig)] : []),
        ...(root
          ? [
              t(
                '在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。',
                'Run in a project initialized with shadcn-vue. The entry includes its styles.',
              ),
              fence('sh', remoteCommand(id, root)),
              literal(entryFile(id, 'component')),
              'Vite · ' + literal('src/App.vue'),
              fence('ts', sourceImport(item, 'component')),
              fence('vue', starter(item, prepared, 'source', 'vite', false, en)),
              'Nuxt 4 · ' + literal('app/app.vue'),
              fence('ts', sourceImport(item, 'component', true)),
              link(t('命名空间与 MCP 指南', 'Namespace and MCP guide'), root + prefix + 'mcp.md') +
                ' · ' +
                literal(remoteCommand(id)),
              ...(block
                ? [
                    '### ' + t('可选的 shadcn-vue 版本', 'Optional shadcn-vue block'),
                    t(
                      '复用宿主项目控件。需要 Tailwind CSS v4。遇到覆盖提示时保留已有定制。',
                      'Uses the host controls with Tailwind CSS v4. Decline overwrites to keep your customizations.',
                    ),
                    block.registryDependencies.map(literal).join(' · '),
                    fence('sh', remoteCommand(block.name, root)),
                    literal(entryFile(id, 'shadcn')),
                    fence('ts', sourceImport(item, 'shadcn')),
                  ]
                : []),
            ]
          : []),
        '### ' + t('组件包', 'Package archive'),
        t('把', 'Save') +
          ' ' +
          link(archive, base + archive) +
          ' ' +
          t('下载到工程根目录后执行以下命令。', 'in the project root and run the following command.'),
        fence('sh', packageCommand(archive)),
        fence('ts', importSnippet(item)),
        fence('vue', starter(item, prepared, 'package', 'vite', false, en)),
        '### ' + t('含示例的源码', 'Source with demo'),
        [vue, ...demo.dependencies].map(literal).join(' · '),
        ...(root ? [fence('sh', remoteCommand(id + '-demo', root))] : []),
        t(
          '也可以将示例 JSON 下载到工程根目录后执行以下命令。',
          'Alternatively, save the demo JSON at the project root and run this command.',
        ),
        fence('sh', sourceCommand(id + '-demo.json')),
        literal('src/cult-ui/examples/' + id + '.vue'),
        'Vite · ' + literal('src/App.vue'),
        fence('vue', demoSnippet(item, 'vite', en)),
        'Nuxt 4 · ' + literal('app/app.vue'),
        fence('vue', demoSnippet(item, 'nuxt', en)),
      ]
      if (prepared.media)
        lines.push(
          t(
            '示例引用本地素材。使用含示例的 JSON 一起导入。',
            'The example uses local assets. Install the demo JSON to include them.',
          ),
        )
      if (item.group === 'AI')
        lines.push(
          t(
            '这里只提供界面和本地交互。请在自己的应用里接入实际服务。',
            'These demos provide UI and local interactions. Connect your own services in the host app.',
          ),
        )
      lines.push(
        '### ' + t('旧版安装后许可证为空？', 'Empty license files after an earlier install?'),
        link(t('下载补齐包', 'Download the repair kit'), base + noticeKit) +
          ' (ZIP) · ' +
          noticeHelp(en),
        fence('sh', noticeCheck),
      )
      if (api) lines.push('## API', api)
      lines.push(
        '## ' + t('示例代码', 'Example'),
        t(
          '安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。',
          'After installing the source with demo, paste this editable example into src/App.vue in Vite.',
        ),
        fence('vue', example),
        '## ' + t('组件源码', 'Component source') + ' · ' + literal(source),
        t(
          '以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。',
          'This is the primary implementation. The source JSON includes related styles and local imports.',
        ),
        fence(source.split('.').at(-1), sourceCode),
        'MIT · ' +
          link(t('开源声明', 'Credits'), base + 'credits.txt') +
          ' · ' +
          link('Cult UI', 'https://github.com/nolly-studio/cult-ui'),
      )
      writeFileSync(join(langDir, 'components', id + '.md'), lines.join('\n\n') + '\n')
    }
    writeFileSync(join(langDir, 'llms.txt'), index.join('\n\n').replaceAll('\n\n- ', '\n- ') + '\n')
  }
}
