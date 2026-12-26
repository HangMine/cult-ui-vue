var e=`<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useReducedMotion } from '../shared/motion'
import { clamp } from '../shared/model'
const props = withDefaults(
  defineProps<{
    value: number
    mass?: number
    stiffness?: number
    damping?: number
    precision?: number
    format?: (value: number) => string
    locale?: string
  }>(),
  { mass: 0.8, stiffness: 75, damping: 15, precision: 0, locale: 'en-US' },
)
const emit = defineEmits<{ animationStart: []; animationComplete: [] }>()
const number = ref(props.value),
  reduce = useReducedMotion()
const precision = computed(() => clamp(Math.floor(props.precision), 0, 15))
const formatter = computed(
  () =>
    new Intl.NumberFormat(props.locale, {
      maximumFractionDigits: precision.value,
      minimumFractionDigits: precision.value,
    }),
)
function label(n: number) {
  return props.format ? props.format(Number(n.toFixed(precision.value))) : formatter.value.format(n)
}
let id = 0,
  velocity = 0
onMounted(() => {
  watch([() => props.value, reduce], ([target, instant]) => {
    cancelAnimationFrame(id)
    if (instant || !Number.isFinite(target) || !Number.isFinite(number.value)) {
      number.value = target
      velocity = 0
      emit('animationComplete')
      return
    }
    if (number.value === target) return
    let last = performance.now(),
      start = last
    emit('animationStart')
    const step = (t: number) => {
      // Integrate the damped spring in small steps, including on 60 Hz panels.
      let rest = clamp((t - last) / 1000, 0, 0.064)
      last = t
      while (rest > 0) {
        const dt = Math.min(0.004, rest)
        velocity +=
          ((clamp(props.stiffness, 1, 2000) * (target - number.value) -
            clamp(props.damping, 0, 120) * velocity) /
            Math.max(0.05, props.mass)) *
          dt
        number.value += velocity * dt
        rest -= dt
      }
      if (
        Math.abs(number.value - target) + Math.abs(velocity) < 0.1 * 10 ** -precision.value ||
        t - start > 5000
      ) {
        number.value = target
        velocity = 0
        emit('animationComplete')
        return
      }
      id = requestAnimationFrame(step)
    }
    id = requestAnimationFrame(step)
  })
})
onBeforeUnmount(() => cancelAnimationFrame(id))
<\/script>
<template>
  <span class="cu-rolling" style="font-variant-numeric: tabular-nums"
    ><span class="cu-sr-only">{{ label(value) }}</span
    ><span aria-hidden="true">{{ label(number) }}</span></span
  >
</template>
`;export{e as default};