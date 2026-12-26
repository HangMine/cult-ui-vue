var e=`<script setup lang="ts">
import { ref, computed, useTemplateRef, watch } from 'vue'
import { useFrame, useReducedMotion } from '../shared/motion'
import { splitGraphemes } from '../shared/text'
const p = withDefaults(
  defineProps<{
    delay?: number
    texts?: string[]
    baseText?: string
    duration?: number
    hold?: number
    loop?: boolean
  }>(),
  { delay: 0, texts: () => [], baseText: '', duration: 1, hold: 1, loop: true },
)
const emit = defineEmits<{ change: [index: number]; complete: [] }>()
const base = computed(() => splitGraphemes(p.baseText)),
  phrases = computed(() => p.texts.map(splitGraphemes))
const root = useTemplateRef('root'),
  reduced = useReducedMotion(),
  finished = ref(false),
  index = ref(0)
const content = ref('')
let elapsed = 0
watch([base, phrases, () => p.delay], () => {
  finished.value = false
  elapsed = 0
  index.value = 0
  content.value = ''
})
function complete() {
  if (!finished.value) {
    finished.value = true
    emit('complete')
  }
}
function draw(_t: number, delta: number) {
  if (finished.value || reduced.value) return
  elapsed += delta / 1000
  const t = elapsed - p.delay,
    duration = Math.max(0.04, p.duration)
  if (t < 0) return
  const pre = base.value.length ? duration : 0
  if (t < pre) {
    content.value = base.value.slice(0, Math.round((base.value.length * t) / duration)).join('')
    return
  }
  if (!phrases.value.length) {
    content.value = p.baseText
    complete()
    return
  }
  const span = duration * 2 + Math.max(0, p.hold),
    round = Math.floor((t - pre) / span),
    time = (t - pre) % span
  const next = round % phrases.value.length
  if (next !== index.value) {
    index.value = next
    emit('change', next)
  }
  const done = !p.loop && round >= phrases.value.length - 1 && time >= duration
  const chars = phrases.value[next] ?? []
  const ratio = done ? 1 : Math.min(1, time / duration, (span - time) / duration)
  content.value = p.baseText + chars.slice(0, Math.round(chars.length * ratio)).join('')
  if (done) complete()
}
useFrame(root, draw, () => !finished.value)
<\/script>
<template>
  <span ref="root" class="cu-typewriter"
    ><span class="cu-sr-only">{{ baseText }}{{ p.texts[index] }}</span
    ><span aria-hidden="true">{{ reduced ? baseText + (p.texts[0] || '') : content }}</span
    ><i class="cu-cursor" aria-hidden="true"
  /></span>
</template>
`;export{e as default};