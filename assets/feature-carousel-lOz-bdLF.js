var e=`<script lang="ts">
export interface FeatureImageSet {
  step1light1: string
  step1light2: string
  step2light1: string
  step2light2: string
  step3light: string
  step4light: string
  step1dark1?: string
  step1dark2?: string
  step2dark1?: string
  step2dark2?: string
  step3dark?: string
  step4dark?: string
  alt: string
}
export interface FeatureStep {
  name: string
  title: string
  description: string
}
<\/script>
<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { Check, Play, Pause } from '@lucide/vue'
import { useSlides } from '../shared/slides'
const props = withDefaults(
  defineProps<{
    title: string
    description: string
    image: FeatureImageSet
    bgClass?: string
    step1img1Class?: string
    step1img2Class?: string
    step2img1Class?: string
    step2img2Class?: string
    step3imgClass?: string
    step4imgClass?: string
    steps?: FeatureStep[]
    interval?: number
    autoPlay?: boolean
  }>(),
  { interval: 3000, autoPlay: true },
)
const emit = defineEmits<{ change: [step: number] }>()
const root = ref<HTMLElement | null>(null)
const { index, paused, running, reduced, go, step, events } = useSlides(
  root,
  () => 4,
  () => (props.autoPlay ? props.interval : 0),
  (i) => emit('change', i),
)
const slides = computed(() => {
  const p = props.image
  return [
    [
      [p.step1light1, p.step1dark1, props.step1img1Class],
      [p.step1light2, p.step1dark2, props.step1img2Class],
    ],
    [
      [p.step2light1, p.step2dark1, props.step2img1Class],
      [p.step2light2, p.step2dark2, props.step2img2Class],
    ],
    [[p.step3light, p.step3dark, props.step3imgClass]],
    [[p.step4light, p.step4dark, props.step4imgClass]],
  ]
})
function highlight(e: PointerEvent) {
  if (!root.value || e.pointerType !== 'mouse' || reduced.value) return
  const rect = root.value.getBoundingClientRect()
  root.value.style.setProperty('--spot-x', e.clientX - rect.left + 'px')
  root.value.style.setProperty('--spot-y', e.clientY - rect.top + 'px')
}
function navigate(e: KeyboardEvent) {
  if (e.key === 'Home') go(0)
  else if (e.key === 'End') go(3)
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') events.keydown(e)
  else return
  e.preventDefault()
  nextTick(() =>
    root.value?.querySelector<HTMLButtonElement>('[aria-current=step]')?.focus({ preventScroll: true }),
  )
}
defineExpose({ go, step, index, paused })
<\/script>
<template>
  <section
    ref="root"
    :class="['cu-feature-cycle', bgClass]"
    :aria-label="title"
    aria-roledescription="carousel"
    :data-step="index + 1"
    @pointermove="highlight"
    v-on="{ ...events, keydown: navigate }"
  >
    <div class="cu-feature-caption" :aria-live="running ? 'off' : 'polite'">
      <header :key="index">
        <h2>{{ steps?.[index]?.title ?? title }}</h2>
        <p>{{ steps?.[index]?.description ?? description }}</p>
      </header>
      <button
        v-if="autoPlay && interval > 0 && !reduced"
        type="button"
        :aria-label="paused ? 'Play slides' : 'Pause slides'"
        @click="paused = !paused"
      >
        <component :is="paused ? Play : Pause" :size="15" />
      </button>
    </div>
    <Transition name="cu-step" mode="out-in">
      <div :key="index" class="cu-feature-pictures" :data-layout="index + 1">
        <slot :name="'step' + (index + 1)" :index="index" :images="slides[index]">
          <div
            v-for="([light, dark, classes], i) in slides[index]"
            :key="i"
            :class="['cu-step-image', classes]"
          >
            <img
              :class="{ 'cu-step-light': dark }"
              :alt="i === 0 ? image.alt : ''"
              :src="light"
              draggable="false"
            />
            <img
              v-if="dark"
              class="cu-step-dark"
              :alt="i === 0 ? image.alt : ''"
              :src="dark"
              draggable="false"
            />
          </div>
        </slot>
      </div>
    </Transition>
    <nav aria-label="Steps">
      <button
        v-for="i in 4"
        :key="i"
        type="button"
        :aria-current="index === i - 1 ? 'step' : undefined"
        @click="go(i - 1)"
      >
        <i aria-hidden="true"
          ><Check v-if="i - 1 < index" :size="13" /><template v-else>{{ i }}</template></i
        >
        <span>{{ steps?.[i - 1]?.name ?? 'Step ' + i }}</span>
      </button>
    </nav>
  </section>
</template>
`;export{e as default};