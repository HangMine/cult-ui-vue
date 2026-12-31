# Security Checkpoint · Cult UI Vue

观察示意动画如何从连续信号中标出并拦截异常项。

只需要组件时安装 security-checkpoint.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（security-checkpoint-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/security-checkpoint/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/security-checkpoint.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/security-checkpoint-demo.json)

## 安装与依赖

在 Vite 中安装这份源码时，请把 jsx() 加入 vite.config.ts 的 plugins，保留已有配置。

```sh
npm install -D @vitejs/plugin-vue-jsx
```

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'

export default defineConfig({ plugins: [vue(), jsx()] })
```

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/security-checkpoint.json
```

`src/cult-ui/items/security-checkpoint.ts`

Vite · `src/App.vue`

```ts
import { SecurityCheckpoint } from './cult-ui/items/security-checkpoint'
```

```vue
<script setup lang="ts">
import { SecurityCheckpoint } from './cult-ui/items/security-checkpoint'
</script>
<template>
  <SecurityCheckpoint />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { SecurityCheckpoint } from '~~/src/cult-ui/items/security-checkpoint'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/security-checkpoint`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { SecurityCheckpoint } from 'cult-ui-vue/security-checkpoint'
import 'cult-ui-vue/styles/security-checkpoint.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/security-checkpoint.css'
import { SecurityCheckpoint } from 'cult-ui-vue/security-checkpoint'
</script>
<template>
  <SecurityCheckpoint />
</template>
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

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import SecurityCheckpointDemo from './cult-ui/examples/security-checkpoint.vue'
</script>

<template>
  <SecurityCheckpointDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import SecurityCheckpointDemo from '~~/src/cult-ui/examples/security-checkpoint.vue'
</script>

<template>
  <SecurityCheckpointDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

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

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { SecurityCheckpoint } from './cult-ui/items/security-checkpoint'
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
