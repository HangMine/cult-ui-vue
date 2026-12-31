# Family Drawer · Cult UI Vue

Navigate between wallet views inside a bottom drawer and return without closing it.

Install family-drawer.json to use the component in your own layout. Choose Include demo (family-drawer-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/family-drawer/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/family-drawer.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/family-drawer-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/family-drawer.json
```

`src/cult-ui/items/family-drawer.ts`

Vite · `src/App.vue`

```ts
import { FamilyDrawerRoot } from './cult-ui/items/family-drawer'
```

```vue
<script setup lang="ts">
import {
  FamilyDrawerRoot,
  FamilyDrawerTrigger,
  FamilyDrawerPortal,
  FamilyDrawerOverlay,
  FamilyDrawerContent,
  FamilyDrawerHeader,
  FamilyDrawerClose,
} from './cult-ui/items/family-drawer'
</script>

<template>
  <FamilyDrawerRoot>
    <FamilyDrawerTrigger>Wallet</FamilyDrawerTrigger>
    <FamilyDrawerPortal>
      <FamilyDrawerOverlay />
      <FamilyDrawerContent>
        <FamilyDrawerHeader title="Wallet" description="Recent payments" />
        <FamilyDrawerClose />
      </FamilyDrawerContent>
    </FamilyDrawerPortal>
  </FamilyDrawerRoot>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { FamilyDrawerRoot } from '~~/src/cult-ui/items/family-drawer'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/family-drawer`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { FamilyDrawerRoot } from 'cult-ui-vue/family-drawer'
import 'cult-ui-vue/styles/family-drawer.css'
```

```vue
<script setup lang="ts">
import {
  FamilyDrawerRoot,
  FamilyDrawerTrigger,
  FamilyDrawerPortal,
  FamilyDrawerOverlay,
  FamilyDrawerContent,
  FamilyDrawerHeader,
  FamilyDrawerClose,
} from 'cult-ui-vue/family-drawer'
import 'cult-ui-vue/styles/family-drawer.css'
</script>

<template>
  <FamilyDrawerRoot>
    <FamilyDrawerTrigger>Wallet</FamilyDrawerTrigger>
    <FamilyDrawerPortal>
      <FamilyDrawerOverlay />
      <FamilyDrawerContent>
        <FamilyDrawerHeader title="Wallet" description="Recent payments" />
        <FamilyDrawerClose />
      </FamilyDrawerContent>
    </FamilyDrawerPortal>
  </FamilyDrawerRoot>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/family-drawer-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./family-drawer-demo.json
```

`src/cult-ui/examples/family-drawer.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import FamilyDrawerRootDemo from './cult-ui/examples/family-drawer.vue'
</script>

<template>
  <FamilyDrawerRootDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import FamilyDrawerRootDemo from '~~/src/cult-ui/examples/family-drawer.vue'
</script>

<template>
  <FamilyDrawerRootDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `FamilyDrawerRoot`
- `defaultOpen?: boolean`
- `open?: boolean`
- `defaultView?: string`
- `view?: string`
- `views?: ViewsRegistry`
- `@update:open (...args: any[]) => void`
- `@openChange (...args: any[]) => void`
- `@update:view (...args: any[]) => void`
- `@viewChange (...args: any[]) => void`
- `#default { isOpen, view, setView, setOpen, opacityDuration, views, bounds }`

### `FamilyDrawerTrigger`
- `asChild?: boolean`

### `FamilyDrawerPortal`
- `to?: string | HTMLElement`
- `disabled?: boolean`
- `defer?: boolean`
- `forceMount?: boolean`
- `#default`

### `FamilyDrawerContent`
- `asChild?: boolean`
- `#default { isOpen, view, setView, setOpen, opacityDuration, views, bounds }`

### `FamilyDrawerAnimatedWrapper`
- `#default { isOpen, view, setView, setOpen, opacityDuration, views, bounds }`

### `FamilyDrawerAnimatedContent`
- `#default { isOpen, view, setView, setOpen, opacityDuration, views, bounds }`

### `FamilyDrawerClose`
- `asChild?: boolean`
- `#default`

### `FamilyDrawerHeader`
- `title?: string`
- `description?: string`
- `icon?: Component`
- `#icon`
- `#default`

### `FamilyDrawerButton`
- `asChild?: boolean`

### `FamilyDrawerSecondaryButton`
- `asChild?: boolean`

### `FamilyDrawerViewContent`
- `views?: ViewsRegistry`
- `#default { isOpen, view, setView, setOpen, opacityDuration, views, bounds }`
- `#[view] { isOpen, view, setView, setOpen, opacityDuration, views, bounds }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { FamilyDrawerRoot, FamilyDrawerTrigger, FamilyDrawerPortal, FamilyDrawerContent, FamilyDrawerOverlay, FamilyDrawerAnimatedWrapper, FamilyDrawerAnimatedContent, FamilyDrawerClose, FamilyDrawerHeader, FamilyDrawerButton, FamilyDrawerSecondaryButton } from './cult-ui/items/family-drawer'
import { ref } from 'vue'
import { Wallet, History, Check } from '@lucide/vue'
const open = ref(false),
  view = ref('default')
</script>
<template>
  <FamilyDrawerRoot v-model:open="open" v-model:view="view" @open-change="view = 'default'">
    <FamilyDrawerTrigger><Wallet :size="16" />Manage wallet</FamilyDrawerTrigger>
    <FamilyDrawerPortal>
      <FamilyDrawerOverlay />
      <FamilyDrawerContent>
        <FamilyDrawerClose />
        <FamilyDrawerAnimatedWrapper>
          <FamilyDrawerAnimatedContent>
            <template v-if="view === 'default'">
              <FamilyDrawerHeader
                :icon="Wallet"
                title="Studio wallet"
                description="Choose what you want to see."
              />
              <FamilyDrawerButton @click="view = 'activity'">View activity</FamilyDrawerButton>
              <FamilyDrawerSecondaryButton @click="open = false">Done</FamilyDrawerSecondaryButton>
            </template>
            <template v-else>
              <FamilyDrawerHeader
                :icon="History"
                title="Activity"
                description="Recent activity in your demo wallet."
              />
              <div style="display: grid; gap: 14px; padding: 6px 0 18px">
                <div
                  v-for="label in ['Workspace setup', 'Invite accepted', 'Report saved']"
                  :key="label"
                  class="cu-inline"
                >
                  <Check :size="16" />{{ label }}
                </div>
              </div>
              <FamilyDrawerSecondaryButton @click="view = 'default'"
                >Back to wallet</FamilyDrawerSecondaryButton
              >
            </template>
          </FamilyDrawerAnimatedContent>
        </FamilyDrawerAnimatedWrapper>
      </FamilyDrawerContent>
    </FamilyDrawerPortal>
  </FamilyDrawerRoot>
</template>
```

## Component source · `family-drawer.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { withNativeAttrs } from '../shared/native-attrs'
import {
  type Slot,
  type SlotsType,
  defineComponent,
  h,
  provide,
  inject,
  mergeProps,
  ref,
  reactive,
  watch,
  nextTick,
  onMounted,
  onBeforeUnmount,
  type Component,
  type InjectionKey,
  type PropType,
} from 'vue'
import {
  DialogRoot,
  DialogPortal,
  DialogTrigger,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  Primitive,
} from 'reka-ui'
import { X } from '@lucide/vue'
import { useControllable } from '../shared/model'
export type ViewsRegistry = Record<string, Component>
export interface FamilyDrawerContext {
  isOpen: boolean
  view: string
  setView: (name: string) => void
  setOpen: (value: boolean) => void
  opacityDuration: number
  views?: ViewsRegistry
  bounds: { width: number; height: number }
}
const key: InjectionKey<FamilyDrawerContext> = Symbol('FamilyDrawer')
export function useFamilyDrawer() {
  const ctx = inject(key)
  if (!ctx) throw new Error('FamilyDrawer components require FamilyDrawerRoot')
  return ctx
}
export const FamilyDrawerRoot = defineComponent({
  name: 'FamilyDrawerRoot',
  slots: Object as SlotsType<{ default?: Slot<FamilyDrawerContext> }>,
  props: {
    open: { type: Boolean, default: undefined },
    defaultOpen: Boolean,
    defaultView: { type: String, default: 'default' },
    view: String,
    views: Object as PropType<ViewsRegistry>,
  },
  emits: ['update:open', 'openChange', 'update:view', 'viewChange'],
  setup(p, { slots, emit, expose }) {
    const open = useControllable(
      () => p.open,
      p.defaultOpen,
      (v) => {
        emit('update:open', v)
        emit('openChange', v)
      },
    )
    const view = useControllable(
      () => p.view,
      p.defaultView,
      (v) => {
        emit('update:view', v)
        emit('viewChange', v)
      },
    )
    const state = reactive<FamilyDrawerContext>({
      get isOpen() {
        return open.value
      },
      get view() {
        return view.value
      },
      setView: (v) => (view.value = v),
      setOpen: (v) => (open.value = v),
      opacityDuration: 0.2,
      get views() {
        return p.views
      },
      bounds: { height: 0, width: 0 },
    })
    provide(key, state)
    expose(state)
    return () =>
      h(
        DialogRoot,
        { open: open.value, 'onUpdate:open': state.setOpen },
        { default: () => slots.default?.(state) },
      )
  },
})
export const FamilyDrawerPortal = DialogPortal
export const FamilyDrawerTrigger = defineComponent({
  name: 'FamilyDrawerTrigger',
  props: { asChild: Boolean },
  setup(p, { slots }) {
    return () =>
      h(
        DialogTrigger,
        { asChild: p.asChild, class: p.asChild ? undefined : 'cu-action cu-subtle cu-family-trigger' },
        slots,
      )
  },
})
export const FamilyDrawerOverlay = defineComponent({
  name: 'FamilyDrawerOverlay',
  setup(_, { slots }) {
    return () => h(DialogOverlay, { class: 'cu-family-overlay' }, slots)
  },
})
export const FamilyDrawerContent = defineComponent({
  name: 'FamilyDrawerContent',
  slots: Object as SlotsType<{ default?: Slot<FamilyDrawerContext> }>,
  props: { asChild: Boolean },
  setup(p, { slots }) {
    const ctx = useFamilyDrawer(),
      drag = ref(0)
    let start = 0
    function begin(e: PointerEvent) {
      if (e.button !== 0) return
      start = e.clientY
      ;(e.currentTarget as Element).setPointerCapture(e.pointerId)
    }
    function move(e: PointerEvent) {
      if ((e.currentTarget as Element).hasPointerCapture(e.pointerId))
        drag.value = Math.max(0, e.clientY - start)
    }
    function end() {
      if (drag.value > 85) ctx.setOpen(false)
      drag.value = 0
    }
    return () =>
      h(
        DialogContent,
        {
          asChild: p.asChild,
          class: 'cu-family-drawer',
          style: { translate: '0 ' + drag.value + 'px', transition: drag.value ? 'none' : undefined },
        },
        p.asChild
          ? slots
          : {
              default: () => [
                h('div', {
                  class: 'cu-drawer-grip',
                  'aria-hidden': true,
                  onPointerdown: begin,
                  onPointermove: move,
                  onPointerup: end,
                  onPointercancel: () => (drag.value = 0),
                }),
                slots.default?.(ctx),
              ],
            },
      )
  },
})
export const FamilyDrawerAnimatedWrapper = defineComponent({
  name: 'FamilyDrawerAnimatedWrapper',
  slots: Object as SlotsType<{ default?: Slot<FamilyDrawerContext> }>,
  setup(_, { slots }) {
    const ctx = useFamilyDrawer()
    const body = ref<HTMLElement>()
    let observer: ResizeObserver | undefined
    onMounted(() => {
      if (!body.value || typeof ResizeObserver === 'undefined') return
      observer = new ResizeObserver(([entry]) => {
        if (!entry) return
        const h = Math.ceil(entry.contentRect.height)
        ctx.opacityDuration = Math.min(0.27, 0.15 + Math.abs(ctx.bounds.height - h) / 1000)
        ctx.bounds = { height: h, width: entry.contentRect.width }
      })
      observer.observe(body.value)
    })
    onBeforeUnmount(() => observer?.disconnect())
    return () =>
      h(
        'div',
        {
          class: 'cu-drawer-wrap',
          style: { height: ctx.bounds.height ? ctx.bounds.height + 'px' : 'auto' },
        },
        [h('div', { ref: body }, slots.default?.(ctx))],
      )
  },
})
export const FamilyDrawerAnimatedContent = defineComponent({
  name: 'FamilyDrawerAnimatedContent',
  slots: Object as SlotsType<{ default?: Slot<FamilyDrawerContext> }>,
  setup(_, { slots }) {
    const ctx = useFamilyDrawer()
    return () =>
      h(
        'div',
        {
          class: 'cu-drawer-view',
          key: ctx.view,
          style: { animationDuration: ctx.opacityDuration + 's' },
        },
        slots.default?.(ctx),
      )
  },
})
export const FamilyDrawerClose = defineComponent({
  name: 'FamilyDrawerClose',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { asChild: Boolean },
  setup(p, { slots }) {
    return () =>
      h(
        DialogClose,
        {
          asChild: p.asChild,
          'aria-label': 'Close',
          class: p.asChild ? undefined : 'cu-drawer-close cu-icon-btn',
        },
        { default: () => slots.default?.() ?? h(X, { size: 17 }) },
      )
  },
})
export const FamilyDrawerTitle = defineComponent({
  name: 'FamilyDrawerTitle',
  setup(_, { slots }) {
    return () => h(DialogTitle, { class: 'cu-drawer-title' }, slots)
  },
})
export const FamilyDrawerDescription = defineComponent({
  name: 'FamilyDrawerDescription',
  setup(_, { slots }) {
    return () => h(DialogDescription, { class: 'cu-card-description' }, slots)
  },
})
export const FamilyDrawerHeader = defineComponent({
  name: 'FamilyDrawerHeader',
  slots: Object as SlotsType<{ icon?: Slot; default?: Slot }>,
  props: { icon: [Object, Function] as PropType<Component>, title: String, description: String },
  setup(p, { slots }) {
    return () =>
      h('header', { class: 'cu-drawer-header' }, [
        slots.icon?.() ?? (p.icon ? h(p.icon, { size: 28 }) : null),
        h(FamilyDrawerTitle, null, { default: () => p.title }),
        h(FamilyDrawerDescription, null, { default: () => p.description }),
        slots.default?.(),
      ])
  },
})
function drawerButton(secondary = false) {
  return withNativeAttrs(
    'button',
    defineComponent({
      name: secondary ? 'FamilyDrawerSecondaryButton' : 'FamilyDrawerButton',
      props: { asChild: Boolean },
      setup(p, { slots }) {
        return () =>
          h(
            Primitive,
            {
              as: 'button',
              asChild: p.asChild,
              type: p.asChild ? undefined : 'button',
              class: ['cu-action cu-drawer-btn', { 'cu-subtle': secondary }],
            },
            slots,
          )
      },
    }),
  )
}
export const FamilyDrawerButton = drawerButton()
export const FamilyDrawerSecondaryButton = drawerButton(true)
export const FamilyDrawerViewContent = defineComponent({
  name: 'FamilyDrawerViewContent',
  slots: Object as SlotsType<{
    default?: Slot<FamilyDrawerContext>
    [view: string]: Slot<FamilyDrawerContext> | undefined
  }>,
  props: { views: Object as PropType<ViewsRegistry> },
  setup(p, { slots }) {
    const ctx = useFamilyDrawer()
    return () => {
      const component = (p.views ?? ctx.views)?.[ctx.view]
      return component
        ? h(component, { key: ctx.view })
        : (slots[ctx.view]?.(ctx) ?? slots.default?.(ctx))
    }
  },
})
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
