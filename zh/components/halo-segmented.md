# Halo Segmented · Cult UI Vue

在日、周、月三个选项间切换，观察选中标记沿轨道滑动。

只需要组件时安装 halo-segmented.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（halo-segmented-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/halo-segmented/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-segmented.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-segmented-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-segmented.json
```

`src/cult-ui/items/halo-segmented.ts`

Vite · `src/App.vue`

```ts
import { HaloSegmented } from './cult-ui/items/halo-segmented'
```

```vue
<script setup lang="ts">
import { HaloSegmented } from './cult-ui/items/halo-segmented'
import { ref } from 'vue'
const period = ref('week')
const periods = ['Day', 'Week', 'Month'].map((label) => ({ label, value: label.toLowerCase() }))
</script>
<template>
  <HaloSegmented v-model="period" aria-label="Period" :items="periods" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloSegmented } from '~~/src/cult-ui/items/halo-segmented'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-segmented`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloSegmented } from 'cult-ui-vue/halo-segmented'
import 'cult-ui-vue/styles/halo-segmented.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/halo-segmented.css'
import { HaloSegmented } from 'cult-ui-vue/halo-segmented'
import { ref } from 'vue'
const period = ref('week')
const periods = ['Day', 'Week', 'Month'].map((label) => ({ label, value: label.toLowerCase() }))
</script>
<template>
  <HaloSegmented v-model="period" aria-label="Period" :items="periods" />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-segmented-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./halo-segmented-demo.json
```

`src/cult-ui/examples/halo-segmented.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloSegmentedDemo from './cult-ui/examples/halo-segmented.vue'
</script>

<template>
  <HaloSegmentedDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloSegmentedDemo from '~~/src/cult-ui/examples/halo-segmented.vue'
</script>

<template>
  <HaloSegmentedDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloSegmented`
- `items: { value: string; label: string; disabled?: boolean; icon?: Component; }[]`（必填）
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
import { HaloSegmented } from './cult-ui/items/halo-segmented'
import { ref } from 'vue'
const period = ref('week')
const periods = ['Day', 'Week', 'Month'].map((label) => ({ label, value: label.toLowerCase() }))
</script>
<template>
  <HaloSegmented v-model="period" aria-label="Period" :items="periods" />
</template>
```

## 组件源码 · `halo-segmented.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { ToggleGroupRoot, ToggleGroupItem } from 'reka-ui'
import { useControllable } from '../shared/model'
import type { Component } from 'vue'
const props = withDefaults(
  defineProps<{
    items: { value: string; label: string; disabled?: boolean; icon?: Component }[]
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
const current = useControllable(
  () => props.modelValue ?? props.value,
  props.defaultValue ?? props.items.find((t) => !t.disabled)?.value ?? '',
  (v) => {
    emit('update:modelValue', v)
    emit('update:value', v)
    emit('valueChange', v)
  },
)
</script>
<template>
  <ToggleGroupRoot
    class="cu-halo cu-segmented"
    :data-solid="!translucent"
    type="single"
    :disabled="disabled"
    :model-value="current"
    @update:model-value="
      (v) => {
        if (typeof v === 'string' && v) current = v
      }
    "
  >
    <ToggleGroupItem
      v-for="item in items"
      :key="item.value"
      :value="item.value"
      :disabled="disabled || item.disabled"
      :aria-label="item.label"
    >
      <slot name="item" :item="item" :active="current === item.value"
        ><component v-if="item.icon" :is="item.icon" :size="15" />{{ item.label }}</slot
      >
    </ToggleGroupItem>
  </ToggleGroupRoot>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
