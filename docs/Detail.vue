<script setup lang="ts">
import { computed, ref, shallowRef, watch, defineAsyncComponent, onBeforeUnmount, nextTick } from 'vue'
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
  ChevronRight,
  RotateCw,
} from '@lucide/vue'
import { highlightCode } from './highlight'
import { CopyButton } from 'cult-ui-vue/copy-button'
import { readDemo, downloadProject, offline } from './distribution'
import {
  appFile,
  mediaFiles,
  prepareDemo,
  type Framework,
  type InstallMode,
  type InstallChoice,
  type PreparedDemo,
} from './demo'
import QuickStart from './QuickStart.vue'
import RunExample from './RunExample.vue'
import {
  items,
  english,
  original,
  groupName,
  t,
  favorites,
  toggleFavorite,
  aliases,
  type Entry,
} from './catalog'
import Preview from './Preview.vue'
import AgentDocument from './AgentDocument.vue'
import { pageLink } from './navigation'
import { lightboardHeading, lightboardQuestions } from './seo'
import { metrics } from './growth'

const Reference = defineAsyncComponent(() => import('./Reference.vue'))
const props = defineProps<{ item: Entry }>()
const isDev = import.meta.env.DEV
defineEmits<{ install: [choice: InstallChoice] }>()
const sourceFiles = import.meta.glob<string>('../src/components/*.{ts,vue,tsx}', {
  query: '?raw',
  import: 'default',
})
const demo = shallowRef<PreparedDemo>()
const installMode = ref<InstallMode>('source')
const framework = ref<Framework>('vite')
const withDemo = ref(false)
const failed = ref(false)
const sourceFailed = ref(false)
const mediaFailed = ref(false)
const runError = ref<'download' | 'online'>()
const source = ref('')
const panel = ref<'preview' | 'example' | 'source'>('preview')
const key = ref(0)
const mode = ref(0)
const devices = [Monitor, Tablet, Smartphone]
const index = items.findIndex((e) => e.id === props.item.id)
const prev = items[(index + items.length - 1) % items.length]!
const next = items[(index + 1) % items.length]!
const oldNames = Object.keys(aliases).filter((k) => aliases[k] === props.item.id)
const raw = computed(() =>
  panel.value === 'source'
    ? source.value
    : (demo.value?.code(installMode.value, framework.value) ?? ''),
)
const usingSource = computed(() => installMode.value === 'source')
const extra = computed(() => demo.value?.examplePackages.join(' ') ?? '')
const installExtra = computed(() => 'npm install ' + extra.value)
const highlighted = computed(() =>
  highlightCode(raw.value, panel.value === 'source' ? props.item.source : 'example.vue'),
)
const panes = computed(() => [
  { key: 'preview' as const, label: t('预览', 'Preview'), icon: Eye },
  { key: 'example' as const, label: t('示例代码', 'Example'), icon: CodeXml },
  { key: 'source' as const, label: t('组件源码', 'Source'), icon: FileCode },
])
// App.vue keys this view by component id. Cancel a pending request on navigation.
const request = new AbortController()
onBeforeUnmount(() => request.abort())
async function loadDemo() {
  failed.value = false
  try {
    const data = await readDemo(props.item.id, request.signal)
    if (!request.signal.aborted) demo.value = prepareDemo(props.item, data)
  } catch {
    if (!request.signal.aborted) failed.value = true
  }
}
async function loadSource() {
  sourceFailed.value = false
  try {
    source.value = await sourceFiles['../src/components/' + props.item.source]!()
  } catch {
    sourceFailed.value = true
  }
}
void loadDemo()
watch(panel, (v) => {
  if (v === 'source' && !source.value) void loadSource()
})
let requested: AbortSignal | undefined
function choosePane(next: typeof panel.value, event: MouseEvent) {
  requested = event.isTrusted && next !== 'preview' && metrics?.active() ? metrics.signal : undefined
  panel.value = next
}
if (metrics) {
  watch(
    [panel, () => !!raw.value],
    ([tab, ready]) => {
      if (requested && !requested.aborted && tab !== 'preview' && ready) {
        metrics?.track('source_view', props.item.id)
        requested = undefined
      }
    },
    { flush: 'post' },
  )
}
async function useDemo() {
  withDemo.value = true
  await nextTick()
  document.getElementById('quick-start')?.scrollIntoView({ block: 'start' })
  document.querySelector<HTMLButtonElement>('.quick-command button')?.focus({ preventScroll: true })
}
async function media() {
  if (!demo.value) return
  mediaFailed.value = false
  try {
    await downloadProject(mediaFiles(demo.value), props.item.id + '-media.zip')
  } catch {
    mediaFailed.value = true
  }
}
</script>
<template>
  <div class="lab-detail">
    <div class="lab-crumb">
      <a v-bind="pageLink()">{{ t('组件库', 'Library') }}</a>
      <ChevronRight :size="13" />
      <a :href="'#/group/' + encodeURIComponent(item.group)">{{ groupName(item.group) }}</a>
      <ChevronRight :size="13" />
      <span>{{ item.title }}</span>
    </div>
    <div class="lab-detail-head">
      <h1 v-if="item.id === 'lightboard'" class="lab-board-heading">
        {{ lightboardHeading(english) }}<b aria-hidden="true">.</b>
      </h1>
      <h1 v-else>{{ item.title }}<b>.</b></h1>
      <div class="lab-actions">
        <AgentDocument :id="item.id" compact />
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
      <p>{{ t(item.descriptionZh, item.description) }}</p>
    </div>
    <section class="lab-play">
      <div class="lab-toolrow">
        <div class="lab-panes">
          <button
            v-for="p in panes"
            :key="p.key"
            :aria-pressed="panel === p.key"
            @click="choosePane(p.key, $event)"
          >
            <component :is="p.icon" :size="15" />{{ p.label }}
          </button>
        </div>
        <div class="lab-actions">
          <div class="lab-devices" v-if="panel === 'preview'">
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
            <button class="lab-icon lab-replay" :aria-label="t('重播', 'Replay')" @click="key++">
              <RotateCcw />
            </button>
          </div>
          <CopyButton v-else-if="raw" :value="raw" :tooltip="t('复制代码', 'Copy code')" />
          <RunExample v-if="!failed" :demo="demo" @error="runError = $event" />
        </div>
      </div>
      <p v-if="runError" class="lab-example-note" role="alert">
        {{
          runError === 'online'
            ? t(
                '未能打开 StackBlitz。可以用上方 ZIP 按钮下载示例工程。',
                'Could not open StackBlitz. Use the ZIP button above to download the project.',
              )
            : t('工程下载失败，请重试。', 'The project download failed. Please try again.')
        }}
      </p>
      <div v-if="panel === 'preview'" class="lab-canvas">
        <div
          class="lab-screen"
          :style="{ maxWidth: ['100%', '768px', '390px'][mode] }"
          :data-device="mode"
        >
          <Preview :item="item" :key="key" />
        </div>
      </div>
      <div v-else class="lab-code-panel">
        <div class="lab-filebar">
          <span class="lab-file"
            ><FileCode :size="15" />{{ panel === 'source' ? item.source : appFile(framework) }}</span
          >
          <select
            v-if="panel === 'example'"
            v-model="installMode"
            :aria-label="t('示例安装方式', 'Example install method')"
          >
            <option value="source">shadcn-vue</option>
            <option value="package">{{ t('组件包', 'Package') }}</option>
          </select>
        </div>
        <div v-if="panel === 'example' && demo" class="lab-example-note">
          <template v-if="usingSource && (withDemo || demo.needsDemo || extra)">
            {{
              withDemo
                ? t(
                    '安装命令已包含完整示例和所有依赖。',
                    'The install command includes this demo and its dependencies.',
                  )
                : t(
                    '完整示例还需要额外文件或依赖。',
                    'The full example needs additional files or dependencies.',
                  )
            }}
            <button @click="useDemo">
              {{
                withDemo ? t('查看安装命令', 'View install command') : t('包含交互示例', 'Include demo')
              }}
              ↓
            </button>
          </template>
          <template v-else-if="!usingSource">
            <span v-if="demo.media">
              <button @click="media">
                <Download :size="14" />{{ t('下载示例素材', 'Download media') }}
              </button>
              {{
                t(
                  '解压到项目根目录，保留 src/cult-ui 路径。',
                  'Extract at the project root, keeping the src/cult-ui path.',
                )
              }}
              <span role="alert" v-if="mediaFailed">{{
                t('下载失败，请重试。', 'Download failed. Please retry.')
              }}</span>
            </span>
            <span v-if="extra" class="lab-extra-deps">
              {{ t('补充依赖', 'Also install') }} <code>{{ installExtra }}</code>
              <CopyButton
                :value="installExtra"
                :tooltip="t('复制依赖命令', 'Copy dependency command')"
              />
            </span>
          </template>
        </div>
        <pre
          v-if="raw"
          :key="panel"
          class="lab-code lab-syntax"
          tabindex="0"
        ><code v-html="highlighted"></code></pre>
        <button class="lab-retry" v-else-if="panel === 'source' && sourceFailed" @click="loadSource">
          <RotateCw :size="14" />{{ t('重试加载源码', 'Retry source') }}
        </button>
        <p v-else-if="!failed" class="lab-callout" role="status">{{ t('加载中…', 'Loading…') }}</p>
      </div>
      <p v-if="failed" class="lab-example-note" role="alert">
        {{ t('示例文件暂时不可用。', 'The example files are unavailable.') }}
        <span v-if="!offline && isDev">{{
          t('请先运行 pnpm build:registry。', 'Run pnpm build:registry first.')
        }}</span>
        <button @click="loadDemo"><RotateCw :size="14" />{{ t('重新加载', 'Retry') }}</button>
      </p>
    </section>
    <QuickStart
      :item="item"
      :demo="demo"
      :failed="failed"
      v-model:mode="installMode"
      v-model:framework="framework"
      v-model:with-demo="withDemo"
      @install="$emit('install', !usingSource ? 'package' : withDemo ? 'demo' : 'component')"
    />
    <section v-if="item.id === 'lightboard'" class="lab-board-answers" aria-labelledby="board-help">
      <h2 id="board-help">{{ t('灯牌常见问题', 'LightBoard questions') }}</h2>
      <details v-for="entry in lightboardQuestions(english)" :key="entry.question">
        <summary>{{ entry.question }}</summary>
        <p>{{ entry.answer }}</p>
      </details>
    </section>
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
