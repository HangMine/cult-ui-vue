<script setup lang="ts">
import sdk from '@stackblitz/sdk'
import { computed, ref } from 'vue'
import { ArrowUpRight, Download, LoaderCircle, Zap } from '@lucide/vue'
import { english, dark, t } from './catalog'
import { downloadProject, offline } from './distribution'
import { playground } from './playground'
import { metrics } from './growth'
import type { PreparedDemo } from './demo'

const props = defineProps<{ demo?: PreparedDemo }>()
const emit = defineEmits<{ error: [kind?: 'download' | 'online'] }>()
const failed = ref(false)
const busy = ref(false)
const local = computed(() => offline || failed.value)
const label = computed(() =>
  local.value
    ? t('下载 Vite 示例工程 ZIP', 'Download Vite project ZIP')
    : t('在线运行（StackBlitz）', 'Run in StackBlitz'),
)
async function run(event: MouseEvent) {
  if (!props.demo || busy.value) return
  emit('error')
  try {
    const project = playground(props.demo, english.value ? 'en' : 'zh')
    if (!local.value) {
      // Stay in the click handler so the browser can open a new tab. Only
      // registry source is sent, never edits or file inputs from the preview.
      sdk.openProject(project, {
        newWindow: true,
        openFile: 'src/App.vue',
        theme: dark.value ? 'dark' : 'light',
      })
      if (event.isTrusted) metrics?.track('stackblitz_open', props.demo.item.id)
    } else {
      busy.value = true
      await downloadProject(project.files, props.demo.item.id + '-vite.zip')
    }
  } catch {
    emit('error', local.value ? 'download' : 'online')
    failed.value = true
  } finally {
    busy.value = false
  }
}
</script>
<template>
  <button
    class="lab-run"
    :title="label"
    :aria-label="label"
    :disabled="!demo || busy"
    :aria-busy="!demo || busy"
    @click="run"
  >
    <LoaderCircle v-if="!demo || busy" class="lab-spin" :size="15" />
    <Download v-else-if="local" :size="15" />
    <Zap v-else :size="15" fill="currentColor" />
    <template v-if="local">ZIP</template>
    <template v-else
      ><span
        ><span class="run-long">{{ t('在线', '') }}</span
        >{{ t('运行', 'Run') }}</span
      ><ArrowUpRight class="run-long" :size="13"
    /></template>
  </button>
</template>

<style scoped>
.lab-run {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: var(--ink);
  color: var(--paper);
  border-radius: 10px;
  min-height: 34px;
  padding: 0 11px;
  font-size: 12.5px;
  font-weight: 570;
  white-space: nowrap;
  transition:
    box-shadow 0.18s,
    transform 0.18s;
}
.lab-run:enabled:hover {
  transform: translateY(-1px);
  box-shadow: 0 3px 8px #0927192a;
}
.lab-run:disabled {
  opacity: 0.6;
}
.lab-run svg:first-child {
  color: color-mix(in srgb, var(--mint) 65%, var(--paper));
}
:global(.dark .lab-run svg:first-child) {
  color: #06654b;
}
.lab-spin {
  animation: spin 1s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 670px) {
  .lab-run {
    gap: 4px;
    border-radius: 9px;
    padding: 0 9px;
    min-height: 34px;
    font-size: 12px;
  }
  .run-long {
    display: none;
  }
}
@media (max-width: 379px) {
  .lab-run {
    padding-inline: 7px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .lab-spin {
    animation: none;
  }
  .lab-run {
    transition: none;
  }
}
</style>
