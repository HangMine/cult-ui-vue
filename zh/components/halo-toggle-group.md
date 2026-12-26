# Halo Toggle Group · Cult UI Vue

用一组图标选择文本对齐方式，一次只保留一个选中项。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/halo-toggle-group/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-toggle-group.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-toggle-group-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-toggle-group.json
```

`src/cult-ui/items/halo-toggle-group.ts`

Vite · `src/App.vue`

```ts
import { HaloToggleGroup } from './cult-ui/items/halo-toggle-group'
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloToggleGroup } from '~~/src/cult-ui/items/halo-toggle-group'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-toggle-group`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { HaloToggleGroup } from 'cult-ui-vue/halo-toggle-group'
import 'cult-ui-vue/styles/halo-toggle-group.css'
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-toggle-group-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./halo-toggle-group-demo.json
```

`src/cult-ui/examples/halo-toggle-group.vue`

## API

### `HaloToggleGroup`
- `items: { value: string; label: string; icon?: Component; disabled?: boolean; }[]`（必填）
- `modelValue?: string`
- `value?: string`
- `defaultValue?: string`
- `translucent?: boolean`
- `disabled?: boolean`
- `@update:modelValue (v: string) => void`
- `@update:value (v: string) => void`
- `@valueChange (v: string) => void`
- `#item { item, active }`

## 示例代码

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import { HaloToggleGroup } from 'cult-ui-vue'
import { TextAlignStart, TextAlignCenter, TextAlignEnd } from '@lucide/vue'
const items = [
  { value: 'start', label: 'Align left', icon: TextAlignStart },
  { value: 'center', label: 'Center', icon: TextAlignCenter },
  { value: 'end', label: 'Align right', icon: TextAlignEnd },
]
</script>
<template>
  <HaloToggleGroup aria-label="Text alignment" :items="items" default-value="center" />
</template>
```

## 组件源码 · `halo-toggle-group.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import HaloSegmented from './halo-segmented.vue'
import type { Component } from 'vue'
withDefaults(
  defineProps<{
    items: { value: string; label: string; icon?: Component; disabled?: boolean }[]
    modelValue?: string
    value?: string
    defaultValue?: string
    translucent?: boolean
    disabled?: boolean
  }>(),
  { translucent: true },
)
const emit = defineEmits<{
  'update:modelValue': [v: string]
  'update:value': [v: string]
  valueChange: [v: string]
}>()
</script>
<template>
  <HaloSegmented
    class="cu-toggle-group"
    v-bind="$props"
    @update:model-value="emit('update:modelValue', $event)"
    @update:value="emit('update:value', $event)"
    @value-change="emit('valueChange', $event)"
  >
    <template #item="{ item, active }"
      ><slot name="item" :item="item" :active="active"
        ><component v-if="item.icon" :is="item.icon" :size="16" /><template v-else>{{
          item.label
        }}</template></slot
      ></template
    >
  </HaloSegmented>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
