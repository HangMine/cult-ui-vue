<script setup lang="ts">
import { computed, ref, watch, defineAsyncComponent } from 'vue'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  RotateCcw,
  Monitor,
  Smartphone,
  Tablet,
  CodeXml,
  FileCode,
  Eye,
  Download,
} from '@lucide/vue'
import hljs from 'highlight.js/lib/core'
import xml from 'highlight.js/lib/languages/xml'
import ts from 'highlight.js/lib/languages/typescript'
import { CopyButton } from 'cult-ui-vue'
import {
  items,
  original,
  groupName,
  t,
  favorites,
  toggleFavorite,
  aliases,
  type Entry,
} from './catalog'
import Preview from './Preview.vue'
import { pageLink } from './navigation'

const Reference = defineAsyncComponent(() => import('./Reference.vue'))
const props = defineProps<{ item: Entry }>()
defineEmits<{ install: [] }>()
const exampleFiles = import.meta.glob<string>('../examples/*.vue', { query: '?raw', import: 'default' })
const sourceFiles = import.meta.glob<string>('../src/components/*.{ts,vue,tsx}', {
  query: '?raw',
  import: 'default',
})
const samples = ref('')
const source = ref('')
const panel = ref<'preview' | 'example' | 'source'>('preview')
const key = ref(0)
const mode = ref(0)
const devices = [Monitor, Tablet, Smartphone]
const index = items.findIndex((e) => e.id === props.item.id)
const prev = items[(index + items.length - 1) % items.length]!
const next = items[(index + 1) % items.length]!
const oldNames = Object.keys(aliases).filter((k) => aliases[k] === props.item.id)
hljs.registerLanguage('xml', xml)
hljs.registerLanguage('typescript', ts)
const raw = computed(() => (panel.value === 'source' ? source.value : samples.value))
const highlighted = computed(
  () =>
    hljs.highlight(raw.value, {
      language: panel.value === 'source' && !props.item.source.endsWith('.vue') ? 'typescript' : 'xml',
    }).value,
)
const panes = computed(() => [
  { key: 'preview' as const, label: t('预览', 'Preview'), icon: Eye },
  { key: 'example' as const, label: t('示例代码', 'Example'), icon: CodeXml },
  { key: 'source' as const, label: t('组件源码', 'Source'), icon: FileCode },
])
const usage = computed(
  () =>
    'import { ' +
    props.item.component +
    " } from 'cult-ui-vue/" +
    props.item.id +
    "'\nimport 'cult-ui-vue/styles/" +
    props.item.id +
    ".css'",
)
const highlightedUsage = computed(() => hljs.highlight(usage.value, { language: 'typescript' }).value)
exampleFiles['../examples/' + props.item.id + '.vue']?.().then((s) => (samples.value = s))
watch(panel, (v) => {
  if (v === 'source' && !source.value)
    sourceFiles['../src/components/' + props.item.source]?.().then((s) => (source.value = s))
})
</script>
<template>
  <div class="lab-detail">
    <div class="lab-crumb">
      <a v-bind="pageLink()"><ArrowLeft :size="15" />{{ t('组件库', 'Library') }}</a
      ><span>/</span>
      <a :href="'#/group/' + encodeURIComponent(item.group)">{{ groupName(item.group) }}</a>
    </div>
    <div class="lab-detail-head">
      <div>
        <h1>{{ item.title }}<b>.</b></h1>
        <p>{{ t(item.zh, item.description) }}</p>
      </div>
      <div class="lab-actions">
        <button
          class="lab-icon"
          :aria-label="t('收藏', 'Bookmark')"
          :aria-pressed="favorites.includes(item.id)"
          @click="toggleFavorite(item.id)"
        >
          <Bookmark :fill="favorites.includes(item.id) ? 'currentColor' : 'none'" />
        </button>
        <a :href="original(item)" class="lab-plain" target="_blank" rel="noreferrer"
          >{{ t('查看原版', 'Original') }}<ArrowUpRight :size="14"
        /></a>
      </div>
    </div>
    <section class="lab-play">
      <div class="lab-toolrow">
        <div class="lab-panes">
          <button
            v-for="p in panes"
            :key="p.key"
            :aria-pressed="panel === p.key"
            @click="panel = p.key"
          >
            <component :is="p.icon" :size="15" />{{ p.label }}
          </button>
        </div>
        <div class="lab-actions" v-if="panel === 'preview'">
          <button
            class="lab-icon lab-desktop"
            v-for="(icon, i) in devices"
            :key="i"
            :aria-label="['Desktop', 'Tablet', 'Mobile'][i]"
            :aria-pressed="mode === i"
            @click="mode = i"
          >
            <component :is="icon" />
          </button>
          <button class="lab-icon" :aria-label="t('重播', 'Replay')" @click="key++">
            <RotateCcw />
          </button>
        </div>
        <CopyButton v-else :value="raw" :tooltip="t('复制代码', 'Copy code')" />
      </div>
      <div v-if="panel === 'preview'" class="lab-canvas">
        <div
          class="lab-screen"
          :style="{ maxWidth: ['100%', '768px', '390px'][mode] }"
          :data-device="mode"
        >
          <Preview :item="item" :key="key" />
        </div>
      </div>
      <pre v-else class="lab-code" tabindex="0"><code v-html="highlighted"></code></pre>
      <p v-if="panel === 'example' && raw.includes('../src/demo/')" class="lab-callout">
        {{
          t(
            '此示例引用本地媒体。选择「安装说明 → 单个组件源码」并勾选「包含可运行示例」即可同时下载素材。',
            'This example uses local media. In Install → Source files, include the working demo to download its assets.',
          )
        }}
      </p>
    </section>
    <div class="lab-detail-row">
      <h2>{{ t('按需导入', 'Import this component') }}</h2>
      <button @click="$emit('install')"><Download :size="15" />{{ t('安装说明', 'Install') }}</button>
    </div>
    <div class="lab-command lab-import">
      <CopyButton :value="usage" /><code v-html="highlightedUsage"></code>
    </div>
    <Reference :item="item" />
    <div v-if="item.parts.length" class="lab-meta">
      <b>{{ t('组合接口', 'Parts') }}</b><code v-for="name in item.parts" :key="name">{{ name }}</code>
    </div>
    <div v-if="oldNames.length" class="lab-meta">
      <b>{{ t('兼容名称', 'Aliases') }}</b><code v-for="name in oldNames" :key="name">{{ name }}</code>
    </div>
    <div class="lab-siblings">
      <a v-bind="pageLink(prev.id)"><ArrowLeft :size="16" />{{ prev.title }}</a
      ><a v-bind="pageLink(next.id)">{{ next.title }}<ArrowRight :size="16" /></a>
    </div>
  </div>
</template>
