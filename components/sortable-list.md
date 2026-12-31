# Sortable List · Cult UI Vue

Drag tasks into a new order, mark them complete and reset the list to its starting state.

Install sortable-list.json to use the component in your own layout. Choose Include demo (sortable-list-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/sortable-list/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/sortable-list.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/sortable-list-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/sortable-list.json
```

`src/cult-ui/items/sortable-list.ts`

Vite · `src/App.vue`

```ts
import { SortableList } from './cult-ui/items/sortable-list'
```

```vue
<script setup lang="ts">
import { SortableList } from './cult-ui/items/sortable-list'
import { ref } from 'vue'
const seed = () => [
  { id: 1, text: 'Choose a palette', description: 'Design', checked: true },
  { id: 2, text: 'Review motion', description: 'Prototype', checked: false },
  { id: 3, text: 'Run accessibility checks', description: 'QA', checked: false },
]
const items = ref(seed())
</script>
<template>
  <div style="width: min(100%, 420px); display: grid; gap: 12px">
    <SortableList v-model="items" />
    <div class="cu-inline" style="justify-content: space-between">
      <small style="opacity: 0.8"
        >{{ items.filter((i) => i.checked).length }} of {{ items.length }} complete</small
      >
      <button class="cu-action cu-subtle" @click="items = seed()">Reset</button>
    </div>
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { SortableList } from '~~/src/cult-ui/items/sortable-list'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/sortable-list`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { SortableList } from 'cult-ui-vue/sortable-list'
import 'cult-ui-vue/styles/sortable-list.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/sortable-list.css'
import { SortableList } from 'cult-ui-vue/sortable-list'
import { ref } from 'vue'
const seed = () => [
  { id: 1, text: 'Choose a palette', description: 'Design', checked: true },
  { id: 2, text: 'Review motion', description: 'Prototype', checked: false },
  { id: 3, text: 'Run accessibility checks', description: 'QA', checked: false },
]
const items = ref(seed())
</script>
<template>
  <div style="width: min(100%, 420px); display: grid; gap: 12px">
    <SortableList v-model="items" />
    <div class="cu-inline" style="justify-content: space-between">
      <small style="opacity: 0.8"
        >{{ items.filter((i) => i.checked).length }} of {{ items.length }} complete</small
      >
      <button class="cu-action cu-subtle" @click="items = seed()">Reset</button>
    </div>
  </div>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/sortable-list-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./sortable-list-demo.json
```

`src/cult-ui/examples/sortable-list.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import SortableListDemo from './cult-ui/examples/sortable-list.vue'
</script>

<template>
  <SortableListDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import SortableListDemo from '~~/src/cult-ui/examples/sortable-list.vue'
</script>

<template>
  <SortableListDemo />
</template>
```

These demos provide UI and local interactions. Connect your own services in the host app.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `SortableList`
- `items?: SortItem[]`
- `modelValue?: SortItem[]`
- `defaultItems?: SortItem[]`
- `setItems?: ((items: SortItem[]) => void)`
- `disabled?: boolean`
- `@update:modelValue (v: SortItem[]) => void`
- `@completeItem (id: number) => void`
- `@removeItem (id: number) => void`
- `@update:items (v: SortItem[]) => void`
- `@reorder (v: SortItem[]) => void`
- `#default { item, order, onCompleteItem, onRemoveItem, move }`
- `#extra { item }`

### `SortableListItem`
- `item: SortItem` (required)
- `order: number` (required)
- `isExpanded?: boolean`
- `handleDrag?: (() => void)`
- `@completeItem (id: number) => void`
- `@removeItem (id: number) => void`
- `#extra { item }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { SortableList } from './cult-ui/items/sortable-list'
import { ref } from 'vue'
const seed = () => [
  { id: 1, text: 'Choose a palette', description: 'Design', checked: true },
  { id: 2, text: 'Review motion', description: 'Prototype', checked: false },
  { id: 3, text: 'Run accessibility checks', description: 'QA', checked: false },
]
const items = ref(seed())
</script>
<template>
  <div style="width: min(100%, 420px); display: grid; gap: 12px">
    <SortableList v-model="items" />
    <div class="cu-inline" style="justify-content: space-between">
      <small style="opacity: 0.8"
        >{{ items.filter((i) => i.checked).length }} of {{ items.length }} complete</small
      >
      <button class="cu-action cu-subtle" @click="items = seed()">Reset</button>
    </div>
  </div>
</template>
```

## Component source · `sortable-list.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export { default as SortableListItem } from '../shared/SortableListItem.vue'
</script>
<script setup lang="ts">
import { provide, ref, computed, useTemplateRef } from 'vue'
import { sortKey, type SortItem } from '../shared/sort'
import SortItemRow from '../shared/SortableListItem.vue'
import { useControllable } from '../shared/model'
const p = withDefaults(
  defineProps<{
    items?: SortItem[]
    modelValue?: SortItem[]
    defaultItems?: SortItem[]
    setItems?: (items: SortItem[]) => void
    disabled?: boolean
  }>(),
  { defaultItems: () => [] },
)
const emit = defineEmits<{
  'update:modelValue': [v: SortItem[]]
  'update:items': [v: SortItem[]]
  completeItem: [id: number]
  removeItem: [id: number]
  reorder: [v: SortItem[]]
}>()
const list = useControllable(
  () => p.modelValue ?? p.items,
  p.defaultItems,
  (v) => {
    emit('update:modelValue', v)
    emit('update:items', v)
    p.setItems?.(v)
  },
)
const root = useTemplateRef('root')
const dragging = ref<number>(),
  target = ref<number>(),
  message = ref('')
function remove(id: number) {
  if (p.disabled) return
  list.value = list.value.filter((v) => v.id !== id)
  emit('removeItem', id)
}
function complete(id: number) {
  if (p.disabled) return
  list.value = list.value.map((v) => (v.id !== id ? v : { ...v, checked: !v.checked }))
  emit('completeItem', id)
}
function move(id: number, to: number) {
  if (p.disabled) return
  const rows = list.value.slice()
  const index = rows.findIndex((v) => v.id === id)
  if (index < 0 || to < 0 || to >= rows.length || index === to) return
  const [item] = rows.splice(index, 1)
  if (!item) return
  rows.splice(to, 0, item)
  list.value = rows
  emit('reorder', rows)
  message.value = item.text + ' moved to ' + (to + 1) + ' of ' + rows.length
}
function start(id: number, e: PointerEvent) {
  if (p.disabled || e.button !== 0 || !e.isPrimary) return
  const handle = e.currentTarget as HTMLElement
  handle.setPointerCapture(e.pointerId)
  dragging.value = target.value = id
}
function hover(e: PointerEvent) {
  if (dragging.value === undefined || !root.value) return
  const nodes = root.value.querySelectorAll<HTMLElement>('[data-sort-id]')
  let closest = Infinity
  for (const el of nodes) {
    const box = el.getBoundingClientRect()
    const delta = Math.abs(e.clientY - box.top - box.height / 2)
    if (delta < closest) {
      closest = delta
      target.value = Number(el.dataset.sortId)
    }
  }
}
function cancel() {
  dragging.value = target.value = undefined
}
function finish(e: PointerEvent) {
  if (dragging.value === undefined) return
  hover(e)
  move(
    dragging.value,
    list.value.findIndex((x) => x.id === target.value),
  )
  cancel()
}
provide(sortKey, { start, move, disabled: computed(() => p.disabled) })
</script>
<template>
  <div
    ref="root"
    class="cu-sort-wrap"
    @pointermove="hover"
    @pointerup="finish"
    @pointercancel="cancel"
    @lostpointercapture="cancel"
    @keydown.esc="cancel"
  >
    <TransitionGroup name="cu-sort" tag="ol" class="cu-sort-list">
      <li
        v-for="(item, order) of list"
        :key="item.id"
        :data-sort-id="item.id"
        :data-drag="item.id === dragging"
        :data-target="item.id === target"
        class="cu-sort-row"
      >
        <slot
          :item="item"
          :order="order"
          :on-complete-item="complete"
          :on-remove-item="remove"
          :move="(to: number) => move(item.id, to)"
        >
          <SortItemRow :item="item" :order="order" @complete-item="complete" @remove-item="remove"
            ><template v-if="$slots.extra" #extra><slot name="extra" :item="item" /></template
          ></SortItemRow>
        </slot>
      </li>
    </TransitionGroup>
    <span class="cu-sr-only" role="status">{{ message }}</span>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
