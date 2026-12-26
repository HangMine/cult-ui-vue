import { onMounted, watchEffect, type Ref } from 'vue'
import { useElementSize } from '@vueuse/core'
import { useReducedMotion, useVisible } from './motion'

export interface CanvasFrame {
  ctx: CanvasRenderingContext2D
  width: number
  height: number
  time: number
  delta: number
  reduced: boolean
}
/** Size the drawing buffer in device pixels, keep drawing coordinates in CSS pixels. */
export function useCanvasFrame(
  el: Ref<HTMLCanvasElement | null>,
  paint: (frame: CanvasFrame) => void,
  running: () => boolean = () => true,
) {
  const visible = useVisible(el),
    reduced = useReducedMotion()
  const { width, height } = useElementSize(el)
  let time = 0
  onMounted(() =>
    watchEffect((cleanup) => {
      const canvas = el.value,
        w = width.value,
        h = height.value,
        staticFrame = reduced.value,
        play = running()
      if (!canvas || !visible.value || w < 1 || h < 1) return
      const ctx = canvas.getContext('2d', { alpha: true })
      if (!ctx) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2, 4096 / Math.max(w, h))
      const targetW = Math.max(1, Math.round(w * dpr)),
        targetH = Math.max(1, Math.round(h * dpr))
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW
        canvas.height = targetH
      }
      let prev = performance.now(),
        raf = 0
      function draw(now: number) {
        if (!ctx) return
        const delta = Math.max(0, Math.min(64, now - prev))
        prev = now
        time += delta
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.clearRect(0, 0, w, h)
        ctx.save()
        paint({
          ctx,
          width: w,
          height: h,
          time: staticFrame ? 1350 : time,
          delta,
          reduced: staticFrame,
        })
        ctx.restore()
        if (!staticFrame && play) raf = requestAnimationFrame(draw)
      }
      // Run once inside the effect so option changes redraw even in reduced motion.
      draw(prev)
      cleanup(() => cancelAnimationFrame(raf))
    }),
  )
}
