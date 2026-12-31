# Halo Toggle Group · Cult UI Vue

用一组图标选择文本对齐方式，一次只保留一个选中项。

只需要组件时安装 halo-toggle-group.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（halo-toggle-group-demo.json），一起安装示例和所需依赖。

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

```vue
<script setup lang="ts">
import { HaloToggleGroup } from './cult-ui/items/halo-toggle-group'
</script>

<template>
  <HaloToggleGroup
    aria-label="Text alignment"
    default-value="left"
    :items="[{ value: 'left', label: 'Left' }, { value: 'right', label: 'Right' }]"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloToggleGroup } from '~~/src/cult-ui/items/halo-toggle-group'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-toggle-group`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloToggleGroup } from 'cult-ui-vue/halo-toggle-group'
import 'cult-ui-vue/styles/halo-toggle-group.css'
```

```vue
<script setup lang="ts">
import { HaloToggleGroup } from 'cult-ui-vue/halo-toggle-group'
import 'cult-ui-vue/styles/halo-toggle-group.css'
</script>

<template>
  <HaloToggleGroup
    aria-label="Text alignment"
    default-value="left"
    :items="[{ value: 'left', label: 'Left' }, { value: 'right', label: 'Right' }]"
  />
</template>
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

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloToggleGroupDemo from './cult-ui/examples/halo-toggle-group.vue'
</script>

<template>
  <HaloToggleGroupDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloToggleGroupDemo from '~~/src/cult-ui/examples/halo-toggle-group.vue'
</script>

<template>
  <HaloToggleGroupDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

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

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { HaloToggleGroup } from './cult-ui/items/halo-toggle-group'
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
