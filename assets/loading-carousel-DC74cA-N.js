var e=`<script lang="ts">
export interface Tip {
  text: string
  image: string
  url?: string
}
<\/script>
<script setup lang="ts">
import { ref, useTemplateRef, computed, onMounted, watch } from 'vue'
import { ChevronLeft, ChevronRight, Pause, Play, ArrowUpRight } from '@lucide/vue'
import { useSlides } from '../shared/slides'
import { landscapes } from '../shared/scenery'
const p = withDefaults(
  defineProps<{
    tips?: Tip[]
    className?: string
    autoplayInterval?: number
    showNavigation?: boolean
    showIndicators?: boolean
    showProgress?: boolean
    aspectRatio?: 'video' | 'square' | 'wide'
    textPosition?: 'top' | 'bottom'
    backgroundTips?: boolean
    backgroundGradient?: boolean
    shuffleTips?: boolean
  }>(),
  {
    autoplayInterval: 4500,
    showIndicators: true,
    showProgress: true,
    aspectRatio: 'video',
    textPosition: 'bottom',
    tips: () =>
      [
        'Use the arrow keys to browse.',
        'Pause the carousel to read a tip.',
        'Make a copy before experimenting.',
        'Add your own photos and links.',
      ].map((text, i) => ({ text, image: landscapes[i]! })),
  },
)
const emit = defineEmits<{ tipChange: [index: number] }>()
const root = useTemplateRef('root')
const shuffled = ref<Tip[]>()
function shuffle() {
  if (!p.shuffleTips) {
    shuffled.value = undefined
    return
  }
  const copy = [...p.tips]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j]!, copy[i]!]
  }
  shuffled.value = copy
}
onMounted(() => {
  shuffle()
  watch([() => p.tips, () => p.shuffleTips], shuffle, { deep: true })
})
const slides = computed(() => shuffled.value ?? p.tips)
const { go, index, step, events, paused, running, reduced } = useSlides(
  root,
  () => slides.value.length,
  () => p.autoplayInterval,
  (i) => emit('tipChange', i),
)
const tip = computed(() => slides.value[index.value])
defineExpose({ go, step, paused })
<\/script>
<template>
  <div
    ref="root"
    class="cu-tips"
    :class="className"
    :data-overlay="backgroundTips"
    :data-position="textPosition"
    role="region"
    aria-roledescription="carousel"
    aria-label="Tips"
    v-on="events"
  >
    <template v-if="tip">
      <div
        class="cu-tip-image"
        :style="{ aspectRatio: { video: '16 / 9', square: '1', wide: '21 / 9' }[aspectRatio] }"
      >
        <Transition name="cu-photo-fade"
          ><img :key="tip.image" :src="tip.image" alt="" draggable="false"
        /></Transition>
        <div v-if="backgroundGradient || backgroundTips" class="cu-tip-gradient" />
      </div>
      <div class="cu-tips-footer">
        <div class="cu-tips-text" :aria-live="running ? 'off' : 'polite'">
          <slot :tip="tip" :index="index">
            <a v-if="tip.url" :href="tip.url" rel="noreferrer" target="_blank"
              >{{ tip.text }} <ArrowUpRight :size="13" /></a
            ><span v-else>{{ tip.text }}</span>
          </slot>
        </div>
        <div class="cu-tips-controls" v-if="slides.length > 1">
          <button
            v-if="showNavigation"
            type="button"
            class="cu-icon-btn"
            aria-label="Previous tip"
            @click="step(-1)"
          >
            <ChevronLeft :size="16" />
          </button>
          <div class="cu-tip-pips" v-if="showIndicators">
            <button
              v-for="(_, i) in slides"
              :key="i"
              :aria-pressed="i === index"
              :aria-label="'Show tip ' + (i + 1)"
              type="button"
              @click="go(i)"
            />
          </div>
          <button
            v-if="autoplayInterval > 0 && !reduced"
            class="cu-icon-btn"
            :aria-label="paused ? 'Resume rotation' : 'Pause rotation'"
            type="button"
            @click="paused = !paused"
          >
            <component :is="paused ? Play : Pause" :size="14" />
          </button>
          <button
            v-if="showNavigation"
            class="cu-icon-btn"
            type="button"
            aria-label="Next tip"
            @click="step(1)"
          >
            <ChevronRight :size="16" />
          </button>
        </div>
      </div>
      <div
        v-if="showProgress && running"
        class="cu-tip-progress"
        :key="index"
        :style="{ animationDuration: autoplayInterval + 'ms' }"
      />
    </template>
    <slot v-else name="empty" />
  </div>
</template>
`;export{e as default};