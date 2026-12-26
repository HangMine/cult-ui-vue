import { h, defineComponent, ref, computed, watch, type PropType } from 'vue'
import { usePreferredDark } from '@vueuse/core'
import { part } from './primitive'
import { drawBeams, resolveGridBeamPalette, type UseGridBeamOptions } from './beams'
import { useCanvasFrame } from './canvas'
export function useGridBeam(p: UseGridBeamOptions = {}) {
  const canvasRef = ref<HTMLCanvasElement | null>(null)
  const dark = usePreferredDark()
  const resolvedScheme = computed(() =>
    p.theme === 'auto' ? (dark.value ? 'dark' : 'light') : (p.theme ?? 'dark'),
  )
  const palette = computed(() =>
    resolveGridBeamPalette(p.colorVariant ?? 'colorful', resolvedScheme.value),
  )
  const rows = computed(() => Math.max(2, Math.floor(p.rows ?? 3))),
    cols = computed(() => Math.max(2, Math.floor(p.cols ?? 4)))
  const fadingOut = ref(false),
    fadeStart = ref<number | null>(null)
  let cursor = 0
  watch(
    () => p.active,
    (v, _, cleanup) => {
      fadingOut.value = v === false
      fadeStart.value = v === false ? cursor : null
      if (v === false) {
        const t = setTimeout(() => {
          fadingOut.value = false
          fadeStart.value = null
        }, 700)
        cleanup(() => clearTimeout(t))
      }
    },
  )
  useCanvasFrame(
    canvasRef,
    ({ ctx, width, height, time, reduced }) => {
      cursor = time
      drawBeams(
        ctx,
        {
          rows: rows.value,
          cols: cols.value,
          palette: palette.value,
          active: p.active !== false,
          fadingOut: fadingOut.value && !reduced,
          fadeStart: fadeStart.value,
          duration: Math.max(0.01, p.duration ?? 3),
          strength: p.strength ?? 1,
          breathe: p.breathe !== false,
        },
        time,
        width,
        height,
      )
    },
    () => p.active !== false || fadingOut.value,
  )
  return { canvasRef, palette, resolvedScheme, rows, cols, fadingOut, fadeStart }
}
export const GridBeamContent = part('GridBeamContent', 'div', 'cu-beam-content')
export const GridBeamCanvas = defineComponent({
  name: 'GridBeamCanvas',
  props: {
    borderRadius: Number,
    canvasRef: Function as PropType<(el: HTMLCanvasElement | null) => void>,
  },
  setup(p) {
    return () =>
      h('canvas', {
        class: 'cu-artboard',
        'aria-hidden': true,
        ref: (el) => p.canvasRef?.(el as HTMLCanvasElement | null),
        style: { borderRadius: (p.borderRadius ?? 0) + 'px' },
      })
  },
})
export const GridBeamDividers = defineComponent({
  name: 'GridBeamDividers',
  props: {
    rows: { type: Number, default: 3 },
    cols: { type: Number, default: 4 },
    dividerStroke: { type: String, default: 'var(--cu-line)' },
  },
  setup(p) {
    return () =>
      h('svg', { class: 'cu-artboard', preserveAspectRatio: 'none', 'aria-hidden': true }, [
        ...Array.from({ length: p.rows - 1 }, (_, i) => {
          const y = ((i + 1) * 100) / p.rows + '%'
          return h('line', { stroke: p.dividerStroke, x1: 0, x2: '100%', y1: y, y2: y })
        }),
        ...Array.from({ length: p.cols - 1 }, (_, i) => {
          const x = ((i + 1) * 100) / p.cols + '%'
          return h('line', { stroke: p.dividerStroke, x1: x, x2: x, y1: 0, y2: '100%' })
        }),
      ])
  },
})
