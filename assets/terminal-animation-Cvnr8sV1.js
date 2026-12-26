var e=`import {
  type Slot,
  type SlotsType,
  computed,
  ref,
  defineComponent,
  inject,
  provide,
  h,
  reactive,
  watch,
  onMounted,
  onBeforeUnmount,
  useId,
  type PropType,
  type InjectionKey,
} from 'vue'
import { Primitive } from 'reka-ui'
import { part } from '../shared/primitive'
import { clamp, useControllable } from '../shared/model'
import { useReducedMotion, useVisible } from '../shared/motion'
import { defaultTerminalTabs, type TerminalLine, type TabContent } from '../shared/terminal-data'
export { defaultTerminalTabs }
export interface TerminalContext {
  activeTab: number
  setActiveTab: (n: number) => void
  commandTyped: string
  isTypingCommand: boolean
  showCursor: boolean
  visibleLines: number
  currentTab: TabContent
  tabs: TabContent[]
  complete: boolean
  id: string
  replay: () => void
  alwaysAnimate: boolean
}
const key: InjectionKey<TerminalContext> = Symbol('Terminal')
export function useTerminalAnimation() {
  const ctx = inject(key)
  if (!ctx) throw new Error('Terminal components require TerminalAnimationRoot')
  return ctx
}
export const TerminalAnimationRoot = defineComponent({
  name: 'TerminalAnimationRoot',
  slots: Object as SlotsType<{ default?: Slot<TerminalContext> }>,
  props: {
    tabs: { type: Array as PropType<TabContent[]>, default: () => defaultTerminalTabs },
    modelValue: Number,
    activeTab: Number,
    defaultActiveTab: Number,
    backgroundImage: String,
    alwaysDark: Boolean,
    hideCursorOnComplete: { type: Boolean, default: true },
  },
  emits: ['activeTabChange', 'update:activeTab', 'update:modelValue', 'complete'],
  setup(p, { slots, emit, expose }) {
    const active = useControllable(
      () => p.activeTab ?? p.modelValue,
      p.defaultActiveTab ?? 0,
      (v) => {
        emit('update:activeTab', v)
        emit('update:modelValue', v)
        emit('activeTabChange', v)
      },
    )
    const root = ref<HTMLElement | null>(null)
    const reduced = useReducedMotion(),
      visible = useVisible(root),
      version = ref(0)
    const tab = computed(
      () => p.tabs[active.value] ?? p.tabs[0] ?? { label: '', command: '', lines: [] },
    )
    const ctx: TerminalContext = reactive<TerminalContext>({
      id: useId(),
      get activeTab() {
        return active.value
      },
      get tabs() {
        return p.tabs
      },
      get currentTab() {
        return tab.value
      },
      commandTyped: '',
      showCursor: true,
      visibleLines: 0,
      isTypingCommand: true,
      complete: false,
      alwaysAnimate: false,
      replay() {
        version.value++
      },
      setActiveTab(i) {
        if (i === active.value) version.value++
        else if (i >= 0 && i < p.tabs.length) active.value = i
      },
    })
    let timer: ReturnType<typeof setTimeout>
    let index = 0
    function tick() {
      if (ctx.complete) return
      const data = tab.value,
        chars = Array.from(data.command)
      if (index < chars.length) {
        ctx.commandTyped += chars[index++]
        timer = setTimeout(tick, 35 + Math.random() * 23)
      } else if (ctx.visibleLines < data.lines.length) {
        ctx.isTypingCommand = false
        const line = data.lines[ctx.visibleLines++]
        timer = setTimeout(tick, line?.delay ?? 180)
      } else {
        ctx.complete = true
        ctx.isTypingCommand = false
        ctx.showCursor = !p.hideCursorOnComplete
        emit('complete', ctx.activeTab)
      }
    }
    onMounted(() => {
      watch(
        [tab, version, reduced, visible, () => ctx.alwaysAnimate],
        ([current, rev, reduce, shown, force], previous) => {
          clearTimeout(timer)
          if (!previous || previous[0] !== current || previous[1] !== rev) {
            index = 0
            ctx.commandTyped = ''
            ctx.visibleLines = 0
            ctx.isTypingCommand = true
            ctx.showCursor = true
            ctx.complete = false
          }
          if (reduce) {
            ctx.commandTyped = current.command
            ctx.visibleLines = current.lines.length
            ctx.isTypingCommand = false
            ctx.showCursor = !p.hideCursorOnComplete
            ctx.complete = true
          } else if ((shown || force) && !ctx.complete) timer = setTimeout(tick, 220)
        },
        { immediate: true },
      )
    })
    onBeforeUnmount(() => clearTimeout(timer))
    provide(key, ctx)
    expose(ctx)
    return () =>
      h(
        'section',
        {
          ref: root,
          class: 'cu-terminal',
          'data-theme': p.alwaysDark ? 'dark' : undefined,
          style: {
            backgroundImage: p.backgroundImage
              ? 'url(' + JSON.stringify(p.backgroundImage) + ')'
              : undefined,
          },
        },
        slots.default?.(ctx) ?? [
          h(TerminalAnimationBackgroundGradient),
          h(TerminalAnimationContainer, null, {
            default: () =>
              h(TerminalAnimationWindow, null, {
                default: () => [
                  h(TerminalAnimationTabList),
                  h(TerminalAnimationContent, null, {
                    default: () => [
                      h(TerminalAnimationCommandBar),
                      h(TerminalAnimationOutput),
                      h(TerminalAnimationTrailingPrompt),
                    ],
                  }),
                ],
              }),
          }),
        ],
      )
  },
})
export const TerminalAnimation = TerminalAnimationRoot
export const TerminalAnimationBackgroundGradient = part(
  'TerminalAnimationBackgroundGradient',
  'div',
  'cu-term-bg',
  { 'aria-hidden': true },
)
export const TerminalAnimationContainer = part('TerminalAnimationContainer', 'div', 'cu-term-container')
export const TerminalAnimationWindow = defineComponent({
  name: 'TerminalAnimationWindow',
  slots: Object as SlotsType<{ default?: Slot<TerminalContext> }>,
  props: {
    backgroundColor: String,
    minHeight: { type: String, default: '28rem' },
    animateOnVisible: { type: Boolean, default: true },
  },
  setup(p, { slots }) {
    const c = useTerminalAnimation()
    onMounted(() => {
      c.alwaysAnimate = !p.animateOnVisible
    })
    return () =>
      h(
        'div',
        {
          class: 'cu-term-window',
          style: { backgroundColor: p.backgroundColor, minHeight: p.minHeight },
        },
        slots.default?.(c),
      )
  },
})
export const TerminalAnimationContent = part('TerminalAnimationContent', 'div', 'cu-term-content')
export const TerminalAnimationBlinkingCursor = part(
  'TerminalAnimationBlinkingCursor',
  'span',
  'cu-term-cursor',
  { 'aria-hidden': true },
)
export const TerminalAnimationCommandBar = defineComponent({
  name: 'TerminalAnimationCommandBar',
  slots: Object as SlotsType<{ cursor?: Slot }>,
  setup(_, { slots }) {
    const c = useTerminalAnimation()
    return () =>
      h('div', { class: 'cu-term-command' }, [
        h('span', { class: 'cu-sr-only' }, c.currentTab.command),
        h('b', { 'aria-hidden': true }, '$ '),
        h('span', { 'aria-hidden': true }, c.commandTyped),
        c.showCursor && c.isTypingCommand
          ? (slots.cursor?.() ?? h(TerminalAnimationBlinkingCursor))
          : null,
      ])
  },
})
const colors: Record<string, string> = {
  'text-green-400': '#4ade80',
  'text-white': '#fff',
  'text-gray-400': '#9ca3af',
  'text-blue-400': '#60a5fa',
  'text-yellow-400': '#facc15',
  'text-cyan-400': '#22d3ee',
}
export const TerminalAnimationOutputLine = defineComponent({
  name: 'TerminalAnimationOutputLine',
  props: { line: { type: Object as PropType<TerminalLine>, required: true }, visible: Boolean },
  setup(p) {
    return () => {
      const color = p.line.color || ''
      const css =
        colors[color] ??
        color.match(/^text-\\[([^\\]]+)\\]$/)?.[1] ??
        (color.startsWith('text-') ? undefined : color)
      return h(
        'div',
        {
          class: ['cu-term-line', color.startsWith('text-') ? color : ''],
          style: { color: css, visibility: p.visible ? 'visible' : 'hidden' },
          'data-visible': p.visible,
        },
        p.line.text || ' ',
      )
    }
  },
})
export const TerminalAnimationOutput = defineComponent({
  name: 'TerminalAnimationOutput',
  slots: Object as SlotsType<{
    renderLine?: Slot<{ line: TerminalLine; index: number; visible: boolean }>
  }>,
  setup(_, { slots }) {
    const c = useTerminalAnimation()
    return () =>
      h(
        'div',
        { class: 'cu-term-output' },
        c.currentTab.lines.map(
          (line, i) =>
            slots.renderLine?.({ line, index: i, visible: i < c.visibleLines }) ??
            h(TerminalAnimationOutputLine, {
              key: c.activeTab + '-' + i,
              line,
              visible: i < c.visibleLines,
            }),
        ),
      )
  },
})
export const TerminalAnimationTrailingPrompt = defineComponent({
  name: 'TerminalAnimationTrailingPrompt',
  slots: Object as SlotsType<{ default?: Slot<TerminalContext> }>,
  setup(_, { slots }) {
    const c = useTerminalAnimation()
    return () =>
      c.complete
        ? h(
            'div',
            { class: 'cu-term-command' },
            slots.default?.(c) ?? [
              h('b', '$ '),
              c.showCursor ? h(TerminalAnimationBlinkingCursor) : null,
            ],
          )
        : null
  },
})
export const TerminalAnimationTabList = defineComponent({
  name: 'TerminalAnimationTabList',
  slots: Object as SlotsType<{ default?: Slot<TerminalContext> }>,
  setup(_, { slots }) {
    const c = useTerminalAnimation()
    return () =>
      h(
        'div',
        { class: 'cu-term-tabs', role: 'group', 'aria-label': 'Commands' },
        slots.default?.(c) ??
          c.tabs.map((_, i) => h(TerminalAnimationTabTrigger, { key: i, index: i })),
      )
  },
})
export const TerminalAnimationTabTrigger = defineComponent({
  name: 'TerminalAnimationTabTrigger',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { index: { type: Number, required: true }, asChild: Boolean },
  setup(p, { slots }) {
    const c = useTerminalAnimation()
    return () =>
      h(
        Primitive,
        {
          as: 'button',
          type: p.asChild ? undefined : 'button',
          asChild: p.asChild,
          'aria-pressed': p.index === c.activeTab,
          onClick: () => c.setActiveTab(p.index),
        },
        { default: () => slots.default?.() ?? c.tabs[p.index]?.label },
      )
  },
})
`;export{e as default};