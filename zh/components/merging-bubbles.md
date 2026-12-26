# Merging Bubbles · Cult UI Vue

让两个图标随气泡靠拢并融合，通过插槽替换起始 SVG 图案。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/merging-bubbles/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/merging-bubbles.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/merging-bubbles-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/merging-bubbles.json
```

`src/cult-ui/items/merging-bubbles.ts`

Vite · `src/App.vue`

```ts
import { MergingBubbles } from './cult-ui/items/merging-bubbles'
```

Nuxt 4 · `app/app.vue`

```ts
import { MergingBubbles } from '~~/src/cult-ui/items/merging-bubbles'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/merging-bubbles`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { MergingBubbles } from 'cult-ui-vue/merging-bubbles'
import 'cult-ui-vue/styles/merging-bubbles.css'
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/merging-bubbles-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./merging-bubbles-demo.json
```

`src/cult-ui/examples/merging-bubbles.vue`

源码需要 Vue JSX 支持。

## API

### `MergingBubbles`
- `size?: "md" | "sm" | "lg" | "xs"`
- `startIcon?: Component`
- `endIcon?: Component`
- `showPlus?: boolean`
- `#start`
- `#end`

## 示例代码

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import { MergingBubbles } from 'cult-ui-vue'
</script>
<template>
  <MergingBubbles size="lg">
    <template #start>
      <svg viewBox="0 0 36 36" role="img" aria-label="Mint layers">
        <path fill="#008361" d="M2 24 18 17 34 24 18 32Z" />
        <path fill="#20bb8e" d="M2 18 18 11 34 18 18 26Z" />
        <path fill="#64e6bb" d="M2 12 18 5 34 12 18 20Z" />
      </svg>
    </template>
  </MergingBubbles>
</template>
```

## 组件源码 · `merging-bubbles.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export { NextLogo, VercelLogo } from '../shared/bubble-logos'
</script>
<script setup lang="ts">
import { computed, type Component } from 'vue'
import { NextLogo, VercelLogo, contour, sizeConfig } from '../shared/bubble-logos'
const props = withDefaults(
  defineProps<{
    size?: keyof typeof sizeConfig
    startIcon?: Component
    endIcon?: Component
    showPlus?: boolean
  }>(),
  { size: 'md', showPlus: true },
)
const config = computed(() => sizeConfig[props.size])
</script>
<template>
  <div
    class="cu-bubble-join"
    :style="{
      width: config.width + 'px',
      aspectRatio: config.width + '/' + config.height,
      '--icon': (config.iconSize / config.width) * 100 + '%',
    }"
  >
    <svg width="100%" height="100%" viewBox="-24 0 400 176" fill="none" aria-hidden="true">
      <path :d="contour" stroke="currentColor" stroke-opacity=".08" stroke-width="10" />
      <path :d="contour" fill="var(--cu-muted)" stroke="currentColor" stroke-opacity=".2" />
    </svg>
    <span v-if="showPlus" :style="{ fontSize: config.plusSize + 'px' }">+</span>
    <span
      ><slot name="start"><component :is="startIcon || NextLogo" /></slot
    ></span>
    <span
      ><slot name="end"><component :is="endIcon || VercelLogo" /></slot
    ></span>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
