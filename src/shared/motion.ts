import { computed, watchEffect, onMounted, onBeforeUnmount, ref, watch, type Ref } from 'vue'

export function useReducedMotion() {
  const reduced = ref(false)
  let mq: MediaQueryList | undefined
  const sync = () => {
    reduced.value = !!mq?.matches
  }
  onMounted(() => {
    mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    sync()
    mq?.addEventListener('change', sync)
  })
  onBeforeUnmount(() => mq?.removeEventListener('change', sync))
  return reduced
}

/** Off-screen instances and hidden documents do not run animation loops. */
export function useVisible(el: Ref<Element | null>) {
  const visible = ref(false)
  let observer: IntersectionObserver | undefined
  let inside = false
  const sync = () => {
    visible.value = inside && !document.hidden
  }
  onMounted(() => {
    document.addEventListener('visibilitychange', sync)
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          inside = entries.at(-1)?.isIntersecting ?? false
          sync()
        },
        { rootMargin: '64px' },
      )
    }
    watch(
      el,
      (next) => {
        observer?.disconnect()
        inside = !!next && !observer
        if (next) observer?.observe(next)
        sync()
      },
      { immediate: true, flush: 'post' },
    )
  })
  onBeforeUnmount(() => {
    observer?.disconnect()
    document.removeEventListener('visibilitychange', sync)
  })
  return visible
}
export function useFrame(
  el: Ref<Element | null>,
  draw: (time: number, delta: number) => void,
  enabled: () => boolean = () => true,
  // Only an explicit play action can opt a reduced-motion visitor back in.
  optedIn: () => boolean = () => false,
) {
  const visible = useVisible(el)
  const reduced = useReducedMotion()
  let elapsed = 0
  onMounted(() => {
    watch(
      [visible, reduced, enabled, optedIn],
      ([show, reduce, run, manual], _, cleanup) => {
        if (!show) return
        let last = 0
        let id = 0
        const render = (time: number) => {
          const delta = last ? Math.min(time - last, 80) : 0
          elapsed += delta
          last = time
          draw(elapsed, delta)
          if (run && (!reduce || manual)) id = requestAnimationFrame(render)
        }
        id = requestAnimationFrame(render)
        cleanup(() => cancelAnimationFrame(id))
      },
      { immediate: true },
    )
  })
}

export function useSvgMotion(enabled: () => boolean = () => true) {
  const svg = ref<SVGSVGElement | null>(null)
  const reduce = useReducedMotion()
  const visible = useVisible(svg)
  const running = computed(() => visible.value && !reduce.value && enabled())
  watchEffect(
    () => {
      if (running.value) svg.value?.unpauseAnimations?.()
      else svg.value?.pauseAnimations?.()
    },
    { flush: 'post' },
  )
  return { svg, running }
}
