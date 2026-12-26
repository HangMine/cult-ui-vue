# Base Select · Cult UI Vue

试用浅色、深色和跟随系统三个选项，查看如何设置下拉框的默认值。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/base-select/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/base-select.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/base-select-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/base-select.json
```

`src/cult-ui/items/base-select.ts`

Vite · `src/App.vue`

```ts
import { BaseSelect } from './cult-ui/items/base-select'
```

Nuxt 4 · `app/app.vue`

```ts
import { BaseSelect } from '~~/src/cult-ui/items/base-select'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/base-select`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { BaseSelect } from 'cult-ui-vue/base-select'
import 'cult-ui-vue/styles/base-select.css'
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/base-select-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./base-select-demo.json
```

`src/cult-ui/examples/base-select.vue`

## API

### `BaseSelect`
- `modelValue?: string`
- `value?: string`
- `defaultValue?: string`
- `items?: { value: string; label: string; disabled?: boolean; }[]`
- `placeholder?: string`
- `label?: string`
- `disabled?: boolean`
- `name?: string`
- `required?: boolean`
- `@update:modelValue (v: string) => void`
- `@update:value (v: string) => void`
- `@openChange (open: boolean) => void`
- `@valueChange (v: string) => void`
- `#default { value }`
- `#item { item }`

### `Select`
- `open?: boolean`
- `defaultOpen?: boolean`
- `defaultValue?: T | T[]`
- `modelValue?: T | T[]`
- `nullableValue?: string`
- `by?: string | ((a: T, b: T) => boolean)`
- `dir?: Direction`
- `multiple?: boolean`
- `autocomplete?: string`
- `disabled?: boolean`
- `name?: string`
- `required?: boolean`
- `@update:modelValue (value: T) => void`
- `@update:open (value: boolean) => void`

### `SelectGroup`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `SelectSeparator`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `SelectLabel`
- `for?: string`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `SelectItem`
- `value: string`（必填）
- `disabled?: boolean`
- `label?: string`
- `index?: number`
- `#default`

### `SelectContent`
- `alignItemWithTrigger?: boolean`
- `side?: "top" | "bottom" | "right" | "left"`
- `sideOffset?: number`
- `align?: "end" | "start" | "center"`
- `alignOffset?: number`
- `position?: "popper" | "item-aligned"`

### `SelectTrigger`
- `size?: string`
- `#default`
- `#trailing`

### `SelectValue`
- `placeholder?: string`

### `SelectScrollDownButton`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `SelectScrollUpButton`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

## 示例代码

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import { BaseSelect } from 'cult-ui-vue'
</script>
<template>
  <BaseSelect
    default-value="light"
    label="Theme"
    :items="[
      { label: 'Light', value: 'light' },
      { label: 'Dark', value: 'dark' },
      { label: 'System', value: 'system' },
    ]"
  />
</template>
```

## 组件源码 · `base-select.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { SelectRoot } from 'reka-ui'
import { SelectTrigger, SelectContent, SelectItem, SelectValue } from '../shared/select'
import { useControllable } from '../shared/model'
const p = defineProps<{
  modelValue?: string
  value?: string
  defaultValue?: string
  items?: { value: string; label: string; disabled?: boolean }[]
  placeholder?: string
  label?: string
  disabled?: boolean
  name?: string
  required?: boolean
}>()
const emit = defineEmits<{
  'update:modelValue': [v: string]
  'update:value': [v: string]
  valueChange: [v: string]
  openChange: [open: boolean]
}>()
const current = useControllable(
  () => p.modelValue ?? p.value,
  p.defaultValue ?? '',
  (v) => {
    emit('update:modelValue', v)
    emit('update:value', v)
    emit('valueChange', v)
  },
)
</script>
<script lang="ts">
export {
  SelectRoot as Select,
  SelectGroup,
  SelectSeparator,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectLabel,
} from 'reka-ui'
export { SelectTrigger, SelectContent, SelectItem, SelectValue } from '../shared/select'
</script>
<template>
  <SelectRoot
    v-model="current"
    :name="name"
    :disabled="disabled"
    :required="required"
    @update:open="emit('openChange', $event)"
  >
    <slot :value="current">
      <SelectTrigger :aria-label="label || placeholder || 'Choose an option'">
        <SelectValue :placeholder="placeholder || 'Select an option'"
      /></SelectTrigger>
      <SelectContent>
        <SelectItem
          v-for="option in items"
          :key="option.value"
          :value="option.value"
          :disabled="option.disabled"
          ><slot name="item" :item="option">{{ option.label }}</slot></SelectItem
        >
      </SelectContent>
    </slot>
  </SelectRoot>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
