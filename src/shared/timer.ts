import { Clock } from '@lucide/vue'
import {
  type Slot,
  type SlotsType,
  computed,
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  ref,
  toValue,
  watch,
  type Component,
  type MaybeRefOrGetter,
  type PropType,
} from 'vue'
export type TimerFormat = 'SS.MS' | 'MM:SS' | 'HH:MM:SS'
export interface UseTimerOptions {
  loading?: MaybeRefOrGetter<boolean>
  format?: MaybeRefOrGetter<TimerFormat | undefined>
  resetOnLoadingChange?: MaybeRefOrGetter<boolean>
  onTick?: (seconds: number, milliseconds: number) => void
}
export function useTimer(options: UseTimerOptions = {}) {
  const total = ref(0),
    isRunning = ref(false)
  const elapsedTime = computed(() => Math.floor(total.value / 1000)),
    milliseconds = computed(() => total.value % 1000)
  let startAt = 0,
    id = 0
  function reset() {
    total.value = 0
    if (isRunning.value) startAt = performance.now()
  }
  function frame() {
    if (!isRunning.value) return
    total.value = Math.floor(performance.now() - startAt)
    options.onTick?.(elapsedTime.value, milliseconds.value)
    if (isRunning.value) id = requestAnimationFrame(frame)
  }
  function start() {
    if (isRunning.value || typeof requestAnimationFrame === 'undefined') return
    isRunning.value = true
    startAt = performance.now() - total.value
    id = requestAnimationFrame(frame)
  }
  function stop() {
    isRunning.value = false
    if (id) cancelAnimationFrame(id)
    id = 0
  }
  onMounted(() =>
    watch(
      () => toValue(options.loading),
      (v) => {
        if (!v) {
          stop()
          return
        }
        if (toValue(options.resetOnLoadingChange) ?? true) reset()
        start()
      },
      { immediate: true },
    ),
  )
  onBeforeUnmount(stop)
  const pad = (n: number) => String(Math.floor(n)).padStart(2, '0')
  const formattedTime = computed(() => {
    const s = elapsedTime.value,
      ms = pad(milliseconds.value / 10),
      format = toValue(options.format)
    const seconds = pad(format && format !== 'SS.MS' ? s % 60 : s)
    const display =
      format === 'HH:MM:SS'
        ? [pad(s / 3600), pad((s / 60) % 60), seconds].join(':')
        : format === 'MM:SS'
          ? pad(s / 60) + ':' + seconds
          : seconds + '.' + ms
    return { seconds, milliseconds: ms, display }
  })
  return { elapsedTime, milliseconds, formattedTime, isRunning, reset, start, stop }
}
export const TimerRoot = defineComponent({
  name: 'TimerRoot',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { loading: Boolean, size: String, variant: String },
  setup(p, { slots }) {
    return () =>
      h(
        'span',
        {
          class: 'cu-timer',
          role: 'timer',
          'data-running': p.loading,
          'data-size': p.size,
          'data-variant': p.variant,
        },
        slots.default?.(),
      )
  },
})
export const TimerIcon = defineComponent({
  name: 'TimerIcon',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { icon: [Object, Function] as PropType<Component>, loading: Boolean, size: String },
  setup(p, { slots }) {
    return () =>
      h(
        'span',
        { class: ['cu-timer-icon', { 'is-running': p.loading }], 'aria-hidden': true },
        slots.default?.() ?? h(p.icon ?? Clock, { size: '1.08em' }),
      )
  },
})
export const TimerDisplay = defineComponent({
  name: 'TimerDisplay',
  props: { time: { type: String, required: true }, label: String, size: String },
  setup(p) {
    return () =>
      h('span', { class: 'cu-timer-display' }, [p.label ? h('span', p.label + ' ') : null, p.time])
  },
})
