<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue'
import { ArrowUpRight, Check, ChevronLeft, FileDown, PackageOpen } from '@lucide/vue'
import type { InstallChoice } from './demo'
import { items, t, type Entry } from './catalog'
import { integrations } from '../registry/integrations'
import {
  entryFile,
  itemName,
  packageCommand,
  registryConfig,
  remoteCommand,
  sourceCommand,
  sourceImport,
  type Flavor,
} from './usage'
import {
  archive,
  canDownload,
  distributionUrl,
  download,
  offline,
  publicSite,
  refreshDownloads,
  version,
  vueRange,
} from './distribution'
import McpGuide from './McpGuide.vue'
import CodeSnippet from './CodeSnippet.vue'

const props = defineProps<{ item?: Entry; initial?: InstallChoice }>()
const picked = ref('lightboard')
const selected = computed(
  () => props.item ?? items.find((entry) => entry.id === picked.value) ?? items[0],
)
const id = computed(() => selected.value.id)
const hasBlock = computed(() => Object.hasOwn(integrations, id.value))
const remote = publicSite && !offline
const mode = ref<'remote' | 'local' | 'package'>(
  props.initial === 'package' ? 'package' : remote ? 'remote' : props.initial ? 'local' : 'package',
)
const named = ref(false)
const flavor = ref<Flavor>(props.initial === 'demo' ? 'demo' : 'component')
const includeDemo = computed({
  get: () => flavor.value === 'demo',
  set: (enabled: boolean) => {
    flavor.value = enabled ? 'demo' : 'component'
  },
})
const showMcp = ref(false)
const back = useTemplateRef('back')
const ai = useTemplateRef('ai')
const failed = ref(false)
const slug = computed(() => itemName(id.value, flavor.value))
const json = computed(() => slug.value + '.json')
const file = computed(() => (mode.value === 'package' ? archive : 'r/' + json.value))
const available = computed(() => mode.value === 'remote' || canDownload(file.value))
const command = computed(() =>
  mode.value === 'local'
    ? sourceCommand(json.value)
    : remoteCommand(slug.value, named.value ? undefined : publicSite),
)
const target = computed(() => entryFile(id.value, flavor.value))
watch(id, () => {
  if (flavor.value === 'shadcn' && !hasBlock.value) flavor.value = 'component'
})
watch(mode, (choice) => {
  failed.value = false
  flavor.value = choice === 'local' ? 'demo' : 'component'
})
void refreshDownloads()

async function showGuide(open: boolean) {
  showMcp.value = open
  await nextTick()
  const el = open ? back.value : ai.value
  el?.focus({ preventScroll: true })
  el?.closest('dialog')?.scrollTo({ top: 0 })
}

function get(event: MouseEvent) {
  failed.value = false
  download(event, file.value).catch(() => (failed.value = true))
}
</script>

<template>
  <div class="lab-install">
    <template v-if="showMcp">
      <button type="button" ref="back" class="guide-link" @click="showGuide(false)">
        <ChevronLeft :size="15" />{{ t('返回安装', 'Back to install') }}
      </button>
      <McpGuide :id="slug" />
    </template>
    <template v-else>
      <div class="lab-switch" role="group" :aria-label="t('安装方式', 'Install method')">
        <button v-if="remote" type="button" :aria-pressed="mode === 'remote'" @click="mode = 'remote'">
          shadcn-vue
        </button>
        <button type="button" :aria-pressed="mode === 'local'" @click="mode = 'local'">
          {{ t('源码文件', 'Source files') }}
        </button>
        <button type="button" :aria-pressed="mode === 'package'" @click="mode = 'package'">
          {{ t('组件包', 'Package') }}
        </button>
      </div>
      <label v-if="!item && mode !== 'package'" class="component-choice">
        {{ t('组件', 'Component') }}
        <select v-model="picked">
          <option v-for="entry in items" :key="entry.id" :value="entry.id">{{ entry.title }}</option>
        </select>
      </label>
      <div v-if="!available" class="lab-callout" role="status">
        <div class="setup">
          <p>
            {{
              t(
                '当前是开发预览。请先构建下载文件，再刷新此列表。',
                'This is a development preview. Build the downloads, then refresh this list.',
              )
            }}
          </p>
          <CodeSnippet value="pnpm build" :label="t('复制构建命令', 'Copy build command')" />
          <button class="lab-cta" type="button" @click="refreshDownloads">
            {{ t('刷新列表', 'Refresh downloads') }}
          </button>
        </div>
      </div>
      <template v-else-if="mode === 'package'">
        <p>
          {{
            t(
              '将组件包保存到 Vue 项目根目录，执行安装命令。在应用入口引入一次样式。',
              'Save the archive at the root of your Vue project. Install it and import the stylesheet once.',
            )
          }}
        </p>
        <a :href="distributionUrl(archive)" class="lab-cta" :download="archive" @click="get">
          <PackageOpen :size="17" />{{ t('下载组件包', 'Download package') }}<span>v{{ version }}</span>
        </a>
        <CodeSnippet
          :value="packageCommand(archive)"
          :label="t('复制安装命令', 'Copy install command')"
          terminal
        />
        <CodeSnippet
          value="import 'cult-ui-vue/style.css'"
          :label="t('复制样式导入', 'Copy style import')"
        />
        <div class="lab-callout">
          <Check :size="16" />{{ 'Vue ' + vueRange + ' · ESM · ' + t('支持服务端渲染', 'SSR support') }}
        </div>
      </template>
      <template v-else>
        <div class="choices">
          <div
            v-if="mode === 'remote'"
            role="group"
            :aria-label="t('注册表地址', 'Registry address')"
            class="paths"
          >
            <button type="button" :aria-pressed="!named" @click="named = false">
              {{ t('直接安装', 'Direct URL') }}
            </button>
            <button type="button" :aria-pressed="named" @click="named = true">
              {{ t('命名空间', 'Namespace') }}
            </button>
          </div>
          <label v-if="!hasBlock" class="lab-check">
            <input type="checkbox" v-model="includeDemo" />{{
              t('包含可运行示例', 'Include a working demo')
            }}
          </label>
          <select v-else v-model="flavor" :aria-label="t('源码内容', 'Source variant')">
            <option value="component">{{ t('仅组件', 'Component only') }}</option>
            <option value="demo">{{ t('包含可运行示例', 'Include a working demo') }}</option>
            <option value="shadcn">
              {{ t('复用我的 shadcn-vue 控件', 'Use my shadcn-vue controls') }}
            </option>
          </select>
        </div>
        <template v-if="mode === 'remote' && named && publicSite">
          <p>
            {{
              t(
                '首次使用时，将以下内容合并到项目根目录的 components.json，保留已有注册表。',
                'For first use, merge this into components.json at the project root. Keep your existing registries.',
              )
            }}
          </p>
          <CodeSnippet
            :value="registryConfig(publicSite)"
            :label="t('复制注册表配置', 'Copy registry config')"
          />
        </template>
        <template v-if="mode === 'local'">
          <p>
            {{
              t(
                '将 JSON 保存到项目根目录，再运行下面的命令。安装依赖需要联网。',
                'Save the JSON at the project root and run this command. Installing dependencies requires a network connection.',
              )
            }}
          </p>
          <a class="lab-cta" :href="distributionUrl(file)" :download="json" @click="get">
            <FileDown :size="17" />{{ t('下载源码 JSON', 'Download JSON') }}
          </a>
        </template>
        <CodeSnippet :value="command" :label="t('复制安装命令', 'Copy install command')" terminal />
        <p v-if="flavor === 'shadcn'">
          {{
            t(
              '需要 shadcn-vue 和 Tailwind CSS v4。CLI 将补齐所需基础控件，遇到覆盖提示时请保留你的定制。',
              'Requires shadcn-vue and Tailwind CSS v4. The CLI adds missing controls. Decline overwrites to preserve your customizations.',
            )
          }}
        </p>
        <p v-else-if="mode === 'remote'">
          {{
            t(
              '在已初始化 shadcn-vue 的项目中执行。CLI 会安装依赖，写入源码和配套样式。',
              'Run in a project initialized with shadcn-vue. The CLI adds dependencies, source and styles.',
            )
          }}
        </p>
        <div class="target">
          <span>{{ t('入口文件', 'Entry point') }}</span><code>{{ target }}</code>
        </div>
        <details class="imports">
          <summary>{{ t('查看 Vite 和 Nuxt 导入方式', 'Show Vite and Nuxt imports') }}</summary>
          <div class="setup">
            <p>Vite · <code>src/App.vue</code></p>
            <CodeSnippet
              :value="sourceImport(selected, flavor)"
              :label="t('复制 Vite 导入', 'Copy Vite import')"
            />
            <p>Nuxt 4 · <code>app/app.vue</code></p>
            <CodeSnippet
              :value="sourceImport(selected, flavor, true)"
              :label="t('复制 Nuxt 导入', 'Copy Nuxt import')"
            />
          </div>
        </details>
        <p v-if="selected.jsx" class="lab-callout">
          {{
            t(
              '此组件含 TSX。请启用 Vue JSX 支持，或使用已编译的组件包。',
              'This component uses TSX. Enable Vue JSX or use the compiled package.',
            )
          }}
        </p>
      </template>
      <p role="alert" v-if="failed">
        {{
          t(
            '无法读取内嵌文件，请使用项目目录中的 site 文件夹。',
            'Cannot read the embedded file. Use the site folder in the project.',
          )
        }}
      </p>
      <div v-if="remote && mode === 'remote'" class="install-foot">
        <span>{{ t('源码可编辑 · 按需安装', 'Editable source · On demand') }}</span>
        <button type="button" ref="ai" class="guide-link" @click="showGuide(true)">
          {{ t('用 AI 助手安装', 'Install with AI') }}<ArrowUpRight :size="15" />
        </button>
      </div>
    </template>
  </div>
</template>
<style scoped>
.lab-install,
.setup {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
}
.lab-install p,
.target,
.install-foot {
  font-size: 13px;
  color: var(--lab-muted);
}
.lab-install p[role='alert'] {
  color: var(--ink);
}
.choices,
.paths,
.component-choice,
.install-foot,
.guide-link {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
}
.choices,
.install-foot {
  justify-content: space-between;
  flex-wrap: wrap;
}
.component-choice select {
  flex: 1;
}
select {
  max-width: 100%;
  min-width: 0;
  padding: 6px 8px;
  border: 1px solid var(--line-dark);
  color: var(--ink);
  background: var(--surface);
  border-radius: 9px;
}
.paths {
  gap: 16px;
}
.paths button {
  padding: 3px 0;
  color: var(--lab-muted);
  border-bottom: 2px solid transparent;
}
.paths button[aria-pressed='true'] {
  color: var(--lab-accent);
  font-weight: 600;
  border-color: currentColor;
}
.guide-link {
  color: var(--lab-accent);
  gap: 5px;
  font-weight: 550;
  justify-self: start;
}
.guide-link:hover {
  text-decoration: underline;
}
.target {
  display: flex;
  gap: 5px 10px;
  flex-wrap: wrap;
  align-items: baseline;
}
.target code {
  color: var(--ink);
  font-size: 12px;
  overflow-wrap: anywhere;
}
.imports summary {
  color: var(--lab-accent);
  font-size: 13px;
  font-weight: 550;
  width: fit-content;
  cursor: pointer;
}
.imports .setup {
  margin-top: 12px;
  gap: 8px;
}
.install-foot {
  border-top: 1px solid var(--line);
  padding-top: 13px;
}
@media (max-width: 500px) {
  .paths {
    gap: 12px;
  }
  .choices {
    gap: 8px;
  }
  .paths button {
    min-height: 36px;
  }
  .choices select {
    width: 100%;
  }
  .install-foot {
    font-size: 12px;
    gap: 6px;
  }
}
</style>
