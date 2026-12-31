# Timer · Cult UI Vue

启动计时，暂停后保留已用时间，再由父组件重置计时器。

只需要组件时安装 timer.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（timer-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/timer/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/timer.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/timer-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/timer.json
```

`src/cult-ui/items/timer.ts`

Vite · `src/App.vue`

```ts
import { Timer } from './cult-ui/items/timer'
```

```vue
<script setup lang="ts">
import { Timer } from './cult-ui/items/timer'
</script>

<template>
  <Timer size="lg" :loading="true" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { Timer } from '~~/src/cult-ui/items/timer'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/timer`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { Timer } from 'cult-ui-vue/timer'
import 'cult-ui-vue/styles/timer.css'
```

```vue
<script setup lang="ts">
import { Timer } from 'cult-ui-vue/timer'
import 'cult-ui-vue/styles/timer.css'
</script>

<template>
  <Timer size="lg" :loading="true" />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/timer-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./timer-demo.json
```

`src/cult-ui/examples/timer.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import TimerDemo from './cult-ui/examples/timer.vue'
</script>

<template>
  <TimerDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import TimerDemo from '~~/src/cult-ui/examples/timer.vue'
</script>

<template>
  <TimerDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `Timer`
- `loading?: boolean`
- `resetOnLoadingChange?: boolean`
- `format?: TimerFormat`
- `variant?: "default" | "ghost" | "outline" | "destructive"`
- `size?: "md" | "sm" | "lg"`
- `label?: string`
- `@tick (seconds: number, milliseconds: number) => void`
- `#default { elapsedTime, milliseconds, formattedTime, isRunning, reset, start, stop }`
- `#icon`

### `TimerRoot`
- `loading?: boolean`
- `size?: string`
- `variant?: string`
- `#default`

### `TimerDisplay`
- `time: string`（必填）
- `label?: string`
- `size?: string`

### `TimerIcon`
- `loading?: boolean`
- `size?: string`
- `icon?: Component`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { Timer } from './cult-ui/items/timer'
import { ref, useTemplateRef } from 'vue'
import { RotateCcw } from '@lucide/vue'
const running = ref(false),
  timer = useTemplateRef('timer')
</script>
<template>
  <div class="cu-inline">
    <Timer ref="timer" size="lg" :loading="running" :reset-on-loading-change="false" /><button
      class="cu-action"
      @click="running = !running"
    >
      {{ running ? 'Pause' : 'Start' }}</button
    ><button class="cu-icon-btn" aria-label="Reset" @click="timer?.reset()">
      <RotateCcw :size="16" />
    </button>
  </div>
</template>
```

## 组件源码 · `timer.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export * from '../shared/timer'
</script>
<script setup lang="ts">
import { TimerRoot, TimerDisplay, TimerIcon, useTimer, type TimerFormat } from '../shared/timer'
const props = withDefaults(
  defineProps<{
    loading?: boolean
    resetOnLoadingChange?: boolean
    format?: TimerFormat
    variant?: 'default' | 'ghost' | 'outline' | 'destructive'
    size?: 'sm' | 'md' | 'lg'
    label?: string
  }>(),
  { loading: false, resetOnLoadingChange: true },
)
const emit = defineEmits<{ tick: [seconds: number, milliseconds: number] }>()
const api = useTimer({
  loading: () => props.loading,
  format: () => props.format,
  resetOnLoadingChange: () => props.resetOnLoadingChange,
  onTick: (s, m) => emit('tick', s, m),
})
const { formattedTime, isRunning } = api
defineExpose(api)
</script>
<template>
  <TimerRoot :variant="variant" :size="size" :loading="isRunning">
    <slot v-bind="api">
      <slot name="icon"><TimerIcon :loading="isRunning" :size="size" /></slot>
      <TimerDisplay :label="label" :time="formattedTime.display" :size="size" />
    </slot>
  </TimerRoot>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
