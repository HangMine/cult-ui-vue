var e=`<script setup lang="ts">
import { computed } from 'vue'
import { splitGraphemes } from '../shared/text'
type AnimationType =
  'fadeIn' | 'fadeInUp' | 'popIn' | 'shiftInUp' | 'rollIn' | 'whipIn' | 'whipInUp' | 'calmInUp'
const p = withDefaults(
  defineProps<{
    text: string
    type?: AnimationType
    delay?: number
    duration?: number
    as?: string
    className?: string
  }>(),
  { as: 'h2', type: 'whipInUp', delay: 0 },
)
const timings = {
  fadeIn: [0.5, 0.05],
  fadeInUp: [0.5, 0.1],
  popIn: [0.45, 0.05],
  shiftInUp: [0.55, 0.01],
  rollIn: [0.65, 0.025],
  whipIn: [0.45, 0.025],
  whipInUp: [0.75, 0.01],
  calmInUp: [0.75, 0.01],
} as const
const tokens = computed(() => {
  const [time, stagger] = timings[p.type]
  let offset = 0,
    word = 0
  return p.text.split(/(\\s+)/).map((token, index) => {
    if (index % 2) return { space: token }
    const start = ['whipIn', 'rollIn'].includes(p.type) ? word * 0.13 : offset * stagger
    const letters = splitGraphemes(token).map((letter, i) => ({
      letter,
      delay: p.delay + start + i * stagger + 's',
      duration: (p.duration ?? time) + 's',
    }))
    offset += letters.length
    word++
    return { letters }
  })
})
<\/script>
<template>
  <component
    :is="as"
    class="cu-text-animate"
    :class="className"
    :aria-label="text"
    :data-effect="type"
    :key="type + text"
    ><template v-for="(token, i) in tokens" :key="i"
      ><span v-if="token.space" aria-hidden="true">{{ token.space }}</span
      ><span v-else aria-hidden="true" class="cu-word"
        ><span
          v-for="(glyph, j) in token.letters"
          :key="j"
          :style="{ animationDelay: glyph.delay, animationDuration: glyph.duration }"
          >{{ glyph.letter }}</span
        ></span
      ></template
    ></component
  >
</template>
`;export{e as default};