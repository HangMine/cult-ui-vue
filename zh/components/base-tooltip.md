# Base Tooltip · Cult UI Vue

将鼠标移到星标上，或用键盘聚焦，阅读提示后切换收藏状态。

只需要组件时安装 base-tooltip.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（base-tooltip-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/base-tooltip/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/base-tooltip.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/base-tooltip-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/base-tooltip.json
```

`src/cult-ui/items/base-tooltip.ts`

Vite · `src/App.vue`

```ts
import { BaseTooltip } from './cult-ui/items/base-tooltip'
```

```vue
<script setup lang="ts">
import { BaseTooltip } from './cult-ui/items/base-tooltip'
</script>

<template>
  <BaseTooltip text="Add to favorites"><button>Save</button></BaseTooltip>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { BaseTooltip } from '~~/src/cult-ui/items/base-tooltip'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/base-tooltip`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { BaseTooltip } from 'cult-ui-vue/base-tooltip'
import 'cult-ui-vue/styles/base-tooltip.css'
```

```vue
<script setup lang="ts">
import { BaseTooltip } from 'cult-ui-vue/base-tooltip'
import 'cult-ui-vue/styles/base-tooltip.css'
</script>

<template>
  <BaseTooltip text="Add to favorites"><button>Save</button></BaseTooltip>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/base-tooltip-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./base-tooltip-demo.json
```

`src/cult-ui/examples/base-tooltip.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import BaseTooltipDemo from './cult-ui/examples/base-tooltip.vue'
</script>

<template>
  <BaseTooltipDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import BaseTooltipDemo from '~~/src/cult-ui/examples/base-tooltip.vue'
</script>

<template>
  <BaseTooltipDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `BaseTooltip`
- `text?: string`
- `delayDuration?: number`
- `side?: "top" | "bottom" | "right" | "left"`
- `sideOffset?: number`
- `align?: "end" | "start" | "center"`
- `alignOffset?: number`
- `#default`
- `#content`

### `TooltipProvider`
- `delayDuration?: number`
- `skipDelayDuration?: number`
- `disableHoverableContent?: boolean`
- `disableClosingTrigger?: boolean`
- `disabled?: boolean`
- `ignoreNonKeyboardFocus?: boolean`
- `content?: TooltipContentProps`
- `#default`

### `Tooltip`
- `defaultOpen?: boolean`
- `open?: boolean`
- `delayDuration?: number`
- `disableHoverableContent?: boolean`
- `disableClosingTrigger?: boolean`
- `disabled?: boolean`
- `ignoreNonKeyboardFocus?: boolean`
- `@update:open (value: boolean) => void`
- `#default { open }`

### `TooltipTrigger`
- `reference?: ReferenceElement`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `TooltipContent`
- `side?: "top" | "bottom" | "right" | "left"`
- `sideOffset?: number`
- `align?: "end" | "start" | "center"`
- `alignOffset?: number`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { BaseTooltip } from './cult-ui/items/base-tooltip'
import { ref } from 'vue'
import { Star } from '@lucide/vue'
const favorite = ref(false)
</script>
<template>
  <BaseTooltip text="Add to favorites"
    ><button
      type="button"
      class="cu-action"
      aria-label="Favorite"
      :aria-pressed="favorite"
      @click="favorite = !favorite"
    >
      <Star :size="17" :fill="favorite ? 'currentColor' : 'transparent'" /></button
  ></BaseTooltip>
</template>
```

## 组件源码 · `base-tooltip.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export { TooltipProvider, TooltipRoot as Tooltip, TooltipTrigger } from 'reka-ui'
export { default as TooltipContent } from '../shared/TooltipContent.vue'
</script>
<script setup lang="ts">
import { TooltipRoot, TooltipTrigger, TooltipProvider } from 'reka-ui'
import Content from '../shared/TooltipContent.vue'
withDefaults(
  defineProps<{
    text?: string
    delayDuration?: number
    side?: 'top' | 'bottom' | 'left' | 'right'
    sideOffset?: number
    align?: 'start' | 'center' | 'end'
    alignOffset?: number
  }>(),
  { delayDuration: 200, side: 'top', sideOffset: 6 },
)
</script>
<template>
  <TooltipProvider :delay-duration="delayDuration">
    <TooltipRoot
      ><TooltipTrigger as-child><slot /></TooltipTrigger
      ><Content :side="side" :side-offset="sideOffset" :align="align" :align-offset="alignOffset"
        ><slot name="content">{{ text }}</slot></Content
      ></TooltipRoot
    >
  </TooltipProvider>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
