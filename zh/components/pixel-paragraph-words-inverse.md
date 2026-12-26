# Pixel Paragraph Inv · Cult UI Vue

用圆点像素字体排版段落，再将指定词换成等宽字体形成对比。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/pixel-paragraph-words-inverse/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/pixel-paragraph-words-inverse.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/pixel-paragraph-words-inverse-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/pixel-paragraph-words-inverse.json
```

`src/cult-ui/items/pixel-paragraph-words-inverse.ts`

Vite · `src/App.vue`

```ts
import { PixelParagraphInverse } from './cult-ui/items/pixel-paragraph-words-inverse'
```

Nuxt 4 · `app/app.vue`

```ts
import { PixelParagraphInverse } from '~~/src/cult-ui/items/pixel-paragraph-words-inverse'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/pixel-paragraph-words-inverse`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { PixelParagraphInverse } from 'cult-ui-vue/pixel-paragraph-words-inverse'
import 'cult-ui-vue/styles/pixel-paragraph-words-inverse.css'
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/pixel-paragraph-words-inverse-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./pixel-paragraph-words-inverse-demo.json
```

`src/cult-ui/examples/pixel-paragraph-words-inverse.vue`

## API

### `PixelParagraphInverse`
- `text: string`（必填）
- `as?: "div" | "p" | "span"`
- `className?: string`
- `pixelWords?: string[]`
- `plainWords?: string[]`
- `pixelFont?: "line" | "circle" | "triangle" | "square" | "grid"`
- `font?: "line" | "circle" | "triangle" | "square" | "grid"`
- `plainFont?: "mono" | "sans"`
- `pixelWordClassName?: string`
- `plainWordClassName?: string`

## 示例代码

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import { PixelParagraphInverse } from 'cult-ui-vue'
</script>
<template>
  <PixelParagraphInverse
    text="A different rhythm for every word."
    :plain-words="['rhythm', 'word']"
    pixel-font="circle"
    plain-font="mono"
    style="max-width: 18ch; font-size: clamp(24px, 4vw, 38px); line-height: 1.2; margin: 0"
  />
</template>
```

## 组件源码 · `pixel-paragraph-words-inverse.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { makeParagraph } from '../shared/pixel'
export const PixelParagraphInverse = makeParagraph(true)
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
