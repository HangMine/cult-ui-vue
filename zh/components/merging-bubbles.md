# Merging Bubbles · Cult UI Vue

让两个图标随气泡靠拢并融合，通过插槽替换起始 SVG 图案。

只需要组件时安装 merging-bubbles.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（merging-bubbles-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/merging-bubbles/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/merging-bubbles.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/merging-bubbles-demo.json)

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
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/merging-bubbles.json
```

`src/cult-ui/items/merging-bubbles.ts`

Vite · `src/App.vue`

```ts
import { MergingBubbles } from './cult-ui/items/merging-bubbles'
```

```vue
<script setup lang="ts">
import { MergingBubbles } from './cult-ui/items/merging-bubbles'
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

Nuxt 4 · `app/app.vue`

```ts
import { MergingBubbles } from '~~/src/cult-ui/items/merging-bubbles'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/merging-bubbles`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { MergingBubbles } from 'cult-ui-vue/merging-bubbles'
import 'cult-ui-vue/styles/merging-bubbles.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/merging-bubbles.css'
import { MergingBubbles } from 'cult-ui-vue/merging-bubbles'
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

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import MergingBubblesDemo from './cult-ui/examples/merging-bubbles.vue'
</script>

<template>
  <MergingBubblesDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import MergingBubblesDemo from '~~/src/cult-ui/examples/merging-bubbles.vue'
</script>

<template>
  <MergingBubblesDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `MergingBubbles`
- `size?: "md" | "sm" | "lg" | "xs"`
- `startIcon?: Component`
- `endIcon?: Component`
- `showPlus?: boolean`
- `#start`
- `#end`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { MergingBubbles } from './cult-ui/items/merging-bubbles'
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
