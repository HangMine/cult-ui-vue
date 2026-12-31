# Halo Select · Cult UI Vue

用键盘或鼠标选择城市，体验菜单动画和焦点光环。

只需要组件时安装 halo-select.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（halo-select-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/halo-select/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-select.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-select-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-select.json
```

`src/cult-ui/items/halo-select.ts`

Vite · `src/App.vue`

```ts
import { HaloSelect } from './cult-ui/items/halo-select'
```

```vue
<script setup lang="ts">
import { HaloSelect } from './cult-ui/items/halo-select'
import { ref } from 'vue'
const region = ref('fra')
const regions = [
  { value: 'sfo', label: 'San Francisco' },
  { value: 'fra', label: 'Frankfurt' },
  { value: 'hkg', label: 'Hong Kong' },
  { value: 'syd', label: 'Sydney', disabled: true },
]
</script>
<template>
  <HaloSelect v-model="region" :items="regions" label="Region" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloSelect } from '~~/src/cult-ui/items/halo-select'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-select`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloSelect } from 'cult-ui-vue/halo-select'
import 'cult-ui-vue/styles/halo-select.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/halo-select.css'
import { HaloSelect } from 'cult-ui-vue/halo-select'
import { ref } from 'vue'
const region = ref('fra')
const regions = [
  { value: 'sfo', label: 'San Francisco' },
  { value: 'fra', label: 'Frankfurt' },
  { value: 'hkg', label: 'Hong Kong' },
  { value: 'syd', label: 'Sydney', disabled: true },
]
</script>
<template>
  <HaloSelect v-model="region" :items="regions" label="Region" />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-select-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./halo-select-demo.json
```

`src/cult-ui/examples/halo-select.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloSelectDemo from './cult-ui/examples/halo-select.vue'
</script>

<template>
  <HaloSelectDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloSelectDemo from '~~/src/cult-ui/examples/halo-select.vue'
</script>

<template>
  <HaloSelectDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloSelect`
- `modelValue?: string`
- `value?: string`
- `defaultValue?: string`
- `name?: string`
- `required?: boolean`
- `items?: { value: string; label: string; disabled?: boolean; }[]`
- `label?: string`
- `placeholder?: string`
- `translucent?: boolean`
- `isLoading?: boolean`
- `showSelectionFlash?: boolean`
- `disabled?: boolean`
- `@update:modelValue (v: string) => void`
- `@update:value (v: string) => void`
- `@openChange (open: boolean) => void`
- `@valueChange (v: string) => void`
- `#default { value }`
- `#item { item }`

### `HaloSelectTrigger`
- `size?: string`
- `#default`
- `#trailing`

### `HaloSelectValue`
- `placeholder?: string`

### `HaloSelectContent`
- `alignItemWithTrigger?: boolean`
- `side?: "top" | "bottom" | "right" | "left"`
- `sideOffset?: number`
- `align?: "end" | "start" | "center"`
- `alignOffset?: number`
- `position?: "popper" | "item-aligned"`

### `HaloSelectItem`
- `value: string`（必填）
- `disabled?: boolean`
- `label?: string`
- `index?: number`
- `#default`

### `HaloSelectLabel`
- `for?: string`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `HaloSelectGroup`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `HaloSelectSeparator`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `HaloSelectScrollUpButton`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `HaloSelectScrollDownButton`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { HaloSelect } from './cult-ui/items/halo-select'
import { ref } from 'vue'
const region = ref('fra')
const regions = [
  { value: 'sfo', label: 'San Francisco' },
  { value: 'fra', label: 'Frankfurt' },
  { value: 'hkg', label: 'Hong Kong' },
  { value: 'syd', label: 'Sydney', disabled: true },
]
</script>
<template>
  <HaloSelect v-model="region" :items="regions" label="Region" />
</template>
```

## 组件源码 · `halo-select.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export {
  SelectGroup as HaloSelectGroup,
  SelectSeparator as HaloSelectSeparator,
  SelectLabel as HaloSelectLabel,
  SelectScrollUpButton as HaloSelectScrollUpButton,
  SelectScrollDownButton as HaloSelectScrollDownButton,
} from 'reka-ui'
export {
  SelectTrigger as HaloSelectTrigger,
  SelectContent as HaloSelectContent,
  SelectItem as HaloSelectItem,
  SelectValue as HaloSelectValue,
  HaloSelectTrailingIndicator,
} from '../shared/select'
</script>
<script setup lang="ts">
import { provide, ref, onBeforeUnmount } from 'vue'
import { useReducedMotion } from '../shared/motion'
import BaseSelect from './base-select.vue'
import { haloKey } from '../shared/select'
const props = withDefaults(
  defineProps<{
    modelValue?: string
    value?: string
    defaultValue?: string
    name?: string
    required?: boolean
    items?: { value: string; label: string; disabled?: boolean }[]
    label?: string
    placeholder?: string
    translucent?: boolean
    isLoading?: boolean
    showSelectionFlash?: boolean
    disabled?: boolean
  }>(),
  { showSelectionFlash: true },
)
const emit = defineEmits<{
  'update:modelValue': [v: string]
  'update:value': [v: string]
  valueChange: [v: string]
  openChange: [open: boolean]
}>()
const reduced = useReducedMotion()
const confirmed = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
function confirmSelection(value: string) {
  emit('valueChange', value)
  clearTimeout(timer)
  confirmed.value = props.showSelectionFlash && !reduced.value
  if (confirmed.value)
    timer = setTimeout(() => {
      confirmed.value = false
    }, 560)
}
onBeforeUnmount(() => clearTimeout(timer))
provide(haloKey, {
  get translucent() {
    return props.translucent
  },
  get placeholder() {
    return props.placeholder
  },
  get isLoading() {
    return props.isLoading
  },
  get confirmed() {
    return confirmed.value && props.showSelectionFlash && !reduced.value
  },
})
</script>
<template>
  <BaseSelect
    :model-value="modelValue"
    :value="value"
    :default-value="defaultValue"
    :name="name"
    :required="required"
    @update:model-value="emit('update:modelValue', $event)"
    @update:value="emit('update:value', $event)"
    @value-change="confirmSelection"
    @open-change="emit('openChange', $event)"
    :items="items"
    :label="label"
    :placeholder="placeholder"
    :disabled="disabled || isLoading"
  >
    <template v-if="$slots.default" #default="props"><slot v-bind="props" /></template>
    <template v-if="$slots.item" #item="props"><slot name="item" v-bind="props" /></template>
  </BaseSelect>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
