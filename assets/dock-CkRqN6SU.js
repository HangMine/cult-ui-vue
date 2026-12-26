var e=`import {
  type Slot,
  type SlotsType,
  h,
  defineComponent,
  provide,
  inject,
  reactive,
  onBeforeUnmount,
  onMounted,
  ref,
  type InjectionKey,
} from 'vue'
import { part } from '../shared/primitive'
import { useReducedMotion } from '../shared/motion'
export interface DockState {
  width: number
  hovered: boolean
  animatingIndexes: (number | string)[]
  setIsZooming: (v: boolean) => void
  zoomLevel: number
  toggle: (id: string) => void
  isActive: (id: string) => boolean
}
const key: InjectionKey<DockState> = Symbol('Dock')
export function useDock() {
  const d = inject(key)
  if (!d) throw new Error('DockCard requires a Dock')
  return d
}
export function useMousePosition(
  options: { onChange?: (point: { value: { x: number; y: number } }) => void } = {},
) {
  const position = ref({ x: 0, y: 0 })
  function handle(e: PointerEvent) {
    position.value = { x: e.clientX, y: e.clientY }
    options.onChange?.(position)
  }
  onMounted(() => window.addEventListener('pointermove', handle, { passive: true }))
  onBeforeUnmount(() => {
    if (typeof window !== 'undefined') window.removeEventListener('pointermove', handle)
  })
  return position
}
export const Dock = defineComponent({
  name: 'Dock',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: {
    size: { type: Number, default: 48 },
    magnification: { type: Number, default: 1.54 },
    distance: { type: Number, default: 124 },
  },
  emits: ['change'],
  setup(p, { slots, emit }) {
    const el = ref<HTMLElement>(),
      reduced = useReducedMotion()
    let observer: ResizeObserver | undefined
    const state: DockState = reactive<DockState>({
      width: 0,
      hovered: false,
      animatingIndexes: [],
      zoomLevel: 1,
      setIsZooming(v) {
        state.hovered = !v
        state.zoomLevel = v ? 0.94 : 1
      },
      toggle(id) {
        const value = Number.isNaN(Number(id)) ? id : Number(id)
        state.animatingIndexes = state.isActive(id)
          ? state.animatingIndexes.filter((i) => i !== value)
          : [...state.animatingIndexes, value]
        emit('change', id, state.isActive(id))
      },
      isActive(id) {
        return state.animatingIndexes.some((i) => String(i) === id)
      },
    })
    provide(key, state)
    onMounted(() => {
      if (!el.value || typeof ResizeObserver === 'undefined') return
      observer = new ResizeObserver(([entry]) => {
        if (entry) state.width = entry.contentRect.width
      })
      observer.observe(el.value)
    })
    onBeforeUnmount(() => observer?.disconnect())
    function update(x?: number) {
      if (!el.value || reduced.value) return
      state.hovered = x !== undefined
      const items = Array.from(el.value.querySelectorAll<HTMLElement>('.cu-dock-card'))
      const ratios = items.map((btn) => {
        const rect = btn.getBoundingClientRect()
        const distance =
          x === undefined
            ? 1
            : Math.min(1, Math.abs(x - rect.left - rect.width / 2) / Math.max(1, p.distance))
        return { btn, ratio: 0.5 * (1 + Math.cos(Math.PI * distance)) }
      })
      ratios.forEach(({ btn, ratio }) =>
        btn.style.setProperty('--dock-ratio', String(1 + ratio * (p.magnification - 1))),
      )
    }
    return () =>
      h(
        'div',
        {
          class: 'cu-dock',
          role: 'group',
          ref: el,
          style: { '--dock-size': p.size + 'px', scale: state.zoomLevel },
          onPointermove: (e: PointerEvent) => e.pointerType !== 'touch' && update(e.clientX),
          onPointerleave: () => update(),
          onFocusin: (e: FocusEvent) => {
            const b = (e.target as Element).getBoundingClientRect()
            update(b.left + b.width / 2)
          },
          onFocusout: () => update(),
        },
        slots.default?.(),
      )
  },
})
export const DockDivider = part('DockDivider', 'span', 'cu-dock-divider', { 'aria-hidden': true })
import { withNativeAttrs } from '../shared/native-attrs'
export const DockCard = withNativeAttrs(
  'button',
  defineComponent({
    name: 'DockCard',
    slots: Object as SlotsType<{ default?: Slot<{ open: boolean }> }>,
    props: { id: { type: String, required: true } },
    setup(p, { slots }) {
      const state = useDock()
      return () =>
        h(
          'button',
          {
            class: 'cu-dock-card',
            type: 'button',
            'aria-pressed': state.isActive(p.id),
            'aria-label': p.id,
            onClick: () => state.toggle(p.id),
          },
          slots.default?.({ open: state.isActive(p.id) }),
        )
    },
  }),
)
export const DockCardInner = defineComponent({
  name: 'DockCardInner',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { id: { type: String, required: true }, src: { type: String, required: true } },
  setup(p, { slots }) {
    const state = useDock()
    return () =>
      h('span', { class: 'cu-dock-inner' }, [
        h('img', { src: p.src, alt: '', class: 'cu-dock-glow' }),
        state.isActive(p.id) && slots.default
          ? h('span', { class: 'cu-dock-open' }, slots.default())
          : h('img', { class: 'cu-dock-icon', src: p.src, alt: '' }),
      ])
  },
})
`;export{e as default};