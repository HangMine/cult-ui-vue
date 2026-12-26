# Family Button · Cult UI Vue

将按钮展开成操作菜单，选中一项后收起菜单并显示选择结果。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/family-button/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/family-button.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/family-button-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/family-button.json
```

`src/cult-ui/items/family-button.ts`

Vite · `src/App.vue`

```ts
import { FamilyButton } from './cult-ui/items/family-button'
```

Nuxt 4 · `app/app.vue`

```ts
import { FamilyButton } from '~~/src/cult-ui/items/family-button'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/family-button`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { FamilyButton } from 'cult-ui-vue/family-button'
import 'cult-ui-vue/styles/family-button.css'
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/family-button-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./family-button-demo.json
```

`src/cult-ui/examples/family-button.vue`

## API

### `FamilyButton`
- `expanded?: boolean`
- `defaultExpanded?: boolean`
- `size?: number`
- `label?: string`
- `@update:expanded (value: boolean) => void`
- `@expandedChange (value: boolean) => void`
- `#default { close, expanded }`

## 示例代码

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import { FamilyButton } from 'cult-ui-vue'
import { ref } from 'vue'
import { Bookmark, Heart, Star } from '@lucide/vue'
const actions = { Bookmark, Favorite: Heart, Star }
const selected = ref(''),
  open = ref(false)
function select(item: string, close: () => void) {
  selected.value = item
  close()
}
</script>
<template>
  <FamilyButton v-slot="{ close }" @expanded-change="open = $event">
    <div style="display: grid; gap: 5px; padding: 10px">
      <button
        v-for="(icon, item) in actions"
        type="button"
        :key="item"
        class="cu-action cu-subtle"
        @click="select(item, close)"
      >
        <component :is="icon" :size="15" />{{ item }}
      </button>
    </div>
  </FamilyButton>
  <div v-if="selected && !open" role="status" style="font-size: 13px; margin-left: 12px">
    {{ selected }}
  </div>
</template>
```

## 组件源码 · `family-button.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { useControllable } from '../shared/model'
import { useId, useTemplateRef } from 'vue'
const p = withDefaults(
  defineProps<{ expanded?: boolean; defaultExpanded?: boolean; size?: number; label?: string }>(),
  { expanded: undefined, defaultExpanded: false, size: 200, label: 'Actions' },
)
const emit = defineEmits<{ 'update:expanded': [value: boolean]; expandedChange: [value: boolean] }>()
const open = useControllable(
  () => p.expanded,
  p.defaultExpanded,
  (v) => {
    emit('update:expanded', v)
    emit('expandedChange', v)
  },
)
const trigger = useTemplateRef('trigger')
const id = useId()
function close() {
  open.value = false
  trigger.value?.focus()
}
</script>
<template>
  <div
    class="cu-family-btn"
    :style="{ '--family-size': Math.max(size, 52) + 'px' }"
    :data-open="open"
    @keydown.esc.stop="close"
  >
    <button
      type="button"
      :aria-label="label"
      :aria-expanded="open"
      :aria-controls="id"
      class="cu-family-plus"
      ref="trigger"
      @click="open = !open"
    >
      <Plus :size="26" />
    </button>
    <div class="cu-family-body" :id="id" :inert="!open" :aria-hidden="!open">
      <slot :close="close" :expanded="open" />
    </div>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
