<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpRight, ChevronDown, Download, Package } from '@lucide/vue'
import { CopyButton } from 'cult-ui-vue/copy-button'
import { english, t, type Entry } from './catalog'
import { appFile, type Framework, type InstallMode, type PreparedDemo } from './demo'
import { archive, canDownload, distributionUrl, download, offline, publicSite } from './distribution'
import { highlightCode } from './highlight'
import { starter } from './starters'
import {
  itemName,
  jsxConfig,
  jsxInstall,
  jsxNote,
  noticeCheck,
  noticeHelp,
  noticeKit,
  packageCommand,
  remoteCommand,
  sourceCommand,
} from './usage'
import CodeSnippet from './CodeSnippet.vue'
import CopyLabel from './CopyLabel.vue'
import { metrics } from './growth'

const props = defineProps<{ item: Entry; demo?: PreparedDemo; failed: boolean }>()
defineEmits<{ install: [] }>()
const mode = defineModel<InstallMode>('mode', { required: true })
const framework = defineModel<Framework>('framework', { required: true })
const withDemo = defineModel<boolean>('withDemo', { required: true })
const local = offline || !publicSite
const source = computed(() => mode.value === 'source')
const slug = computed(() => itemName(props.item.id, withDemo.value ? 'demo' : 'component'))
const file = computed(() => (source.value ? 'r/' + slug.value + '.json' : archive))
const failedDownload = ref(false)
let commandRequest: AbortSignal | undefined
function beginCopy(event: MouseEvent) {
  commandRequest = event.isTrusted && metrics?.active() ? metrics.signal : undefined
}
function copied() {
  if (commandRequest && !commandRequest.aborted) metrics?.track('install_copy', props.item.id)
  commandRequest = undefined
}
const command = computed(() => {
  if (!source.value) return packageCommand(archive)
  return local ? sourceCommand(slug.value + '.json') : remoteCommand(slug.value, publicSite)
})
const commandParts = computed(() => {
  const [tool, name, ...parts] = command.value.split(' ')
  const path = parts.pop()!
  const address = path.match(/^(https:\/\/[^/]+\/)(.+)$/)
  return {
    tool: tool + ' ' + name,
    action: parts.length ? ' ' + parts.join(' ') : '',
    host: address?.[1],
    file: address?.[2] ?? path,
  }
})
const example = computed(() =>
  props.demo
    ? starter(props.item, props.demo, mode.value, framework.value, withDemo.value, english.value)
    : '',
)
const highlighted = computed(() => highlightCode(example.value, appFile(framework.value)))

async function get(event: MouseEvent, filename = file.value) {
  failedDownload.value = false
  try {
    await download(event, filename)
  } catch {
    failedDownload.value = true
  }
}
</script>

<template>
  <section class="quick" id="quick-start" aria-labelledby="quick-title">
    <div class="quick-heading">
      <h2 id="quick-title">{{ t('快速接入', 'Quick start') }}</h2>
      <div class="quick-methods" role="group" :aria-label="t('安装方式', 'Install method')">
        <button :aria-pressed="source" @click="mode = 'source'">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M3 19 19 3M12 21l9-9"
              stroke="currentColor"
              stroke-width="2.4"
              stroke-linecap="round"
            />
          </svg>
          shadcn-vue
        </button>
        <button :aria-pressed="!source" @click="mode = 'package'">
          <Package />{{ t('组件包', 'Package') }}
        </button>
      </div>
    </div>
    <div class="quick-step">
      <div class="quick-heading">
        <h3>
          <span>1</span
          >{{
            source ? t('安装组件', 'Install the component') : t('安装本地组件包', 'Install the archive')
          }}
        </h3>
        <label v-if="source" class="quick-switch">
          <input type="checkbox" role="switch" v-model="withDemo" />
          <i aria-hidden="true"></i>{{ t('包含交互示例', 'Include demo') }}
        </label>
      </div>
      <p v-if="local || !source" class="quick-note download">
        <a
          v-if="canDownload(file)"
          :href="distributionUrl(file)"
          :download="file.split('/').at(-1)"
          @click="get"
        >
          <Download :size="15" />{{
            source ? t('下载 JSON', 'Download JSON') : t('下载组件包', 'Download package')
          }}
        </a>
        <span v-else>{{
          t('先运行 pnpm build 生成文件。', 'Run pnpm build to create the files.')
        }}</span>
        {{
          t(
            '将文件放在项目根目录，再执行下方命令。',
            'Save the file at the project root before running this command.',
          )
        }}
      </p>
      <p v-if="failedDownload" role="alert">
        {{ t('下载失败，请重试。', 'Download failed. Please retry.') }}
      </p>
      <div class="quick-command" @click.capture="beginCopy">
        <span aria-hidden="true">$</span>
        <code
          ><span class="tool"
            ><b>{{ commandParts.tool }}</b
            >{{ commandParts.action + ' ' }}</span
          ><span v-if="commandParts.host" class="host">{{ commandParts.host }}</span
          ><span class="file">{{ commandParts.file }}</span></code
        >
        <CopyButton
          :value="command"
          :tooltip="t('复制安装命令', 'Copy install command')"
          @copied="copied()"
        />
      </div>
      <div class="lab-detail-row">
        <p v-if="source" class="quick-note">
          {{
            withDemo
              ? t('示例包含所需的组件、样式和依赖。', 'Includes source, styles and demo dependencies.')
              : t(
                  '在已初始化 shadcn-vue 的项目中执行。',
                  'Run in a project initialized with shadcn-vue.',
                )
          }}
          <a
            v-if="!offline"
            :href="'https://www.shadcn-vue.com/docs/installation/' + framework"
            target="_blank"
            rel="noreferrer"
          >
            {{ t('初始化指南', 'Setup guide') }} <ArrowUpRight :size="13" />
          </a>
        </p>
        <p v-else class="quick-note">
          {{
            t(
              '从本地压缩包安装，样式按需引入。',
              'Use the downloaded archive and import only the styles you need.',
            )
          }}
        </p>
        <button aria-haspopup="dialog" @click="$emit('install')">
          {{ t('更多安装方式', 'More options') }} <ChevronDown :size="14" />
        </button>
      </div>
      <details v-if="source && demo?.tsx && framework === 'vite'" class="quick-help quick-jsx">
        <summary>
          {{
            t('此示例使用 TSX，请启用 Vue JSX 支持', 'This example uses TSX. Enable Vue JSX support')
          }}
        </summary>
        <CodeSnippet :value="jsxInstall" :label="t('复制依赖命令', 'Copy JSX install command')" />
        <p>{{ jsxNote(english) }}</p>
        <CodeSnippet :value="jsxConfig" :label="t('复制 Vite 配置', 'Copy Vite config')" />
      </details>
      <details v-if="source && canDownload(noticeKit)" class="quick-help quick-repair">
        <summary>
          {{ t('旧版安装后许可证为空？', 'Empty license files after an earlier install?') }}
        </summary>
        <p class="quick-note">
          <a :href="distributionUrl(noticeKit)" :download="noticeKit" @click="get($event, noticeKit)">
            {{ t('下载说明文件补齐包', 'Download the notice repair kit') }} (ZIP)
            <Download :size="14" />
          </a>
          {{ noticeHelp(english) }}
        </p>
        <CodeSnippet :value="noticeCheck" :label="t('复制检查命令', 'Copy inspection command')" />
      </details>
    </div>
    <div class="quick-step">
      <div class="quick-heading">
        <h3>
          <span>2</span
          >{{
            source && withDemo ? t('使用交互示例', 'Use the demo') : t('使用组件', 'Use the component')
          }}
        </h3>
        <div class="quick-env" role="group" :aria-label="t('项目框架', 'Framework')">
          <button :aria-pressed="framework === 'vite'" @click="framework = 'vite'">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#8b51f5" d="M.5 3.4 12 5.2 23.5 3.4 12 23.5Z" />
              <path fill="#ffca27" d="M9 1.6 17 .5l-2.5 8h2.7L10 19l1.3-7.7-3 .7z" /></svg
            >Vite
          </button>
          <button :aria-pressed="framework === 'nuxt'" @click="framework = 'nuxt'">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M2 19 10 5l4 7m-5 7 8-12 6 12H2"
                fill="none"
                stroke="#00b97e"
                stroke-width="2.3"
                stroke-linecap="round"
                stroke-linejoin="round"
              /></svg
            >Nuxt 4
          </button>
        </div>
      </div>
      <div class="quick-example" v-if="example">
        <div class="lab-filebar">
          <span class="lab-file"
            ><svg aria-hidden="true" viewBox="0 0 24 22">
              <path fill="#42b883" d="M0 1h5l7 12 7-12h5L12 22z" />
              <path fill="#35495e" d="M5 1h4.4L12 5.5 14.6 1H19l-7 12z" /></svg
            >{{ appFile(framework) }}</span
          >
          <CopyLabel
            :value="example"
            :label="t('复制代码', 'Copy code')"
            :context="appFile(framework)"
          />
        </div>
        <pre tabindex="0" class="lab-syntax"><code v-html="highlighted"></code></pre>
      </div>
      <p v-else-if="failed" class="quick-note">
        {{ t('请在上方重试加载示例。', 'Retry loading the demo above.') }}
      </p>
      <p v-else role="status" class="quick-note">{{ t('正在准备示例…', 'Preparing example…') }}</p>
    </div>
  </section>
</template>

<style scoped>
.quick {
  margin-top: 28px;
  scroll-margin-top: calc(var(--head) + 16px);
}
.quick-heading,
.quick-methods,
.quick-env,
.quick-heading button,
.quick-heading h3,
.quick-switch,
.quick-command,
.quick-note a {
  display: flex;
  align-items: center;
}
.quick-heading {
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.quick-heading :is(button, svg) {
  flex: none;
}
.quick-heading button {
  gap: 7px;
  color: var(--lab-muted);
  font-size: 13px;
  border-radius: 8px;
  justify-content: center;
  font-weight: 500;
  min-height: 32px;
  padding: 0 12px;
  transition:
    background 0.16s,
    color 0.16s;
}
.quick-heading button:hover {
  color: var(--ink);
}
.quick-heading button svg {
  width: 15px;
  height: 15px;
}
.quick-heading h2 {
  font-size: 22px;
  letter-spacing: -0.035em;
  font-weight: 660;
}
.quick-heading h3 {
  font-size: 15px;
  font-weight: 610;
  gap: 9px;
  letter-spacing: -0.015em;
}
.quick-heading h3 span {
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
  flex: none;
  background: var(--tray);
  font: 550 12px var(--font-mono);
  border: 1px solid var(--line);
  border-radius: 50%;
}
.quick-step {
  margin-top: 19px;
}
.quick-step + .quick-step {
  margin-top: 21px;
}
.quick-methods {
  padding: 3px;
  border-radius: 12px;
  gap: 2px;
  background: var(--tray);
  border: 1px solid var(--line);
}
.quick-methods button[aria-pressed='true'] {
  color: var(--ink);
  background: var(--surface);
  box-shadow:
    0 0 0 1px #00000008,
    0 1px 4px #0001;
  font-weight: 610;
}
.quick-env {
  gap: 4px;
}
.quick-env button {
  min-height: 29px;
  padding-inline: 9px;
}
.quick-env button[aria-pressed='true'] {
  background: var(--tray);
  box-shadow: 0 0 0 1px var(--line);
  color: var(--ink);
  font-weight: 600;
}
.quick-switch {
  gap: 8px;
  color: var(--lab-muted);
  font-size: 12.5px;
  position: relative;
  cursor: pointer;
  min-height: 30px;
  user-select: none;
}
.quick-switch input {
  position: absolute;
  inset: 0 auto 0 0;
  width: 30px;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.quick-switch i {
  width: 30px;
  height: 18px;
  border-radius: 14px;
  background: color-mix(in srgb, var(--ink) 36%, var(--paper));
  transition: background 0.2s;
}
.quick-switch i:before {
  content: '';
  display: block;
  border-radius: 50%;
  margin: 2px;
  width: 14px;
  height: 14px;
  background: white;
  box-shadow: 0 1px 3px #0003;
  transition: transform 0.2s;
}
.quick-switch input:checked + i {
  background: #0a986e;
}
.quick-switch input:checked + i:before {
  transform: translateX(12px);
}
.quick-switch input:focus-visible + i {
  outline: 2px solid var(--lab-accent);
  outline-offset: 3px;
}
.quick-command,
.quick-example {
  position: relative;
  margin-top: 10px;
  border-radius: 13px;
  border: 1px solid var(--line-dark);
  background: color-mix(in srgb, var(--surface), var(--tray) 60%);
}
.quick-command {
  padding: 10px 10px 10px 17px;
  gap: 11px;
  min-height: 54px;
}
.quick-command > span,
.quick-command code b {
  color: var(--lab-accent);
  font-weight: 570;
}
.quick-command > span {
  font: 600 14px/1.65 var(--font-mono);
  user-select: none;
}
.quick-command code {
  font: 460 13px/1.75 var(--font-mono);
  overflow-wrap: anywhere;
  flex: 1;
  min-width: 0;
  letter-spacing: -0.018em;
}
.quick-command :deep(.cu-copy) {
  flex: none;
}
.quick-example pre {
  padding: 16px 18px;
  overflow: auto;
  max-height: 376px;
  tab-size: 2;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font: 450 13px/1.78 var(--font-mono);
  scrollbar-width: thin;
  border: 0;
  border-radius: 0 0 12px 12px;
}
.quick-example :deep(.cu-copy button) {
  width: auto;
  display: flex;
  gap: 6px;
  padding: 0 6px;
  font-size: 12px;
  color: var(--lab-muted);
}
.quick :deep(.cu-copy textarea) {
  max-width: min(360px, calc(100vw - 95px));
}
.quick .lab-detail-row {
  margin: 8px 0 0;
  gap: 5px 16px;
  flex-wrap: wrap;
  align-items: baseline;
}
.quick .lab-detail-row button {
  font-size: 12px;
  min-height: 24px;
  gap: 4px;
  white-space: nowrap;
}
.quick-note,
.quick-help {
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--lab-muted);
}
.quick-note a {
  display: inline-flex;
  color: var(--lab-accent);
  gap: 3px;
}
.quick-note a:hover {
  text-decoration: underline;
}
.download {
  margin: 6px 0;
}
.quick-help {
  margin-top: 7px;
}
.quick-help summary {
  cursor: pointer;
  color: var(--lab-accent);
}
.quick-help > p,
.quick-help > .snippet {
  margin-top: 9px;
}
@media (max-width: 670px) {
  .quick {
    margin-top: 21px;
  }
  .quick-heading {
    gap: 7px;
  }
  .quick-heading h2 {
    font-size: 19px;
  }
  .quick-heading h3 {
    font-size: 14px;
    gap: 7px;
  }
  .quick-heading h3 span {
    height: 20px;
    width: 20px;
    font-size: 11px;
  }
  .quick-heading button {
    font-size: 12px;
    padding-inline: 8px;
    gap: 5px;
  }
  .quick-step,
  .quick-step + .quick-step {
    margin-top: 15px;
  }
  .quick-switch {
    font-size: 12px;
  }
  .quick-command {
    gap: 7px;
    padding: 10px 7px 10px 11px;
    align-items: start;
  }
  .quick-command .tool:has(+ .host) {
    display: block;
  }
  .quick-command .host,
  .quick-command .file {
    display: inline-block;
    max-width: 100%;
    vertical-align: top;
  }
  .quick-command code {
    font-size: 12px;
    letter-spacing: -0.024em;
  }
  .quick-command > span {
    font-size: 12px;
  }
  .quick-command :deep(.cu-copy) {
    align-self: center;
  }
  .quick-note,
  .quick .lab-detail-row button {
    font-size: 12px;
  }
  .quick .lab-detail-row {
    align-items: center;
  }
  .quick .lab-detail-row button {
    margin-left: auto;
  }
  .quick .lab-detail-row {
    gap: 0 9px;
  }
  .quick-example pre {
    font-size: 12px;
    padding: 13px 12px;
  }
  .quick-example :deep(:is(.hljs-string, .hljs-attr)) {
    display: inline-block;
    max-width: 100%;
    vertical-align: top;
  }
}
@media (max-width: 359px) {
  .quick-methods button svg {
    display: none;
  }
  .quick-heading button {
    padding-inline: 6px;
  }
  .quick-heading h2 {
    font-size: 17px;
  }
  .quick-command code {
    font-size: 11.5px;
  }
}
</style>
