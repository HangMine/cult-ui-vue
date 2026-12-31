# Halo Field · Cult UI Vue

把工作区名称、输入框和帮助文字关联起来，查看校验未通过时的提示。

只需要组件时安装 halo-field.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（halo-field-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/halo-field/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-field.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-field-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-field.json
```

`src/cult-ui/items/halo-field.ts`

Vite · `src/App.vue`

```ts
import { HaloField } from './cult-ui/items/halo-field'
```

```vue
<script setup lang="ts">
import { HaloField, HaloFieldLabel, HaloFieldDescription } from './cult-ui/items/halo-field'
</script>

<template>
  <HaloField>
    <HaloFieldLabel for="team">Team</HaloFieldLabel>
    <input id="team" placeholder="Workspace name" />
    <HaloFieldDescription>Visible to your teammates.</HaloFieldDescription>
  </HaloField>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloField } from '~~/src/cult-ui/items/halo-field'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-field`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloField } from 'cult-ui-vue/halo-field'
import 'cult-ui-vue/styles/halo-field.css'
```

```vue
<script setup lang="ts">
import { HaloField, HaloFieldLabel, HaloFieldDescription } from 'cult-ui-vue/halo-field'
import 'cult-ui-vue/styles/halo-field.css'
</script>

<template>
  <HaloField>
    <HaloFieldLabel for="team">Team</HaloFieldLabel>
    <input id="team" placeholder="Workspace name" />
    <HaloFieldDescription>Visible to your teammates.</HaloFieldDescription>
  </HaloField>
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-field-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./halo-field-demo.json
```

`src/cult-ui/examples/halo-field.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloFieldDemo from './cult-ui/examples/halo-field.vue'
</script>

<template>
  <HaloFieldDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloFieldDemo from '~~/src/cult-ui/examples/halo-field.vue'
</script>

<template>
  <HaloFieldDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloField`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloFieldLabel`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloFieldTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloFieldContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloFieldDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloFieldError`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { HaloField, HaloFieldLabel, HaloFieldDescription, HaloFieldError } from './cult-ui/items/halo-field'
import { HaloInput } from './cult-ui/items/halo-input'
import { ref, useId, computed } from 'vue'
const id = useId(),
  name = ref('')
const invalid = computed(() => name.value.length > 0 && name.value.trim().length < 3)
</script>
<template>
  <HaloField style="max-width: 280px">
    <HaloFieldLabel :for="id">Workspace</HaloFieldLabel>
    <HaloInput
      :id="id"
      v-model="name"
      placeholder="Studio name"
      :aria-describedby="id + '-help'"
      :invalid="invalid"
    />
    <HaloFieldError v-if="invalid" :id="id + '-help'">Use at least three characters.</HaloFieldError>
    <HaloFieldDescription v-else :id="id + '-help'"
      >Visible to everyone on your team.</HaloFieldDescription
    >
  </HaloField>
</template>
```

## 组件源码 · `halo-field.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { part } from '../shared/primitive'
export const HaloField = part('HaloField', 'div', 'cu-field')
export const HaloFieldContent = part('HaloFieldContent', 'div', 'cu-field-content')
export const HaloFieldTitle = part('HaloFieldTitle', 'div', 'cu-field-title')
export const HaloFieldLabel = part('HaloFieldLabel', 'label', 'cu-field-label')
export const HaloFieldDescription = part('HaloFieldDescription', 'p', 'cu-field-description')
export const HaloFieldError = part('HaloFieldError', 'div', 'cu-field-error', { role: 'alert' })
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
