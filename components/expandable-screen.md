# Expandable Screen · Cult UI Vue

Open a full-screen canvas from a compact trigger and close it to return to the page.

Install expandable-screen.json to use the component in your own layout. Choose Include demo (expandable-screen-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/expandable-screen/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/expandable-screen.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/expandable-screen-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/expandable-screen.json
```

`src/cult-ui/items/expandable-screen.ts`

Vite · `src/App.vue`

```ts
import { ExpandableScreen } from './cult-ui/items/expandable-screen'
```

```vue
<script setup lang="ts">
import { ExpandableScreen, ExpandableScreenTrigger, ExpandableScreenContent } from './cult-ui/items/expandable-screen'
</script>

<template>
  <ExpandableScreen>
    <ExpandableScreenTrigger>Open canvas</ExpandableScreenTrigger>
    <ExpandableScreenContent aria-label="Canvas">Hello Vue</ExpandableScreenContent>
  </ExpandableScreen>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { ExpandableScreen } from '~~/src/cult-ui/items/expandable-screen'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/expandable-screen`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { ExpandableScreen } from 'cult-ui-vue/expandable-screen'
import 'cult-ui-vue/styles/expandable-screen.css'
```

```vue
<script setup lang="ts">
import { ExpandableScreen, ExpandableScreenTrigger, ExpandableScreenContent } from 'cult-ui-vue/expandable-screen'
import 'cult-ui-vue/styles/expandable-screen.css'
</script>

<template>
  <ExpandableScreen>
    <ExpandableScreenTrigger>Open canvas</ExpandableScreenTrigger>
    <ExpandableScreenContent aria-label="Canvas">Hello Vue</ExpandableScreenContent>
  </ExpandableScreen>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/expandable-screen-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./expandable-screen-demo.json
```

`src/cult-ui/examples/expandable-screen.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import ExpandableScreenDemo from './cult-ui/examples/expandable-screen.vue'
</script>

<template>
  <ExpandableScreenDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import ExpandableScreenDemo from '~~/src/cult-ui/examples/expandable-screen.vue'
</script>

<template>
  <ExpandableScreenDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `ExpandableScreen`
- `animationDuration?: number`
- `expanded?: boolean`
- `defaultExpanded?: boolean`
- `triggerRadius?: string`
- `contentRadius?: string`
- `lockScroll?: boolean`
- `layoutId?: string`
- `@update:expanded (...args: any[]) => void`
- `@expandChange (...args: any[]) => void`
- `#default { isExpanded, expand, collapse, layoutId, triggerRadius, contentRadius, animationDuration, origin, lockScroll }`

### `ExpandableScreenTrigger`
- `asChild?: boolean`

### `ExpandableScreenContent`
- `title?: string`
- `showCloseButton?: boolean`
- `closeButtonClassName?: string`
- `#default { isExpanded, expand, collapse, layoutId, triggerRadius, contentRadius, animationDuration, origin, lockScroll }`

### `ExpandableScreenBackground`
- `trigger?: string`
- `content?: string`
- `#content`
- `#trigger`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { ExpandableScreen, ExpandableScreenTrigger, ExpandableScreenContent } from './cult-ui/items/expandable-screen'
import { Maximize2 } from '@lucide/vue'
</script>
<template>
  <ExpandableScreen>
    <ExpandableScreenTrigger><Maximize2 :size="16" />Open canvas</ExpandableScreenTrigger>
    <ExpandableScreenContent aria-label="Canvas preview">
      <div
        style="
          height: 100%;
          display: grid;
          place-items: center;
          text-align: center;
          padding: 24px;
          background:
            radial-gradient(ellipse farthest-corner at 20% 100%, #96ffd6, transparent 66%),
            linear-gradient(148deg, #f4d0b8, #ccbae9, #a6ccd6);
          color: #173636;
        "
      >
        <div>
          <p style="font-size: 13px; letter-spacing: 0.18em">FIELD NOTES / 01</p>
          <h2 style="font-size: clamp(42px, 9vw, 130px); letter-spacing: -0.065em; margin: 0">
            Soft focus.
          </h2>
        </div>
      </div>
    </ExpandableScreenContent>
  </ExpandableScreen>
</template>
```

## Component source · `expandable-screen.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import {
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
            transform: `translate(${from.left - to.left}px,${from.top - to.top}px) scale(${from.width / to.width},${from.height / to.height})`,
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
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
