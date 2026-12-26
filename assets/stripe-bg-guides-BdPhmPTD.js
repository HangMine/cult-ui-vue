var e=`<script setup lang="ts">
import { computed, useTemplateRef, watch, ref } from 'vue'
import { useElementSize } from '@vueuse/core'
import { useReducedMotion, useVisible } from '../shared/motion'
const p = withDefaults(
  defineProps<{
    columnCount?: number
    className?: string
    solidLines?: number[]
    animated?: boolean
    animationDuration?: number
    animationDelay?: number
    glowColor?: string
    glowSize?: string
    glowOpacity?: number
    randomize?: boolean
    randomInterval?: number
    direction?: 'top-to-bottom' | 'bottom-to-top' | 'both' | 'random'
    easing?: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'spring'
    responsive?: boolean
    minColumnWidth?: string
    maxActiveColumns?: number
    darkMode?: boolean
    contained?: boolean
  }>(),
  {
    columnCount: 4,
    solidLines: () => [],
    animated: true,
    animationDuration: 62,
    animationDelay: 0.8,
    glowColor: '#85d7a0',
    glowSize: '10vh',
    glowOpacity: 0.4,
    randomize: true,
    randomInterval: 9000,
    direction: 'both',
    easing: 'spring',
    minColumnWidth: '4rem',
    maxActiveColumns: 3,
  },
)
const root = useTemplateRef('root'),
  measure = useTemplateRef('measure')
const visible = useVisible(root),
  reduced = useReducedMotion()
const { width } = useElementSize(root),
  col = useElementSize(measure)
const count = computed(() =>
  Math.max(
    1,
    Math.min(
      120,
      Math.floor(p.responsive && col.width.value ? width.value / col.width.value : p.columnCount),
    ),
  ),
)
const active = ref<number[]>([]),
  reversed = ref<number[]>([])
const timings = {
  linear: 'linear',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
  spring: 'cubic-bezier(.25,.7,.22,1)',
}
function choose() {
  const all = Array.from({ length: count.value }, (_, i) => i + 1)
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[all[i], all[j]] = [all[j]!, all[i]!]
  }
  active.value = all.slice(0, Math.max(0, p.maxActiveColumns))
  reversed.value = all.filter(() => Math.random() < 0.5)
}
watch(
  [
    visible,
    count,
    () => p.randomize,
    () => p.randomInterval,
    () => p.maxActiveColumns,
    reduced,
    () => p.animated,
  ],
  ([view], _, clear) => {
    if (!view || !p.animated || reduced.value) return
    choose()
    if (p.randomize) {
      const id = setInterval(choose, Math.max(100, p.randomInterval))
      clear(() => clearInterval(id))
    }
  },
  { immediate: true },
)
function direction(i: number) {
  if (p.direction === 'both') return 'alternate'
  if (p.direction === 'bottom-to-top' || (p.direction === 'random' && reversed.value.includes(i)))
    return 'reverse'
  return 'normal'
}
<\/script>
<template>
  <div
    ref="root"
    aria-hidden="true"
    class="cu-guides"
    :class="className"
    :data-dark="darkMode"
    :style="{ position: contained ? 'absolute' : 'fixed', zIndex: contained ? 0 : -1 }"
  >
    <span
      ref="measure"
      style="position: absolute; visibility: hidden"
      :style="{ width: minColumnWidth }"
    />
    <div v-for="i in count" :key="i" class="cu-guide" :data-solid="solidLines.includes(i)">
      <i
        v-if="animated && (!randomize || active.includes(i))"
        :style="{
          height: glowSize,
          opacity: glowOpacity,
          '--guide-light': glowColor,
          animationDuration: animationDuration + 's',
          animationDelay: (i - 1) * animationDelay + 's',
          animationDirection: direction(i),
          animationTimingFunction: timings[easing],
        }"
      />
    </div>
  </div>
</template>
`;export{e as default};