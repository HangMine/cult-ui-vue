<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Check, Copy, Download, RefreshCcw, ArrowUpRight } from '@lucide/vue'
import { CopyButton } from 'cult-ui-vue'
import { english, t } from './catalog'
import {
  canDownload,
  distributionUrl,
  downloadDocument,
  offline,
  readDocument,
  refreshDownloads,
} from './distribution'
import { documentPath } from './seo'

const props = defineProps<{ id?: string; compact?: boolean; guide?: boolean }>()
const path = computed(() =>
  props.guide ? (english.value ? 'mcp.md' : 'zh/mcp.md') : documentPath(props.id, english.value),
)
const name = computed(() => path.value.split('/').at(-1))
const label = computed(() =>
  props.guide
    ? t('复制 MCP 指南', 'Copy MCP guide')
    : props.id
      ? t('复制 Markdown', 'Copy Markdown')
      : t('复制索引', 'Copy index'),
)
const ready = computed(() => canDownload('llms.txt'))
const text = ref('')
const failed = ref(false)
const attempt = ref(0)

// Prepare the text before the gesture. Safari requires clipboard writes to
// begin inside the click handler, including when the document is offline.
watch(
  [path, ready, attempt],
  async ([file, available], _, cleanup) => {
    text.value = ''
    failed.value = false
    if (!available) return
    const request = new AbortController()
    cleanup(() => request.abort())
    try {
      const content = await readDocument(file, request.signal)
      if (!request.signal.aborted) text.value = content
    } catch {
      if (!request.signal.aborted) failed.value = true
    }
  },
  { immediate: true },
)
</script>

<template>
  <div class="lab-doc-file" :class="{ 'lab-doc-compact': compact }">
    <template v-if="!ready">
      <template v-if="!compact">
        <p>
          {{
            t(
              '运行 pnpm build:registry 生成文档，再刷新。',
              'Run pnpm build:registry to generate the docs, then refresh.',
            )
          }}
        </p>
        <button class="lab-doc-action" @click="refreshDownloads">{{ t('刷新', 'Refresh') }}</button>
      </template>
    </template>
    <template v-else>
      <template v-if="!compact">
        <a
          v-if="!offline"
          :href="distributionUrl(path)"
          target="_blank"
          rel="noreferrer"
          class="lab-doc-url"
        >
          {{ name }}<ArrowUpRight :size="14" />
        </a>
        <span v-else class="lab-doc-url">{{ name }}</span>
      </template>
      <button v-if="failed" type="button" class="lab-doc-action" @click="attempt++">
        <RefreshCcw :size="14" />{{ t('重试加载文档', 'Retry loading docs') }}
      </button>
      <CopyButton v-else-if="text" :value="text" :tooltip="label" v-slot="{ copied }">
        <Check v-if="copied" :size="15" /><Copy v-else :size="15" />
        {{ copied ? t('已复制', 'Copied') : label }}
      </CopyButton>
      <button v-else disabled type="button" class="lab-doc-action" aria-busy="true">
        <Copy :size="15" />{{ label }}
      </button>
      <button
        v-if="!compact && text"
        type="button"
        class="lab-doc-action"
        :aria-label="t('下载 ', 'Download ') + name"
        @click="downloadDocument(text, path)"
      >
        <Download :size="15" />{{ t('下载', 'Download') }}
      </button>
    </template>
  </div>
</template>
