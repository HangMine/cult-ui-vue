var e=`import {
  type Slot,
  type SlotsType,
  defineComponent,
  provide,
  inject,
  ref,
  watch,
  computed,
  onBeforeUnmount,
  h,
  Transition,
  useId,
  mergeProps,
  withDirectives,
  vShow,
  type CSSProperties,
  type InjectionKey,
  type PropType,
  type WritableComputedRef,
} from 'vue'
import { Primitive } from 'reka-ui'
import { part } from '../shared/primitive'
import { useControllable } from '../shared/model'
import { useReducedMotion } from '../shared/motion'
export type ExpandDirection = 'vertical' | 'horizontal' | 'both'
export type ExpandEase =
  'easeInOut' | 'easeIn' | 'easeOut' | 'linear' | [number, number, number, number]
export interface ExpandState {
  isExpanded: WritableComputedRef<boolean>
  toggleExpand: () => void
  transitionDuration: number
  easeType: ExpandEase
  expandDirection: ExpandDirection
  expandBehavior: 'replace' | 'push'
  initialDelay: number
  uid: string
}
export const ExpandableContext: InjectionKey<ExpandState> = Symbol('Expandable')
export function useExpandable() {
  const ctx = inject(ExpandableContext)
  if (!ctx) throw new Error('Expandable parts must be nested in an Expandable')
  return ctx
}
const controlled = { type: Boolean, default: undefined }
export const Expandable = defineComponent({
  name: 'Expandable',
  slots: Object as SlotsType<{ default?: Slot<{ isExpanded: boolean; toggleExpand: () => void }> }>,
  props: {
    expanded: controlled,
    modelValue: controlled,
    defaultExpanded: Boolean,
    expandDirection: { type: String as PropType<ExpandDirection>, default: 'vertical' },
    expandBehavior: { type: String as PropType<'replace' | 'push'>, default: 'replace' },
    transitionDuration: { type: Number, default: 0.3 },
    initialDelay: { type: Number, default: 0 },
    easeType: { type: [String, Array] as PropType<ExpandEase>, default: 'easeInOut' },
  },
  emits: [
    'update:expanded',
    'update:modelValue',
    'toggle',
    'expandStart',
    'expandEnd',
    'collapseStart',
    'collapseEnd',
  ],
  setup(p, { slots, emit, expose }) {
    const isExpanded = useControllable(
      () => p.expanded ?? p.modelValue,
      p.defaultExpanded,
      (v) => {
        emit('update:expanded', v)
        emit('update:modelValue', v)
        emit('toggle', v)
      },
    )
    const toggleExpand = () => {
      isExpanded.value = !isExpanded.value
    }
    const reduced = useReducedMotion()
    const state: ExpandState = {
      isExpanded,
      toggleExpand,
      uid: useId(),
      get transitionDuration() {
        return reduced.value ? 0 : p.transitionDuration
      },
      get expandDirection() {
        return p.expandDirection
      },
      get easeType() {
        return p.easeType
      },
      get expandBehavior() {
        return p.expandBehavior
      },
      get initialDelay() {
        return reduced.value ? 0 : p.initialDelay
      },
    }
    provide(ExpandableContext, state)
    expose(state)
    watch(isExpanded, (open, _, cleanup) => {
      emit(open ? 'expandStart' : 'collapseStart')
      const id = setTimeout(
        () => emit(open ? 'expandEnd' : 'collapseEnd'),
        (state.transitionDuration + state.initialDelay) * 1000,
      )
      cleanup(() => clearTimeout(id))
    })
    return () =>
      h(
        'div',
        {
          class: 'cu-expandable',
          'data-expanded': isExpanded.value,
          'data-behavior': p.expandBehavior,
          'data-direction': p.expandDirection,
          style: {
            '--exp-dur': state.transitionDuration + 's',
            '--exp-delay': state.initialDelay + 's',
            '--exp-ease': Array.isArray(p.easeType)
              ? 'cubic-bezier(' + p.easeType.join(',') + ')'
              : { easeInOut: 'ease-in-out', easeIn: 'ease-in', easeOut: 'ease-out', linear: 'linear' }[
                  p.easeType
                ],
          },
        },
        slots.default?.({ isExpanded: isExpanded.value, toggleExpand }),
      )
  },
})
export const ExpandableTrigger = defineComponent({
  name: 'ExpandableTrigger',
  inheritAttrs: false,
  props: { asChild: Boolean },
  setup(p, { attrs, slots }) {
    const { isExpanded, toggleExpand } = useExpandable()
    return () =>
      h(
        Primitive,
        mergeProps(
          {
            as: 'button',
            asChild: p.asChild,
            type: p.asChild ? undefined : 'button',
            class: 'cu-exp-trigger',
            'aria-expanded': isExpanded.value,
            onClick: toggleExpand,
          },
          attrs,
        ),
        slots,
      )
  },
})
export interface ExpandAnimation {
  initial?: CSSProperties
  animate?: CSSProperties
  exit?: CSSProperties
}
export const ExpandableContent = defineComponent({
  name: 'ExpandableContent',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: {
    preset: { type: String, default: 'fade' },
    animateIn: Object as PropType<ExpandAnimation>,
    animateOut: Object as PropType<ExpandAnimation>,
    keepMounted: Boolean,
    stagger: Boolean,
    staggerChildren: { type: Number, default: 0.1 },
  },
  setup(p, { slots }) {
    const ctx = useExpandable()
    const render = () => {
      const open = ctx.isExpanded.value
      const effect: CSSProperties | undefined = open
        ? p.animateIn?.animate
        : (p.animateOut?.exit ?? p.animateIn?.initial)
      return h('div', { class: 'cu-exp-inner', inert: !open }, [
        h(
          'div',
          { class: 'cu-exp-transform', 'data-preset': p.preset, style: effect },
          p.stagger
            ? slots.default?.().map((node, i) =>
                h(
                  'div',
                  {
                    class: 'cu-exp-stagger',
                    style: { transitionDelay: open ? p.staggerChildren * i + 's' : '0s' },
                  },
                  [node],
                ),
              )
            : slots.default?.(),
        ),
      ])
    }
    return () =>
      h(
        'div',
        {
          class: 'cu-exp-content',
          'data-open': ctx.isExpanded.value,
          'aria-hidden': !ctx.isExpanded.value,
        },
        [
          h(
            Transition,
            { name: 'cu-exp-fade' },
            {
              default: () =>
                p.keepMounted
                  ? withDirectives(render(), [[vShow, ctx.isExpanded.value]])
                  : ctx.isExpanded.value
                    ? render()
                    : null,
            },
          ),
        ],
      )
  },
})
type Dimensions = { width?: number; height?: number }
export const ExpandableCard = defineComponent({
  name: 'ExpandableCard',
  slots: Object as SlotsType<{ default?: Slot<{ isExpanded: boolean }> }>,
  props: {
    collapsedSize: {
      type: Object as PropType<Dimensions>,
      default: () => ({ width: 320, height: 211 }),
    },
    expandedSize: { type: Object as PropType<Dimensions>, default: () => ({ width: 480 }) },
    hoverToExpand: Boolean,
    expandDelay: { type: Number, default: 0 },
    collapseDelay: { type: Number, default: 0 },
  },
  setup(p, { slots }) {
    const ctx = useExpandable()
    let timer: ReturnType<typeof setTimeout>
    function hover(open: boolean) {
      clearTimeout(timer)
      if (p.hoverToExpand)
        timer = setTimeout(
          () => {
            if (ctx.isExpanded.value !== open) ctx.isExpanded.value = open
          },
          open ? p.expandDelay : p.collapseDelay,
        )
    }
    onBeforeUnmount(() => clearTimeout(timer))
    const size = computed(() => {
      const active = ctx.isExpanded.value
      const width =
        active && ctx.expandDirection !== 'vertical'
          ? (p.expandedSize.width ?? p.collapsedSize.width)
          : p.collapsedSize.width
      const height =
        active && ctx.expandDirection !== 'horizontal' ? p.expandedSize.height : p.collapsedSize.height
      return {
        width: width === undefined ? 'auto' : width + 'px',
        height: height === undefined ? 'auto' : height + 'px',
      }
    })
    return () =>
      h(
        'div',
        {
          class: 'cu-exp-card cu-surface',
          style: size.value,
          onPointerenter: (e: PointerEvent) => {
            if (e.pointerType !== 'touch') hover(true)
          },
          onPointerleave: () => hover(false),
        },
        slots.default?.({ isExpanded: ctx.isExpanded.value }),
      )
  },
})
export const ExpandableCardHeader = part('ExpandableCardHeader', 'header', 'cu-exp-header')
export const ExpandableCardContent = part('ExpandableCardContent', 'div', 'cu-card-content')
export const ExpandableCardFooter = part('ExpandableCardFooter', 'footer', 'cu-card-footer')
`;export{e as default};