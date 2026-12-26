var e=`import {
  type Slot,
  type SlotsType,
  defineComponent,
  inject,
  provide,
  reactive,
  h,
  mergeProps,
  useId,
  ref,
  onMounted,
  type InjectionKey,
} from 'vue'
import {
  DialogRoot,
  DialogContent,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogOverlay,
} from 'reka-ui'
import { X } from '@lucide/vue'
import { useControllable } from '../shared/model'
import { useReducedMotion } from '../shared/motion'
export interface ExpandableScreenState {
  isExpanded: boolean
  expand: () => void
  collapse: () => void
  layoutId: string
  triggerRadius: string
  contentRadius: string
  animationDuration: number
  origin?: DOMRect
  lockScroll: boolean
}
const key: InjectionKey<ExpandableScreenState> = Symbol('ExpandableScreen')
export function useExpandableScreen() {
  const api = inject(key)
  if (!api) throw new Error('ExpandableScreen components require ExpandableScreen')
  return api
}
export const ExpandableScreen = defineComponent({
  name: 'ExpandableScreen',
  slots: Object as SlotsType<{ default?: Slot<ExpandableScreenState> }>,
  props: {
    expanded: { type: Boolean, default: undefined },
    defaultExpanded: Boolean,
    layoutId: String,
    triggerRadius: { type: String, default: '100px' },
    contentRadius: { type: String, default: '24px' },
    animationDuration: { type: Number, default: 0.3 },
    lockScroll: { type: Boolean, default: true },
  },
  emits: ['update:expanded', 'expandChange'],
  setup(p, { slots, emit, expose }) {
    const open = useControllable(
      () => p.expanded,
      p.defaultExpanded,
      (v) => {
        emit('update:expanded', v)
        emit('expandChange', v)
      },
    )
    const id = useId()
    const state = reactive<ExpandableScreenState>({
      get isExpanded() {
        return open.value
      },
      get layoutId() {
        return p.layoutId ?? id
      },
      expand: () => (open.value = true),
      collapse: () => (open.value = false),
      get triggerRadius() {
        return p.triggerRadius
      },
      get contentRadius() {
        return p.contentRadius
      },
      get animationDuration() {
        return p.animationDuration
      },
      get lockScroll() {
        return p.lockScroll
      },
    })
    provide(key, state)
    expose(state)
    return () =>
      h(
        DialogRoot,
        { open: open.value, modal: p.lockScroll, 'onUpdate:open': (v: boolean) => (open.value = v) },
        { default: () => slots.default?.(state) },
      )
  },
})
export const ExpandableScreenTrigger = defineComponent({
  name: 'ExpandableScreenTrigger',
  props: { asChild: Boolean },
  setup(p, { slots }) {
    const ctx = useExpandableScreen()
    return () =>
      h(
        DialogTrigger,
        {
          asChild: p.asChild,
          class: 'cu-screen-launch cu-action',
          style: { borderRadius: ctx.triggerRadius },
          onClick: (e: MouseEvent) => {
            ctx.origin = (e.currentTarget as Element).getBoundingClientRect()
          },
        },
        slots,
      )
  },
})
export const ExpandableScreenContent = defineComponent({
  name: 'ExpandableScreenContent',
  slots: Object as SlotsType<{ default?: Slot<ExpandableScreenState> }>,
  inheritAttrs: false,
  props: {
    showCloseButton: { type: Boolean, default: true },
    closeButtonClassName: String,
    title: { type: String, default: 'Expanded view' },
  },
  setup(p, { slots, attrs }) {
    const ctx = useExpandableScreen(),
      reduced = useReducedMotion()
    function animate(el: Element) {
      if (!ctx.origin || reduced.value || !el.animate) return
      const from = ctx.origin,
        to = el.getBoundingClientRect()
      if (to.width <= 0 || to.height <= 0) return
      el.animate(
        [
          {
            transformOrigin: '0 0',
            transform: \`translate(\${from.left - to.left}px,\${from.top - to.top}px) scale(\${from.width / to.width},\${from.height / to.height})\`,
            opacity: 0.45,
            borderRadius: ctx.triggerRadius,
          },
          { transformOrigin: '0 0', transform: 'none', opacity: 1, borderRadius: ctx.contentRadius },
        ],
        { duration: ctx.animationDuration * 1000, easing: 'cubic-bezier(.22,.82,.3,1)' },
      )
    }
    return () =>
      h(DialogPortal, null, {
        default: () => [
          ctx.lockScroll ? h(DialogOverlay, { class: 'cu-screen-overlay' }) : null,
          h(
            DialogContent,
            mergeProps(
              {
                class: 'cu-screen-content',
                'aria-describedby': undefined,
                'data-layout-id': ctx.layoutId,
                style: {
                  borderRadius: ctx.contentRadius,
                  '--cu-screen-duration': ctx.animationDuration + 's',
                },
                onVnodeMounted: (v: { el: unknown }) => {
                  if (v.el instanceof Element) animate(v.el)
                },
              },
              attrs,
            ),
            {
              default: () => [
                h(DialogTitle, { class: 'cu-sr-only' }, { default: () => p.title }),
                slots.default?.(ctx),
                p.showCloseButton
                  ? h(
                      DialogClose,
                      {
                        class: ['cu-screen-close cu-icon-btn', p.closeButtonClassName],
                        'aria-label': 'Close',
                      },
                      { default: () => h(X, { size: 18 }) },
                    )
                  : null,
              ],
            },
          ),
        ],
      })
  },
})
export const ExpandableScreenBackground = defineComponent({
  name: 'ExpandableScreenBackground',
  slots: Object as SlotsType<{ content?: Slot; trigger?: Slot }>,
  props: { trigger: String, content: String },
  setup(p, { slots }) {
    const ctx = useExpandableScreen()
    return () =>
      h(
        'div',
        { class: 'cu-screen-bg' },
        ctx.isExpanded ? (slots.content?.() ?? p.content) : (slots.trigger?.() ?? p.trigger),
      )
  },
})
`;export{e as default};