import { ref, watch, computed, type Ref } from 'vue'
import { useReducedMotion, useVisible } from './motion'

/** Autoplay is suspended while focus or a pointer is inside a carousel. */
export function useSlides(
  el: Ref<HTMLElement | null>,
  count: () => number,
  interval: () => number,
  change: (i: number) => void,
) {
  const reduced = useReducedMotion(),
    visible = useVisible(el)
  const index = ref(0),
    paused = ref(false),
    focused = ref(false),
    hovered = ref(false)
  const running = computed(
    () =>
      visible.value &&
      !paused.value &&
      !focused.value &&
      !hovered.value &&
      !reduced.value &&
      interval() > 0 &&
      count() > 1,
  )
  function go(to: number) {
    const n = count()
    const next = n ? ((to % n) + n) % n : 0
    if (next === index.value) return
    index.value = next
    change(next)
  }
  function step(direction = 1) {
    go(index.value + direction)
  }
  watch(count, () => {
    if (index.value >= count()) go(0)
  })
  watch(
    [running, interval, index],
    ([play, ms], _, cleanup) => {
      if (!play) return
      const id = setTimeout(() => step(), Math.max(100, ms))
      cleanup(() => clearTimeout(id))
    },
    { immediate: true },
  )
  let start: number | undefined
  const events = {
    mouseenter: () => (hovered.value = true),
    mouseleave: () => (hovered.value = false),
    focusin: () => (focused.value = true),
    focusout: () => (focused.value = false),
    touchstart: (e: TouchEvent) => {
      start = e.touches[0]?.clientX
    },
    touchend: (e: TouchEvent) => {
      const touch = e.changedTouches[0]
      if (!touch || start === undefined) return
      const dx = touch.clientX - start
      start = undefined
      if (Math.abs(dx) > 40) step(dx > 0 ? -1 : 1)
    },
    keydown: (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault()
        step(e.key === 'ArrowRight' ? 1 : -1)
      }
    },
  }
  return { index, paused, reduced, running, go, step, events }
}
