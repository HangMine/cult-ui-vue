# Squiggle Arrow · Cult UI Vue

对比平滑、弹跳和波浪三种手绘箭头，查看如何反转曲线方向。

只需要组件时安装 squiggle-arrow.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（squiggle-arrow-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/squiggle-arrow/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/squiggle-arrow.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/squiggle-arrow-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/squiggle-arrow.json
```

`src/cult-ui/items/squiggle-arrow.ts`

Vite · `src/App.vue`

```ts
import { SquigglyArrow } from './cult-ui/items/squiggle-arrow'
```

```vue
<script setup lang="ts">
import { SquigglyArrow } from './cult-ui/items/squiggle-arrow'
</script>
<template>
  <div style="display: grid; justify-items: center">
    <SquigglyArrow variant="smooth" :height="65" /><SquigglyArrow
      variant="bouncy"
      :height="65"
      direction="left"
      style="color: #08a479"
    /><SquigglyArrow variant="wavy" :height="65" />
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { SquigglyArrow } from '~~/src/cult-ui/items/squiggle-arrow'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/squiggle-arrow`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { SquigglyArrow } from 'cult-ui-vue/squiggle-arrow'
import 'cult-ui-vue/styles/squiggle-arrow.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/squiggle-arrow.css'
import { SquigglyArrow } from 'cult-ui-vue/squiggle-arrow'
</script>
<template>
  <div style="display: grid; justify-items: center">
    <SquigglyArrow variant="smooth" :height="65" /><SquigglyArrow
      variant="bouncy"
      :height="65"
      direction="left"
      style="color: #08a479"
    /><SquigglyArrow variant="wavy" :height="65" />
  </div>
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/squiggle-arrow-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./squiggle-arrow-demo.json
```

`src/cult-ui/examples/squiggle-arrow.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import SquigglyArrowDemo from './cult-ui/examples/squiggle-arrow.vue'
</script>

<template>
  <SquigglyArrowDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import SquigglyArrowDemo from '~~/src/cult-ui/examples/squiggle-arrow.vue'
</script>

<template>
  <SquigglyArrowDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `SquigglyArrow`
- `width?: number`
- `height?: number`
- `strokeWidth?: number`
- `className?: string`
- `direction?: "right" | "left" | "down" | "up"`
- `variant?: "wavy" | "bouncy" | "smooth"`

### `SquiggleArrow`
- `width?: number`
- `height?: number`
- `strokeWidth?: number`
- `className?: string`
- `direction?: "right" | "left" | "down" | "up"`
- `variant?: "wavy" | "bouncy" | "smooth"`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { SquigglyArrow } from './cult-ui/items/squiggle-arrow'
</script>
<template>
  <div style="display: grid; justify-items: center">
    <SquigglyArrow variant="smooth" :height="65" /><SquigglyArrow
      variant="bouncy"
      :height="65"
      direction="left"
      style="color: #08a479"
    /><SquigglyArrow variant="wavy" :height="65" />
  </div>
</template>
```

## 组件源码 · `squiggle-arrow.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { paths, rotations } from '../shared/arrow'
withDefaults(
  defineProps<{
    width?: number
    height?: number
    strokeWidth?: number
    className?: string
    direction?: keyof typeof rotations
    variant?: keyof typeof paths
  }>(),
  { width: 200, height: 100, strokeWidth: 2.5, direction: 'right', variant: 'wavy' },
)
</script>
<template>
  <svg
    :width="width"
    :height="height"
    :viewBox="direction === 'up' || direction === 'down' ? '40 -45 120 220' : '-10 -10 220 120'"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    :class="className"
    role="img"
    aria-label="Squiggly arrow"
  >
    <g
      :transform="rotations[direction]"
      stroke="currentColor"
      :stroke-width="strokeWidth"
      stroke-linecap="round"
    >
      <path :d="paths[variant].body" />
      <path :d="paths[variant].head" />
    </g>
  </svg>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
