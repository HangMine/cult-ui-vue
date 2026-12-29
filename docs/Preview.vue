<script setup lang="ts">
import {
  onErrorCaptured,
  ref,
  computed,
  defineAsyncComponent,
  onMounted,
  onBeforeUnmount,
  useTemplateRef,
  type Component,
} from 'vue'
import { english, t, type Entry } from './catalog'
import { metrics } from './growth'
import { observePreview } from './growth/preview'
const demos = import.meta.glob<{ default: Component }>('../examples/*.vue')
const props = defineProps<{ item: Entry; compact?: boolean; immediate?: boolean }>()
const box = useTemplateRef('box')
const frame = useTemplateRef('frame')
const active = ref(!props.compact || props.immediate)
const error = ref('')
const width = ref(300)
let intersection: IntersectionObserver | undefined
let resize: ResizeObserver | undefined
let frameId = 0
let interactions: ReturnType<typeof observePreview>
function rendered() {
  interactions?.rendered()
}
const demo = computed(() =>
  defineAsyncComponent({
    loader: async () => {
      const load = demos['../examples/' + props.item.id + '.vue']
      if (!load) throw new Error('Missing example ' + props.item.id)
      return (await load()).default
    },
    timeout: 30000,
  }),
)
const large: Record<string, number> = {
  'feature-sticky-section': 1080,
  'marketing-hero-analytics': 1130,
  'hero-heatmap': 930,
  'hero-dithering': 930,
  'hero-liquid-metal': 930,
  'hero-static-radial-gradient': 930,
  'hero-color-panel': 930,
  'gradient-button-group': 455,
  'dynamic-island': 405,
  'apple-keyboard': 800,
  'apple-pro-display-xdr': 740,
  'direction-aware-tabs': 360,
  'feature-carousel': 700,
  'kanban-board': 880,
  'grid-beam': 610,
  lightboard: 520,
  'marketing-feature-code': 910,
  'mock-browser-window': 580,
  'mac-screen': 490,
  'terminal-animation': 600,
  'code-block': 490,
  'analytics-chart': 575,
  'three-d-carousel': 540,
  'agent-suggest-card-stack': 445,
  'halo-search': 390,
  'prompt-composer': 460,
  globe: 380,
  'loading-carousel': 430,
  'tweet-grid': 800,
  'illustration-card-grid': 800,
  'globe-wireframe': 500,
  'wizard-expandable': 470,
  'toolbar-expandable': 450,
  onboarding: 500,
  'collab-toolbar': 490,
  dock: 530,
  'sortable-list': 400,
  'prompt-library': 405,
  'ai-instructions': 405,
  'color-picker': 300,
  'feature-voting': 420,
  'vote-tally': 420,
  'halo-dropzone': 415,
}
const natural = ref(1)
const desired = computed(
  () =>
    large[props.item.id] ??
    (props.item.group === 'Landing Pages'
      ? 900
      : props.item.group === 'Illustrations'
        ? 500
        : props.item.group === 'Backgrounds & Effects'
          ? 420
          : 320),
)
const fit = computed(() => {
  if (!props.compact) return {}
  const design = Math.max(desired.value, width.value - 32)
  const ratio = Math.min(
    1,
    (width.value - 26) / design,
    ((box.value?.clientHeight || 216) * 0.86) / Math.max(1, natural.value),
  )
  return { width: design + 'px', transform: 'scale(' + Math.max(0.08, ratio) + ')' }
})
onErrorCaptured((e) => {
  error.value = e instanceof Error ? e.message : String(e)
  console.error(e)
  return false
})
onMounted(() => {
  if (!box.value) return
  if (props.compact && typeof IntersectionObserver !== 'undefined') {
    intersection = new IntersectionObserver(
      (entries) => {
        active.value = entries.some((e) => e.isIntersecting)
      },
      { rootMargin: '420px' },
    )
    intersection.observe(box.value)
  } else active.value = true
  if (!props.compact) {
    if (metrics) interactions = observePreview(box.value, props.item.id)
    return
  }
  const measure = () => {
    width.value = box.value?.clientWidth || 300
    natural.value = frame.value?.offsetHeight || 1
  }
  measure()
  resize = new ResizeObserver(() => {
    cancelAnimationFrame(frameId)
    frameId = requestAnimationFrame(measure)
  })
  resize.observe(box.value)
  if (frame.value) resize.observe(frame.value)
})
onBeforeUnmount(() => {
  interactions?.dispose()
  if (frameId) cancelAnimationFrame(frameId)
  resize?.disconnect()
  intersection?.disconnect()
})
</script>
<template>
  <div ref="box" class="lab-preview" :class="{ 'lab-compact': compact }" :data-preview="item.id">
    <div class="lab-preview-inner" ref="frame" :style="fit" :inert="compact">
      <div v-if="error" role="alert" class="lab-error">{{ error }}</div>
      <Suspense v-else-if="active">
        <component
          :is="demo"
          :key="item.id"
          v-bind="
            item.id === 'lightboard'
              ? { compact, language: english ? 'en' : 'zh', onTextRendered: rendered }
              : {}
          "
        />
        <template #fallback
          ><span class="lab-loading">{{ t('正在加载', 'Loading') }}</span></template
        >
      </Suspense>
    </div>
  </div>
</template>
