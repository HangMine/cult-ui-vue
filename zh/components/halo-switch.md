# Halo Switch · Cult UI Vue

通过标签切换实时更新，用布尔值绑定开关状态。

只需要组件时安装 halo-switch.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（halo-switch-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/halo-switch/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-switch.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-switch-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-switch.json
```

`src/cult-ui/items/halo-switch.ts`

Vite · `src/App.vue`

```ts
import { HaloSwitch } from './cult-ui/items/halo-switch'
```

```vue
<script setup lang="ts">
import { HaloSwitch } from './cult-ui/items/halo-switch'
import { ref } from 'vue'
const enabled = ref(true)
</script>
<template>
  <label style="display: flex; align-items: center; gap: 14px; font-size: 14px; font-weight: 500">
    <HaloSwitch v-model="enabled" aria-label="Live updates" />Live updates
  </label>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloSwitch } from '~~/src/cult-ui/items/halo-switch'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-switch`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloSwitch } from 'cult-ui-vue/halo-switch'
import 'cult-ui-vue/styles/halo-switch.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/halo-switch.css'
import { HaloSwitch } from 'cult-ui-vue/halo-switch'
import { ref } from 'vue'
const enabled = ref(true)
</script>
<template>
  <label style="display: flex; align-items: center; gap: 14px; font-size: 14px; font-weight: 500">
    <HaloSwitch v-model="enabled" aria-label="Live updates" />Live updates
  </label>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-switch-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./halo-switch-demo.json
```

`src/cult-ui/examples/halo-switch.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloSwitchDemo from './cult-ui/examples/halo-switch.vue'
</script>

<template>
  <HaloSwitchDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloSwitchDemo from '~~/src/cult-ui/examples/halo-switch.vue'
</script>

<template>
  <HaloSwitchDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloSwitch`
- `modelValue?: boolean`
- `checked?: boolean`
- `defaultChecked?: boolean`
- `size?: "default" | "sm"`
- `translucent?: boolean`
- `disabled?: boolean`
- `required?: boolean`
- `name?: string`
- `value?: string`
- `@update:modelValue (v: boolean) => void`
- `@update:checked (v: boolean) => void`
- `@checkedChange (v: boolean) => void`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { HaloSwitch } from './cult-ui/items/halo-switch'
import { ref } from 'vue'
const enabled = ref(true)
</script>
<template>
  <label style="display: flex; align-items: center; gap: 14px; font-size: 14px; font-weight: 500">
    <HaloSwitch v-model="enabled" aria-label="Live updates" />Live updates
  </label>
</template>
```

## 组件源码 · `halo-switch.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { SwitchRoot, SwitchThumb } from 'reka-ui'
import { useControllable } from '../shared/model'
const p = withDefaults(
  defineProps<{
    modelValue?: boolean
    checked?: boolean
    defaultChecked?: boolean
    size?: 'sm' | 'default'
    translucent?: boolean
    disabled?: boolean
    required?: boolean
    name?: string
    value?: string
  }>(),
  { checked: undefined, modelValue: undefined, size: 'default', translucent: true },
)
const emit = defineEmits<{
  'update:modelValue': [v: boolean]
  'update:checked': [v: boolean]
  checkedChange: [v: boolean]
}>()
const on = useControllable(
  () => p.modelValue ?? p.checked,
  !!p.defaultChecked,
  (v) => {
    emit('update:modelValue', v)
    emit('update:checked', v)
    emit('checkedChange', v)
  },
)
</script>
<template>
  <SwitchRoot
    v-model="on"
    :required="required"
    :disabled="disabled"
    :name="name"
    :value="value"
    class="cu-halo cu-switch"
    :data-solid="!translucent"
    :data-size="size"
  >
    <SwitchThumb class="cu-switch-thumb" />
  </SwitchRoot>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
