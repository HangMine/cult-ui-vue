var e=`<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { Pause, Play } from '@lucide/vue'
import { useReducedMotion, useVisible } from '../shared/motion'
const props = withDefaults(
  defineProps<{
    variant?: 'light' | 'dark' | 'none'
    type?: 'image' | 'video'
    src: string
    alt?: string
    poster?: string
    loop?: boolean
    autoPlay?: boolean
  }>(),
  { variant: 'light', type: 'image', alt: '', loop: false, autoPlay: true },
)
const emit = defineEmits<{ play: []; pause: []; ended: []; error: [reason: unknown] }>()
const root = ref<HTMLElement | null>(null),
  video = ref<HTMLVideoElement | null>(null)
const visible = useVisible(root),
  reduced = useReducedMotion()
const playing = ref(false),
  choice = ref<boolean>()
watch(
  () => [props.src, props.type],
  () => {
    choice.value = undefined
    playing.value = false
  },
)
watch(reduced, (stop) => {
  if (stop) choice.value = false
})
watch(
  [video, visible, reduced, choice, () => props.autoPlay, () => props.src],
  async ([el, show, reduce, manual, auto], _, cleanup) => {
    if (!el) return
    let current = true
    cleanup(() => {
      current = false
    })
    if (!show || !(manual ?? (auto && !reduce))) {
      el.pause()
      return
    }
    await nextTick()
    if (!current) return
    try {
      el.muted = true
      await el.play()
    } catch (e) {
      if (current) {
        playing.value = false
        emit('error', e)
      }
    }
  },
  { flush: 'post' },
)
async function toggle() {
  const el = video.value
  if (!el) return
  if (!el.paused) {
    choice.value = false
    el.pause()
    return
  }
  if (choice.value)
    try {
      await el.play()
    } catch (e) {
      emit('error', e)
    }
  else choice.value = true
}
defineExpose({ video, toggle })
function onPlay() {
  playing.value = true
  emit('play')
}
function onPause() {
  playing.value = false
  emit('pause')
}
function onEnded() {
  choice.value = false
  playing.value = false
  emit('ended')
}
<\/script>
<template>
  <div ref="root" class="cu-media-backdrop" :data-overlay="variant">
    <video
      v-if="type === 'video'"
      ref="video"
      muted
      playsinline
      :loop="loop"
      :src="src"
      :poster="poster"
      aria-hidden="true"
      preload="metadata"
      @play="onPlay"
      @pause="onPause"
      @ended="onEnded"
      @error="emit('error', $event)"
    />
    <img v-else :src="src" :alt="alt" loading="eager" @error="emit('error', $event)" />
    <div v-if="$slots.default" class="cu-media-content"><slot /></div>
    <button
      v-if="type === 'video'"
      class="cu-media-toggle"
      type="button"
      :aria-label="playing ? 'Pause video' : 'Play video'"
      @click="toggle"
    >
      <component :is="playing ? Pause : Play" :size="14" />{{ playing ? 'Pause' : 'Play' }}
    </button>
  </div>
</template>
`;export{e as default};