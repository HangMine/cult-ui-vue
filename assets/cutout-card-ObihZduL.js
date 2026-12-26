var e=`import { withNativeAttrs } from '../shared/native-attrs'
import {
  type Slot,
  type SlotsType,
  defineComponent,
  h,
  inject,
  provide,
  type InjectionKey,
  type WritableComputedRef,
} from 'vue'
import { part } from '../shared/primitive'
import { useControllable } from '../shared/model'
import { useReducedMotion } from '../shared/motion'
export const cutoutCardSurfaceShadowClassName = 'cu-cutout-shadow'
export const cutoutCardSurfaceClassName = 'cu-cutout cu-cutout-shadow'
export interface CutoutContext {
  hovered: WritableComputedRef<boolean>
  setHovered: (value: boolean) => void
}
const key: InjectionKey<CutoutContext> = Symbol('CutoutCard')
export function useOptionalCutoutCard() {
  return inject(key, null)
}
export function useCutoutCard() {
  const ctx = useOptionalCutoutCard()
  if (!ctx) throw new Error('useCutoutCard requires a CutoutCard')
  return ctx
}
export function useCutoutContentStaggerVariants() {
  const reduced = useReducedMotion()
  return (i: number) => ({ transitionDelay: reduced.value ? '0ms' : Math.max(i, 0) * 42 + 'ms' })
}
export const CutoutCard = defineComponent({
  name: 'CutoutCard',
  slots: Object as SlotsType<{
    default?: Slot<{ hovered: boolean; setHovered: CutoutContext['setHovered'] }>
  }>,
  props: {
    hovered: { type: Boolean, default: undefined },
    defaultHovered: Boolean,
    trackPointerHover: { type: Boolean, default: true },
  },
  emits: ['update:hovered', 'hoveredChange'],
  setup(p, { slots, emit }) {
    const hovered = useControllable(
      () => p.hovered,
      p.defaultHovered,
      (v) => {
        emit('update:hovered', v)
        emit('hoveredChange', v)
      },
    )
    const setHovered = (v: boolean) => {
      if (hovered.value !== v) hovered.value = v
    }
    provide(key, { hovered, setHovered })
    return () =>
      h(
        'article',
        {
          class: cutoutCardSurfaceClassName,
          tabindex: 0,
          'data-hovered': hovered.value,
          onPointerenter: () => p.trackPointerHover && setHovered(true),
          onPointerleave: (e: PointerEvent) =>
            p.trackPointerHover &&
            !(e.currentTarget as Element).matches(':focus-within') &&
            setHovered(false),
          onFocusin: () => setHovered(true),
          onFocusout: (e: FocusEvent) => {
            if (!(e.currentTarget as Element).contains(e.relatedTarget as Node)) setHovered(false)
          },
        },
        slots.default?.({ hovered: hovered.value, setHovered }),
      )
  },
})
export const CutoutCardMedia = part('CutoutCardMedia', 'div', 'cu-cutout-media')
export const CutoutCardOverlay = part('CutoutCardOverlay', 'div', 'cu-cutout-overlay')
export const CutoutCardContent = part('CutoutCardContent', 'div', 'cu-cutout-content')
export const CutoutCardFooter = part('CutoutCardFooter', 'div', 'cu-cutout-footer')
export const CutoutCardPin = part('CutoutCardPin', 'div', 'cu-cutout-pin')
export const CutoutCardImage = withNativeAttrs(
  'img',
  defineComponent({
    name: 'CutoutCardImage',
    props: { alt: { type: String, default: '' }, fill: { type: Boolean, default: true } },
    setup(p) {
      return () =>
        h('img', {
          alt: p.alt,
          loading: 'lazy',
          sizes: '(max-width:768px) 100vw,28rem',
          class: 'cu-cutout-img',
          'data-fill': p.fill,
        })
    },
  }),
)
export const CutoutCorner = defineComponent({
  name: 'CutoutCorner',
  props: { size: { type: Number, default: 32 } },
  setup(p) {
    return () =>
      h('svg', { viewBox: '0 0 200 200', width: p.size, height: p.size, 'aria-hidden': true }, [
        h('path', { d: 'M0 200C155.996 199.961 200.029 156.308 200 0V200H0Z', fill: 'currentColor' }),
      ])
  },
})
export const CutoutCardInsetLabel = defineComponent({
  name: 'CutoutCardInsetLabel',
  slots: Object as SlotsType<{ default?: Slot }>,
  setup(_, { slots }) {
    return () =>
      h('div', { class: 'cu-cutout-label' }, [h(CutoutCorner), slots.default?.(), h(CutoutCorner)])
  },
})
export const CutoutCardAction = defineComponent({
  name: 'CutoutCardAction',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { revealOnHover: { type: Boolean, default: true } },
  setup(p, { slots }) {
    const { hovered } = useCutoutCard()
    return () =>
      h(
        'div',
        { class: 'cu-cutout-action', 'data-visible': !p.revealOnHover || hovered.value },
        slots.default?.(),
      )
  },
})
`;export{e as default};