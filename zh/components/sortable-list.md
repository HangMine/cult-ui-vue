# Sortable List · Cult UI Vue

拖动任务调整顺序，勾选完成状态，或一键恢复初始列表。

只需要组件时安装 sortable-list.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（sortable-list-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/sortable-list/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/sortable-list.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/sortable-list-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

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

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/sortable-list`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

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

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/sortable-list-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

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

这里只提供界面和本地交互。请在自己的应用里接入实际服务。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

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
- `item: SortItem`（必填）
- `order: number`（必填）
- `isExpanded?: boolean`
- `handleDrag?: (() => void)`
- `@completeItem (id: number) => void`
- `@removeItem (id: number) => void`
- `#extra { item }`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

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

## 组件源码 · `sortable-list.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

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

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
