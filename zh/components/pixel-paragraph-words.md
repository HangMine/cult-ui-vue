# Pixel Paragraph · Cult UI Vue

在普通句子中选出几个词，单独套用像素字体来突出重点。

只需要组件时安装 pixel-paragraph-words.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（pixel-paragraph-words-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/pixel-paragraph-words/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/pixel-paragraph-words.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/pixel-paragraph-words-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/pixel-paragraph-words.json
```

`src/cult-ui/items/pixel-paragraph-words.ts`

Vite · `src/App.vue`

```ts
import { PixelParagraph } from './cult-ui/items/pixel-paragraph-words'
```

```vue
<script setup lang="ts">
import { PixelParagraph } from './cult-ui/items/pixel-paragraph-words'
</script>
<template>
  <PixelParagraph
    text="Build something playful with Vue and a few pixels."
    :pixel-words="['playful', 'Vue', 'pixels']"
    font="grid"
    style="
      max-width: 20ch;
      font-size: clamp(24px, 4vw, 38px);
      letter-spacing: -0.035em;
      line-height: 1.2;
      margin: 0;
    "
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { PixelParagraph } from '~~/src/cult-ui/items/pixel-paragraph-words'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/pixel-paragraph-words`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { PixelParagraph } from 'cult-ui-vue/pixel-paragraph-words'
import 'cult-ui-vue/styles/pixel-paragraph-words.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/pixel-paragraph-words.css'
import { PixelParagraph } from 'cult-ui-vue/pixel-paragraph-words'
</script>
<template>
  <PixelParagraph
    text="Build something playful with Vue and a few pixels."
    :pixel-words="['playful', 'Vue', 'pixels']"
    font="grid"
    style="
      max-width: 20ch;
      font-size: clamp(24px, 4vw, 38px);
      letter-spacing: -0.035em;
      line-height: 1.2;
      margin: 0;
    "
  />
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/pixel-paragraph-words-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./pixel-paragraph-words-demo.json
```

`src/cult-ui/examples/pixel-paragraph-words.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import PixelParagraphDemo from './cult-ui/examples/pixel-paragraph-words.vue'
</script>

<template>
  <PixelParagraphDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import PixelParagraphDemo from '~~/src/cult-ui/examples/pixel-paragraph-words.vue'
</script>

<template>
  <PixelParagraphDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `PixelParagraph`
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

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { PixelParagraph } from './cult-ui/items/pixel-paragraph-words'
</script>
<template>
  <PixelParagraph
    text="Build something playful with Vue and a few pixels."
    :pixel-words="['playful', 'Vue', 'pixels']"
    font="grid"
    style="
      max-width: 20ch;
      font-size: clamp(24px, 4vw, 38px);
      letter-spacing: -0.035em;
      line-height: 1.2;
      margin: 0;
    "
  />
</template>
```

## 组件源码 · `pixel-paragraph-words.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { makeParagraph } from '../shared/pixel'
export const PixelParagraph = makeParagraph(false)
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
