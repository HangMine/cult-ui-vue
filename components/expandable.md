# Expandable Card · Cult UI Vue

Expand a compact order card to inspect shipment details, then collapse it in place.

Install expandable.json to use the component in your own layout. Choose Include demo (expandable-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/expandable/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/expandable.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/expandable-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/expandable.json
```

`src/cult-ui/items/expandable.ts`

Vite · `src/App.vue`

```ts
import { Expandable } from './cult-ui/items/expandable'
```

```vue
<script setup lang="ts">
import {
  Expandable,
  ExpandableCard,
  ExpandableTrigger,
  ExpandableContent,
} from './cult-ui/items/expandable'
</script>

<template>
  <Expandable>
    <ExpandableCard>
      <ExpandableTrigger>Order details</ExpandableTrigger>
      <ExpandableContent>Arriving on Friday</ExpandableContent>
    </ExpandableCard>
  </Expandable>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { Expandable } from '~~/src/cult-ui/items/expandable'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/expandable`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { Expandable } from 'cult-ui-vue/expandable'
import 'cult-ui-vue/styles/expandable.css'
```

```vue
<script setup lang="ts">
import {
  Expandable,
  ExpandableCard,
  ExpandableTrigger,
  ExpandableContent,
} from 'cult-ui-vue/expandable'
import 'cult-ui-vue/styles/expandable.css'
</script>

<template>
  <Expandable>
    <ExpandableCard>
      <ExpandableTrigger>Order details</ExpandableTrigger>
      <ExpandableContent>Arriving on Friday</ExpandableContent>
    </ExpandableCard>
  </Expandable>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/expandable-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./expandable-demo.json
```

`src/cult-ui/examples/expandable.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import ExpandableDemo from './cult-ui/examples/expandable.vue'
</script>

<template>
  <ExpandableDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import ExpandableDemo from '~~/src/cult-ui/examples/expandable.vue'
</script>

<template>
  <ExpandableDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `Expandable`
- `modelValue?: boolean`
- `expanded?: boolean`
- `transitionDuration?: number`
- `defaultExpanded?: boolean`
- `expandDirection?: ExpandDirection`
- `expandBehavior?: "push" | "replace"`
- `initialDelay?: number`
- `easeType?: ExpandEase`
- `@update:modelValue (...args: any[]) => void`
- `@toggle (...args: any[]) => void`
- `@update:expanded (...args: any[]) => void`
- `@expandStart (...args: any[]) => void`
- `@expandEnd (...args: any[]) => void`
- `@collapseStart (...args: any[]) => void`
- `@collapseEnd (...args: any[]) => void`
- `#default { isExpanded, toggleExpand }`

### `ExpandableContent`
- `stagger?: boolean`
- `preset?: string`
- `keepMounted?: boolean`
- `staggerChildren?: number`
- `animateIn?: ExpandAnimation`
- `animateOut?: ExpandAnimation`
- `#default`

### `ExpandableCard`
- `hoverToExpand?: boolean`
- `collapsedSize?: Dimensions`
- `expandedSize?: Dimensions`
- `expandDelay?: number`
- `collapseDelay?: number`
- `#default { isExpanded }`

### `ExpandableTrigger`
- `asChild?: boolean`

### `ExpandableCardHeader`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `ExpandableCardContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `ExpandableCardFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { Expandable, ExpandableCard, ExpandableCardHeader, ExpandableContent, ExpandableCardFooter, ExpandableTrigger } from './cult-ui/items/expandable'
import { ref } from 'vue'
import { ChevronDown, Box } from '@lucide/vue'
const expanded = ref(false)
const info = { Carrier: 'Express', Arrival: 'Friday, 12:00', Packages: '2 of 2' }
</script>
<template>
  <Expandable v-model:expanded="expanded" expand-direction="both">
    <ExpandableCard :collapsed-size="{ width: 306 }" :expanded-size="{ width: 410 }">
      <ExpandableCardHeader
        ><div style="display: flex; align-items: center; gap: 11px">
          <div class="stamp"><Box :size="20" /></div>
          <div>
            <b>Order #4821</b>
            <div style="color: var(--cu-dim); margin-top: 3px; font-size: 13px">In transit</div>
          </div>
        </div></ExpandableCardHeader
      >
      <ExpandableContent preset="slide-up" stagger>
        <div v-for="(value, key) in info" :key="key" class="receipt">
          <span>{{ key }}</span><b>{{ value }}</b>
        </div>
      </ExpandableContent>
      <ExpandableCardFooter
        ><ExpandableTrigger class="cu-action cu-subtle" style="width: 100%"
          >{{ expanded ? 'Hide details' : 'Track shipment'
          }}<ChevronDown
            :size="15"
            :style="{ transform: expanded ? 'rotate(180deg)' : 'none' }" /></ExpandableTrigger
      ></ExpandableCardFooter>
    </ExpandableCard>
  </Expandable>
</template>
<style scoped>
.stamp {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  background: #e1f7ec;
  color: #14634e;
  border-radius: 13px;
}
.receipt {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  padding: 10px 0;
  gap: 12px;
  border-top: 1px solid var(--cu-line);
}
.receipt span {
  color: var(--cu-dim);
}
</style>
```

## Component source · `expandable.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import {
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
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
