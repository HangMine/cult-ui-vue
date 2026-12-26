import {
  type Slot,
  type SlotsType,
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  useId,
  watch,
  type ComponentPublicInstance,
  type InjectionKey,
  type Ref,
  type PropType,
} from 'vue'
import { Primitive } from 'reka-ui'
import { useReducedMotion } from './motion'
import { useControllable } from './model'

interface StickyContext {
  id: string
  active: Ref<number>
  go: (i: number) => void
  register: (i: number, el: HTMLElement) => () => void
}
const stickyKey: InjectionKey<StickyContext> = Symbol('sticky-section')
function useSticky() {
  const context = inject(stickyKey)
  if (!context) throw new Error('StickySection parts must be placed inside StickySection.Root.')
  return context
}
const Root = defineComponent({
  name: 'StickySectionRoot',
  slots: Object as SlotsType<{
    default?: Slot<{ activeIndex: number; scrollToPanel: (index: number) => void }>
  }>,
  props: {
    asChild: Boolean,
    value: Number,
    modelValue: Number,
    defaultValue: { type: Number, default: 0 },
  },
  emits: ['update:modelValue', 'update:value', 'valueChange'],
  setup(p, { slots, emit, expose }) {
    const id = useId(),
      reduce = useReducedMotion()
    const active = useControllable(
      () => p.modelValue ?? p.value,
      p.defaultValue,
      (n) => {
        emit('update:modelValue', n)
        emit('update:value', n)
        emit('valueChange', n)
      },
    )
    const panels = new Map<number, HTMLElement>(),
      ratios = new Map<HTMLElement, number>()
    let observer: IntersectionObserver | undefined
    let timer: ReturnType<typeof setTimeout> | undefined
    let scrolling = false
    function register(i: number, el: HTMLElement) {
      panels.set(i, el)
      observer?.observe(el)
      return () => {
        observer?.unobserve(el)
        ratios.delete(el)
        if (panels.get(i) === el) panels.delete(i)
      }
    }
    function go(i: number) {
      const el = panels.get(i)
      if (!el) return
      scrolling = true
      clearTimeout(timer)
      if (active.value !== i) active.value = i
      el.scrollIntoView?.({ block: 'start', behavior: reduce.value ? 'instant' : 'smooth' })
      timer = setTimeout(
        () => {
          scrolling = false
        },
        reduce.value ? 100 : 750,
      )
    }
    function update(entries: IntersectionObserverEntry[]) {
      for (const e of entries) ratios.set(e.target as HTMLElement, e.intersectionRatio)
      if (scrolling) return
      let next = active.value
      let highest = 0
      for (const [i, el] of panels) {
        const ratio = ratios.get(el) ?? 0
        if (ratio > highest || (ratio === highest && i === active.value)) {
          highest = ratio
          next = i
        }
      }
      if (highest > 0 && next !== active.value) active.value = next
    }
    onMounted(() => {
      if (typeof IntersectionObserver === 'undefined') return
      observer = new IntersectionObserver(update, {
        threshold: Array.from({ length: 21 }, (_, i) => i / 20),
      })
      panels.forEach((el) => observer?.observe(el))
    })
    onBeforeUnmount(() => {
      observer?.disconnect()
      clearTimeout(timer)
      panels.clear()
      ratios.clear()
    })
    provide(stickyKey, { id, active, go, register })
    expose({ activeIndex: active, scrollToPanel: go })
    return () =>
      h(Primitive, { as: 'div', asChild: p.asChild, 'data-slot': 'sticky-section-root' }, () =>
        slots.default?.({ activeIndex: active.value, scrollToPanel: go }),
      )
  },
})
function structure(name: string, as: 'div' | 'ul') {
  return defineComponent({
    name: 'StickySection' + name,
    props: { asChild: Boolean },
    setup(p, { slots }) {
      return () =>
        h(
          Primitive,
          {
            as,
            asChild: p.asChild,
            'data-slot': 'sticky-section-' + name.toLowerCase(),
            class: name === 'Wrapper' ? 'cu-sticky-wrapper' : undefined,
          },
          slots,
        )
    },
  })
}
const shared = { index: { type: Number, required: true }, asChild: Boolean } as const
const Item = defineComponent({
  name: 'StickySectionItem',
  props: shared,
  setup(p, { slots }) {
    const context = useSticky()
    return () =>
      h(
        Primitive,
        {
          as: 'li',
          asChild: p.asChild,
          'data-slot': 'sticky-section-item',
          'data-state': context.active.value === p.index ? 'active' : 'inactive',
        },
        slots,
      )
  },
})
const Trigger = defineComponent({
  name: 'StickySectionTrigger',
  slots: Object as SlotsType<{ default?: Slot<{ active: boolean }> }>,
  props: shared,
  setup(p, { slots }) {
    const { active, go, id } = useSticky()
    const selected = computed(() => active.value === p.index)
    return () =>
      h(
        Primitive,
        {
          as: 'button',
          asChild: p.asChild,
          type: p.asChild ? undefined : 'button',
          'data-slot': 'sticky-section-trigger',
          'data-state': selected.value ? 'active' : 'inactive',
          'aria-current': selected.value ? 'true' : undefined,
          'aria-controls': id + '-' + p.index,
          onClick: () => go(p.index),
        },
        () => slots.default?.({ active: selected.value }),
      )
  },
})
const Panel = defineComponent({
  name: 'StickySectionPanel',
  slots: Object as SlotsType<{ default?: Slot<{ active: boolean }> }>,
  props: shared,
  setup(p, { slots }) {
    const { active, register, id } = useSticky()
    const node = ref<ComponentPublicInstance | HTMLElement | null>(null)
    onMounted(() =>
      watch(
        [node, () => p.index],
        ([instance, i], _, cleanup) => {
          const el = instance instanceof HTMLElement ? instance : instance?.$el
          if (el instanceof HTMLElement) cleanup(register(i, el))
        },
        { immediate: true, flush: 'post' },
      ),
    )
    return () =>
      h(
        Primitive,
        {
          ref: node,
          as: 'div',
          asChild: p.asChild,
          id: id + '-' + p.index,
          'data-index': p.index,
          'data-slot': 'sticky-section-panel',
          'data-state': active.value === p.index ? 'active' : 'inactive',
        },
        () => slots.default?.({ active: active.value === p.index }),
      )
  },
})
export const StickySection = {
  Root,
  List: structure('List', 'ul'),
  Item,
  Trigger,
  Content: structure('Content', 'div'),
  Panel,
  Wrapper: structure('Wrapper', 'div'),
}
export type StickySectionRootProps = InstanceType<typeof Root>['$props']
export type StickySectionListProps = { asChild?: boolean }
export type StickySectionItemProps = InstanceType<typeof Item>['$props']
export type StickySectionTriggerProps = InstanceType<typeof Trigger>['$props']
export type StickySectionPanelProps = InstanceType<typeof Panel>['$props']
export type StickySectionContentProps = StickySectionListProps
export type StickySectionWrapperProps = StickySectionListProps
