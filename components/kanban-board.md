# Kanban Board · Cult UI Vue

Move task cards between columns and keep the board in sync with v-model.

Install kanban-board.json to use the component in your own layout. Choose Include demo (kanban-board-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/kanban-board/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/kanban-board.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/kanban-board-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/kanban-board.json
```

`src/cult-ui/items/kanban-board.ts`

Vite · `src/App.vue`

```ts
import { KanbanBoard } from './cult-ui/items/kanban-board'
```

```vue
<script setup lang="ts">
import { KanbanBoard } from './cult-ui/items/kanban-board'
</script>

<template>
  <KanbanBoard
    :default-columns="[
      { id: 'todo', status: 'todo', title: 'To do',
        cards: [{ id: 'docs', title: 'Update the guide' }] },
      { id: 'done', status: 'done', title: 'Done', cards: [] },
    ]"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { KanbanBoard } from '~~/src/cult-ui/items/kanban-board'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/kanban-board`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { KanbanBoard } from 'cult-ui-vue/kanban-board'
import 'cult-ui-vue/styles/kanban-board.css'
```

```vue
<script setup lang="ts">
import { KanbanBoard } from 'cult-ui-vue/kanban-board'
import 'cult-ui-vue/styles/kanban-board.css'
</script>

<template>
  <KanbanBoard
    :default-columns="[
      { id: 'todo', status: 'todo', title: 'To do',
        cards: [{ id: 'docs', title: 'Update the guide' }] },
      { id: 'done', status: 'done', title: 'Done', cards: [] },
    ]"
  />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/kanban-board-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./kanban-board-demo.json
```

`src/cult-ui/examples/kanban-board.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import KanbanBoardDemo from './cult-ui/examples/kanban-board.vue'
</script>

<template>
  <KanbanBoardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import KanbanBoardDemo from '~~/src/cult-ui/examples/kanban-board.vue'
</script>

<template>
  <KanbanBoardDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `KanbanBoard`
- `columns?: ColumnData[]`
- `modelValue?: ColumnData[]`
- `defaultColumns?: ColumnData[]`
- `disabled?: boolean`
- `@drop (id: string, from: ColumnStatus, to: ColumnStatus, index: number) => void`
- `@update:modelValue (v: ColumnData[]) => void`
- `@update:columns (v: ColumnData[]) => void`
- `#card { card, column, index }`
- `#header { column }`

### `Column`
- `column: ColumnData` (required)
- `dragState?: DragState`
- `setDragState?: ((s: DragState) => void)`
- `target?: ColumnStatus`
- `disabled?: boolean`
- `@drop (id: string, from: ColumnStatus, to: ColumnStatus, index?: number | undefined, keyboard?: boolean | undefined) => void`
- `@update:dragState (v: DragState) => void`
- `@over (v: ColumnStatus | undefined) => void`
- `#header { column }`
- `#card { card, column, index }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { KanbanBoard } from './cult-ui/items/kanban-board'
import { ref } from 'vue'
import type { ColumnData } from './cult-ui/items/kanban-board'
const columns = ref<ColumnData[]>([
  {
    id: 'todo',
    status: 'todo',
    title: 'To do',
    cards: [
      {
        id: 'design',
        title: 'Plan the new landing page',
        tags: [{ label: 'Design', variant: 'design' }],
        assignee: { name: 'Julia Ho' },
        date: 'Sep 04',
      },
      {
        id: 'docs',
        title: 'Write migration notes',
        tags: [{ label: 'Docs', variant: 'docs' }],
        assignee: { name: 'Owen Reed' },
      },
    ],
  },
  {
    id: 'in-progress',
    status: 'in-progress',
    title: 'In progress',
    cards: [
      {
        id: 'api',
        title: 'Add file uploads',
        tags: [{ label: 'Feature', variant: 'feature' }],
        assignee: { name: 'Neha Kapoor' },
        date: 'Sep 05',
      },
      {
        id: 'fix',
        title: 'Restore scroll position',
        tags: [{ label: 'Bug', variant: 'bug' }],
        assignee: { name: 'Ian Li' },
      },
    ],
  },
  {
    id: 'done',
    status: 'done',
    title: 'Done',
    cards: [
      {
        id: 'release',
        title: 'Prepare the release',
        tags: [{ label: 'Done', variant: 'done' }],
        assignee: { name: 'Claudia Lee' },
      },
    ],
  },
])
</script>
<template>
  <KanbanBoard v-model="columns" />
</template>
```

## Component source · `kanban-board.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export { default as Column } from '../shared/KanbanColumn.vue'
export { gentleSpring } from '../shared/kanban'
</script>
<script setup lang="ts">
import { ref, nextTick, useTemplateRef } from 'vue'
import type { ColumnData, DragState, ColumnStatus } from '../shared/kanban'
import KanbanColumn from '../shared/KanbanColumn.vue'
import { useControllable } from '../shared/model'
const p = defineProps<{
  columns?: ColumnData[]
  modelValue?: ColumnData[]
  defaultColumns?: ColumnData[]
  disabled?: boolean
}>()
const emit = defineEmits<{
  'update:columns': [v: ColumnData[]]
  'update:modelValue': [v: ColumnData[]]
  drop: [id: string, from: ColumnStatus, to: ColumnStatus, index: number]
}>()
const list = useControllable<ColumnData[]>(
  () => p.modelValue ?? p.columns,
  p.defaultColumns ?? [],
  (v) => {
    emit('update:modelValue', v)
    emit('update:columns', v)
  },
)
const drag = ref<DragState>(null),
  target = ref<ColumnStatus>(),
  message = ref('')
const root = useTemplateRef('board')
function move(id: string, from: ColumnStatus, to: ColumnStatus, index = -1, keyboard = false) {
  if (p.disabled) return
  const start = list.value.find((c) => c.id === from),
    end = list.value.find((c) => c.id === to)
  const item = start?.cards.find((c) => c.id === id)
  if (!start || !end || !item) return
  const cards = end.cards.filter((c) => c.id !== id)
  const at = index === -1 ? cards.length : Math.max(0, Math.min(cards.length, index))
  cards.splice(at, 0, item)
  list.value = list.value.map((col) =>
    col === end
      ? { ...col, cards }
      : col === start
        ? { ...col, cards: start.cards.filter((c) => c.id !== id) }
        : col,
  )
  emit('drop', id, from, to, at)
  message.value = item.title + ' → ' + end.title + ' · ' + (at + 1) + ' / ' + cards.length
  if (keyboard)
    nextTick(() => {
      const destination = root.value?.querySelector('[data-kanban-column="' + to + '"]')
      const moved = Array.from(
        destination?.querySelectorAll<HTMLElement>('[data-kanban-card]') ?? [],
      ).find((el) => el.dataset.kanbanCard === id)
      moved?.querySelector('button')?.focus()
    })
}
</script>
<template>
  <div class="cu-kanban" data-kanban ref="board">
    <KanbanColumn
      v-for="col in list"
      :key="col.id"
      :column="col"
      :disabled="disabled"
      :drag-state="drag"
      :target="target"
      @update:drag-state="drag = $event"
      @over="target = $event"
      @drop="move"
    >
      <template v-if="$slots.card" #card="scope"><slot name="card" v-bind="scope" /></template>
      <template v-if="$slots.header" #header="scope"><slot name="header" v-bind="scope" /></template>
    </KanbanColumn>
    <span class="cu-sr-only" role="status">{{ message }}</span>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
