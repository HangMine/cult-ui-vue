# Kanban Board · Cult UI Vue

在不同状态列之间移动任务卡片，通过 v-model 同步看板数据。

只需要组件时安装 kanban-board.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（kanban-board-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/kanban-board/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/kanban-board.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/kanban-board-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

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

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/kanban-board`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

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

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/kanban-board-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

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

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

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
- `column: ColumnData`（必填）
- `dragState?: DragState`
- `setDragState?: ((s: DragState) => void)`
- `target?: ColumnStatus`
- `disabled?: boolean`
- `@drop (id: string, from: ColumnStatus, to: ColumnStatus, index?: number | undefined, keyboard?: boolean | undefined) => void`
- `@update:dragState (v: DragState) => void`
- `@over (v: ColumnStatus | undefined) => void`
- `#header { column }`
- `#card { card, column, index }`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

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

## 组件源码 · `kanban-board.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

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

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
