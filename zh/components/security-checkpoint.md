# Security Checkpoint · Cult UI Vue

观察示意动画如何从连续信号中标出并拦截异常项。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/security-checkpoint/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/security-checkpoint.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/security-checkpoint-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/security-checkpoint.json
```

`src/cult-ui/items/security-checkpoint.ts`

Vite · `src/App.vue`

```ts
import { SecurityCheckpoint } from './cult-ui/items/security-checkpoint'
```

Nuxt 4 · `app/app.vue`

```ts
import { SecurityCheckpoint } from '~~/src/cult-ui/items/security-checkpoint'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/security-checkpoint`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { SecurityCheckpoint } from 'cult-ui-vue/security-checkpoint'
import 'cult-ui-vue/styles/security-checkpoint.css'
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/security-checkpoint-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./security-checkpoint-demo.json
```

`src/cult-ui/examples/security-checkpoint.vue`

源码需要 Vue JSX 支持。

## API

### `SecurityCheckpoint`
- `title?: string`
- `subtitle?: string`
- `message?: string`
- `lines?: CheckpointLine[]`
- `#default`

### `SecurityCheckpointBlueLines`
- `lines: CheckpointLine[]`（必填）
- `mounted: boolean`（必填）
- `cardLeft?: number`

### `SecurityCheckpointRedLines`
- `lines: CheckpointLine[]`（必填）
- `mounted: boolean`（必填）
- `cardLeft?: number`

### `SecurityCheckpointCard`
- `title: string`（必填）
- `subtitle: string`（必填）
- `message: string`（必填）
- `mounted: boolean`（必填）
- `#default`

### `SecurityCheckpointDemo`
- `title?: string`
- `subtitle?: string`
- `message?: string`
- `lines?: CheckpointLine[]`
- `#default`

## 示例代码

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import { SecurityCheckpoint } from 'cult-ui-vue'
</script>
<template>
  <SecurityCheckpoint />
</template>
```

## 组件源码 · `security-checkpoint.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export {
  SecurityCheckpointBlueLines,
  SecurityCheckpointRedLines,
  SecurityCheckpointCard,
  CHECKPOINT_LINES,
} from '../shared/checkpoint'
</script>
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import {
  SecurityCheckpointBlueLines,
  SecurityCheckpointRedLines,
  SecurityCheckpointCard,
  CHECKPOINT_LINES,
  type CheckpointLine,
} from '../shared/checkpoint'
const {
  title = 'Studio',
  subtitle = 'Security Checkpoint',
  message = 'Preview of a browser check. This demo runs locally.',
  lines = CHECKPOINT_LINES,
} = defineProps<{
  title?: string
  subtitle?: string
  message?: string
  lines?: CheckpointLine[]
}>()
const mounted = ref(false)
onMounted(() => (mounted.value = true))
</script>
<template>
  <div class="cu-checkpoint" data-slot="security-checkpoint">
    <SecurityCheckpointBlueLines :lines="lines" :mounted="mounted" />
    <SecurityCheckpointRedLines :lines="lines" :mounted="mounted" />
    <SecurityCheckpointCard :title="title" :subtitle="subtitle" :message="message" :mounted="mounted"
      ><slot>{{ message }}</slot></SecurityCheckpointCard
    >
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
