# Pixel Heading (Word) · Cult UI Vue

悬停在标题上，让整组文字从方形像素切换成圆点字形。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/pixel-heading-word/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/pixel-heading-word.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/pixel-heading-word-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/pixel-heading-word.json
```

`src/cult-ui/items/pixel-heading-word.ts`

Vite · `src/App.vue`

```ts
import { PixelHeadingWord } from './cult-ui/items/pixel-heading-word'
```

Nuxt 4 · `app/app.vue`

```ts
import { PixelHeadingWord } from '~~/src/cult-ui/items/pixel-heading-word'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/pixel-heading-word`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { PixelHeadingWord } from 'cult-ui-vue/pixel-heading-word'
import 'cult-ui-vue/styles/pixel-heading-word.css'
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/pixel-heading-word-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./pixel-heading-word-demo.json
```

`src/cult-ui/examples/pixel-heading-word.vue`

## API

### `PixelHeadingWord`
- `mode?: PixelHeadingMode`
- `as?: "h2" | "h3" | "h1" | "h4" | "h5" | "h6"`
- `autoPlay?: boolean`
- `showLabel?: boolean`
- `disableCycling?: boolean`
- `disableHover?: boolean`
- `cycleInterval?: number`
- `defaultFontIndex?: number`
- `staggerDelay?: number`
- `prefixFont?: "none" | "line" | "circle" | "triangle" | "square" | "grid"`
- `text?: string`
- `prefix?: string`
- `className?: string`
- `initialFont?: "line" | "circle" | "triangle" | "square" | "grid"`
- `hoverFont?: "line" | "circle" | "triangle" | "square" | "grid"`
- `isolate?: Record<string, string>`
- `@fontIndexChange (...args: any[]) => void`
- `#default`

## 示例代码

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import { PixelHeadingWord } from 'cult-ui-vue'
</script>
<template>
  <PixelHeadingWord as="h2" initial-font="square" hover-font="circle" show-label
    >Hover me</PixelHeadingWord
  >
</template>
```

## 组件源码 · `pixel-heading-word.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { makeHeading } from '../shared/pixel'
export { PIXEL_FONTS } from '../shared/pixel'
export const PixelHeadingWord = makeHeading(false)
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
