# Terminal Animation · Cult UI Vue

Play a scripted terminal session and switch tabs to compare command sequences.

Install terminal-animation.json to use the component in your own layout. Choose Include demo (terminal-animation-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/terminal-animation/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/terminal-animation.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/terminal-animation-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/terminal-animation.json
```

`src/cult-ui/items/terminal-animation.ts`

Vite · `src/App.vue`

```ts
import { TerminalAnimationRoot } from './cult-ui/items/terminal-animation'
```

```vue
<script setup lang="ts">
import { TerminalAnimationRoot } from './cult-ui/items/terminal-animation'
const tabs = [{
  label: 'build',
  command: 'pnpm build',
  lines: [{ text: 'Build complete.', color: '#73edb9' }],
}]
</script>

<template>
  <TerminalAnimationRoot :tabs="tabs" always-dark />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { TerminalAnimationRoot } from '~~/src/cult-ui/items/terminal-animation'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/terminal-animation`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { TerminalAnimationRoot } from 'cult-ui-vue/terminal-animation'
import 'cult-ui-vue/styles/terminal-animation.css'
```

```vue
<script setup lang="ts">
import { TerminalAnimationRoot } from 'cult-ui-vue/terminal-animation'
import 'cult-ui-vue/styles/terminal-animation.css'
const tabs = [{
  label: 'build',
  command: 'pnpm build',
  lines: [{ text: 'Build complete.', color: '#73edb9' }],
}]
</script>

<template>
  <TerminalAnimationRoot :tabs="tabs" always-dark />
</template>
```

### Source with demo

`Vue ^3.5.22` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/terminal-animation-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./terminal-animation-demo.json
```

`src/cult-ui/examples/terminal-animation.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import TerminalAnimationRootDemo from './cult-ui/examples/terminal-animation.vue'
</script>

<template>
  <TerminalAnimationRootDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import TerminalAnimationRootDemo from '~~/src/cult-ui/examples/terminal-animation.vue'
</script>

<template>
  <TerminalAnimationRootDemo />
</template>
```

These demos provide UI and local interactions. Connect your own services in the host app.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `TerminalAnimationRoot`
- `tabs?: TabContent[]`
- `alwaysDark?: boolean`
- `hideCursorOnComplete?: boolean`
- `modelValue?: number`
- `activeTab?: number`
- `defaultActiveTab?: number`
- `backgroundImage?: string`
- `@update:modelValue (...args: any[]) => void`
- `@complete (...args: any[]) => void`
- `@activeTabChange (...args: any[]) => void`
- `@update:activeTab (...args: any[]) => void`
- `#default { activeTab, setActiveTab, commandTyped, isTypingCommand, showCursor, visibleLines, currentTab, tabs, complete, id, replay, alwaysAnimate }`

### `TerminalAnimationBackgroundGradient`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TerminalAnimationContainer`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TerminalAnimationWindow`
- `minHeight?: string`
- `animateOnVisible?: boolean`
- `backgroundColor?: string`
- `#default { activeTab, setActiveTab, commandTyped, isTypingCommand, showCursor, visibleLines, currentTab, tabs, complete, id, replay, alwaysAnimate }`

### `TerminalAnimationContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TerminalAnimationBlinkingCursor`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TerminalAnimationCommandBar`
- `#cursor`

### `TerminalAnimationOutputLine`
- `line: TerminalLine` (required)
- `visible?: boolean`

### `TerminalAnimationOutput`
- `#renderLine { line, index, visible }`

### `TerminalAnimationTrailingPrompt`
- `#default { activeTab, setActiveTab, commandTyped, isTypingCommand, showCursor, visibleLines, currentTab, tabs, complete, id, replay, alwaysAnimate }`

### `TerminalAnimationTabList`
- `#default { activeTab, setActiveTab, commandTyped, isTypingCommand, showCursor, visibleLines, currentTab, tabs, complete, id, replay, alwaysAnimate }`

### `TerminalAnimationTabTrigger`
- `index: number` (required)
- `asChild?: boolean`
- `#default`

### `TerminalAnimation`
- `tabs?: TabContent[]`
- `alwaysDark?: boolean`
- `hideCursorOnComplete?: boolean`
- `modelValue?: number`
- `activeTab?: number`
- `defaultActiveTab?: number`
- `backgroundImage?: string`
- `@update:modelValue (...args: any[]) => void`
- `@complete (...args: any[]) => void`
- `@activeTabChange (...args: any[]) => void`
- `@update:activeTab (...args: any[]) => void`
- `#default { activeTab, setActiveTab, commandTyped, isTypingCommand, showCursor, visibleLines, currentTab, tabs, complete, id, replay, alwaysAnimate }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { TerminalAnimationRoot, TerminalAnimationBackgroundGradient, TerminalAnimationContainer, TerminalAnimationWindow, TerminalAnimationContent, TerminalAnimationCommandBar, TerminalAnimationOutput, TerminalAnimationTrailingPrompt, TerminalAnimationTabList, TerminalAnimationTabTrigger } from './cult-ui/items/terminal-animation'
const tabs = [
  {
    label: 'create',
    command: 'pnpm create vite studio --template vue-ts',
    lines: [
      { text: '◇ Scaffolding project…', delay: 450 },
      { text: '✓ Studio is ready.', color: '#73edb9' },
    ],
  },
  {
    label: 'dev',
    command: 'pnpm dev',
    lines: [
      { text: 'VITE  ready in 209 ms', color: '#b3a1ff' },
      { text: '➜ Local  http://localhost:5173/', color: '#86e8f8' },
    ],
  },
  {
    label: 'build',
    command: 'pnpm build',
    lines: [
      { text: 'Transforming modules…', delay: 450 },
      { text: '✓ Build complete.', color: '#7af59e' },
    ],
  },
]
</script>
<template>
  <TerminalAnimationRoot :tabs="tabs" always-dark>
    <TerminalAnimationBackgroundGradient />
    <TerminalAnimationContainer
      ><TerminalAnimationWindow min-height="240px">
        <TerminalAnimationTabList>
          <TerminalAnimationTabTrigger v-for="(tab, i) of tabs" :key="tab.label" :index="i">{{
            tab.label
          }}</TerminalAnimationTabTrigger>
        </TerminalAnimationTabList>
        <TerminalAnimationContent
          ><TerminalAnimationCommandBar /><TerminalAnimationOutput /><TerminalAnimationTrailingPrompt
        /></TerminalAnimationContent> </TerminalAnimationWindow
    ></TerminalAnimationContainer>
  </TerminalAnimationRoot>
</template>
```

## Component source · `terminal-animation.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import {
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
        color.match(/^text-\[([^\]]+)\]$/)?.[1] ??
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
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
