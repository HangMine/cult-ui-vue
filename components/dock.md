# MacOS Dock · Cult UI Vue

Move across app icons to magnify the nearest items, then select an app from the dock.

Install dock.json to use the component in your own layout. Choose Include demo (dock-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/dock/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/dock.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/dock-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/dock.json
```

`src/cult-ui/items/dock.ts`

Vite · `src/App.vue`

```ts
import { Dock } from './cult-ui/items/dock'
```

```vue
<script setup lang="ts">
import { Dock, DockCard } from './cult-ui/items/dock'
</script>

<template>
  <Dock>
    <DockCard id="mail" aria-label="Mail">M</DockCard>
    <DockCard id="docs" aria-label="Documents">D</DockCard>
  </Dock>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { Dock } from '~~/src/cult-ui/items/dock'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/dock`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { Dock } from 'cult-ui-vue/dock'
import 'cult-ui-vue/styles/dock.css'
```

```vue
<script setup lang="ts">
import { Dock, DockCard } from 'cult-ui-vue/dock'
import 'cult-ui-vue/styles/dock.css'
</script>

<template>
  <Dock>
    <DockCard id="mail" aria-label="Mail">M</DockCard>
    <DockCard id="docs" aria-label="Documents">D</DockCard>
  </Dock>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/dock-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./dock-demo.json
```

`src/cult-ui/examples/dock.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import DockDemo from './cult-ui/examples/dock.vue'
</script>

<template>
  <DockDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import DockDemo from '~~/src/cult-ui/examples/dock.vue'
</script>

<template>
  <DockDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `Dock`
- `size?: number`
- `magnification?: number`
- `distance?: number`
- `@change (...args: any[]) => void`
- `#default`

### `DockCard`
- `id: string` (required)
- `#default { open }`

### `DockCardInner`
- `id: string` (required)
- `src: string` (required)
- `#default`

### `DockDivider`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { Dock, DockCard, DockCardInner, DockDivider } from './cult-ui/items/dock'
import { ref } from 'vue'
import { Mail, Compass, Layers, CalendarDays, Folder } from '@lucide/vue'
const selected = ref('')
const apps = [
  { name: 'Mail', color: '#248afb', icon: Mail, mark: 'M' },
  { name: 'Compass', color: '#05ae93', icon: Compass, mark: 'C' },
  { name: 'Layers', color: '#985aff', icon: Layers, mark: 'L' },
  { name: 'Events', color: '#ff545c', icon: CalendarDays, mark: '24' },
  { name: 'Files', color: '#efa235', icon: Folder, mark: 'F' },
]
function image(color: string, mark: string) {
  return (
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><defs><linearGradient id="b" x2=".24" y2="1"><stop stop-color="white" stop-opacity=".38"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient></defs><rect width="60" height="60" rx="15" fill="${color}"/><rect width="60" height="60" rx="15" fill="url(#b)"/><text x="30" y="41" text-anchor="middle" font-family="sans-serif" font-size="32" font-weight="bold" fill="white">${mark}</text></svg>`,
    )
  )
}
</script>
<template>
  <Dock @change="selected = $event">
    <template v-for="(app, i) in apps" :key="app.name">
      <DockDivider v-if="i === 4" />
      <DockCard :id="String(i)" :aria-label="app.name" :title="app.name">
        <DockCardInner :id="String(i)" :src="image(app.color, app.mark)"
          ><component :is="app.icon" style="color: #292939" :size="22"
        /></DockCardInner>
      </DockCard>
    </template>
  </Dock>
</template>
```

## Component source · `dock.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import {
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
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
