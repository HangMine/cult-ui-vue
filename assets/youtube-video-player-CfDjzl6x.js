var e=`<script lang="ts">
export { YouTubePlayerControls } from '../shared/video-controls'
<\/script>
<script setup lang="ts">
import { computed, ref, watch, onMounted, onBeforeUnmount, useTemplateRef, nextTick } from 'vue'
import { Play } from '@lucide/vue'
import { youtubeId } from '../shared/video'
import { YouTubePlayerControls } from '../shared/video-controls'
const p = withDefaults(
  defineProps<{
    videoId: string
    title?: string
    defaultExpanded?: boolean
    customThumbnail?: string
    className?: string
    containerClassName?: string
    expandedClassName?: string
    thumbnailClassName?: string
    thumbnailImageClassName?: string
    playButtonClassName?: string
    playIconClassName?: string
    titleClassName?: string
    controlsClassName?: string
    expandButtonClassName?: string
    backdropClassName?: string
    playerClassName?: string
  }>(),
  { title: 'YouTube video' },
)
const emit = defineEmits<{
  play: [id: string]
  expandChange: [expanded: boolean]
  invalidId: [id: string]
}>()
const container = useTemplateRef('container'),
  expanded = ref(false),
  playing = ref(false),
  hovered = ref(false)
const id = computed(() => youtubeId(p.videoId))
const poster = computed(
  () => p.customThumbnail || (id.value ? 'https://i.ytimg.com/vi/' + id.value + '/hqdefault.jpg' : ''),
)
const url = computed(() =>
  id.value
    ? 'https://www.youtube-nocookie.com/embed/' + id.value + '?autoplay=1&rel=0&playsinline=1'
    : '',
)
watch(
  () => p.videoId,
  () => (playing.value = false),
)
function play() {
  if (!id.value && p.videoId) {
    emit('invalidId', p.videoId)
    return
  }
  playing.value = true
  emit('play', id.value)
}
async function toggle() {
  const el = container.value
  if (!el) return
  const old = document.activeElement
  if (el.open) el.close()
  if (!expanded.value) el.showModal()
  else el.show()
  expanded.value = !expanded.value
  emit('expandChange', expanded.value)
  await nextTick()
  if (old instanceof HTMLElement && el.contains(old)) old.focus({ preventScroll: true })
}
function outside(e: MouseEvent) {
  if (!expanded.value || e.target !== container.value || !container.value) return
  const b = container.value.getBoundingClientRect()
  if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
    void toggle()
}
onMounted(() => {
  if (p.defaultExpanded) void toggle()
})
onBeforeUnmount(() => {
  if (expanded.value) container.value?.close()
})
defineExpose({ play, toggle, expanded, playing })
<\/script>
<template>
  <div class="cu-youtube" :class="className">
    <dialog
      open
      ref="container"
      class="cu-youtube-dialog"
      :aria-label="title"
      :class="[containerClassName, expanded && expandedClassName, expanded && backdropClassName]"
      @cancel.prevent="toggle"
      @mousedown="outside"
      @pointerenter="hovered = true"
      @pointerleave="hovered = false"
    >
      <button
        v-if="!playing"
        type="button"
        class="cu-youtube-thumb"
        :class="thumbnailClassName"
        :aria-label="'Play ' + title"
        @click="play"
      >
        <img v-if="poster" :src="poster" alt="" :class="thumbnailImageClassName" />
        <span class="cu-youtube-play" :class="playButtonClassName"
          ><Play :class="playIconClassName" :size="23" fill="currentColor"
        /></span>
        <strong :class="titleClassName">{{ title }}</strong>
      </button>
      <slot v-else name="player" :video-id="id" :url="url" :expanded="expanded">
        <iframe
          v-if="url"
          :title="title"
          :src="url"
          :class="playerClassName"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowfullscreen
          referrerpolicy="strict-origin-when-cross-origin"
        />
        <span v-else role="status">Invalid video ID</span>
      </slot>
      <YouTubePlayerControls
        :video-id="id"
        :is-hovered="hovered"
        :expanded="expanded"
        :playing="playing"
        :controls-class-name="controlsClassName"
        :expand-button-class-name="expandButtonClassName"
        @toggle-expand="toggle"
      />
    </dialog>
  </div>
</template>
`;export{e as default};