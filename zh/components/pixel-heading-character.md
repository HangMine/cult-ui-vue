# Pixel Heading (Char) · Cult UI Vue

让标题中的字符依次切换像素字体，查看逐字变化的节奏。

只需要组件时安装 pixel-heading-character.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（pixel-heading-character-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/pixel-heading-character/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/pixel-heading-character.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/pixel-heading-character-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/pixel-heading-character.json
```

`src/cult-ui/items/pixel-heading-character.ts`

Vite · `src/App.vue`

```ts
import { PixelHeadingCharacter } from './cult-ui/items/pixel-heading-character'
```

```vue
<script setup lang="ts">
import { PixelHeadingCharacter } from './cult-ui/items/pixel-heading-character'
</script>
<template>
  <PixelHeadingCharacter
    as="h2"
    mode="multi"
    :auto-play="true"
    show-label
    prefix="✺ "
    :cycle-interval="360"
    text="Cult UI Vue"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { PixelHeadingCharacter } from '~~/src/cult-ui/items/pixel-heading-character'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/pixel-heading-character`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { PixelHeadingCharacter } from 'cult-ui-vue/pixel-heading-character'
import 'cult-ui-vue/styles/pixel-heading-character.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/pixel-heading-character.css'
import { PixelHeadingCharacter } from 'cult-ui-vue/pixel-heading-character'
</script>
<template>
  <PixelHeadingCharacter
    as="h2"
    mode="multi"
    :auto-play="true"
    show-label
    prefix="✺ "
    :cycle-interval="360"
    text="Cult UI Vue"
  />
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/pixel-heading-character-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./pixel-heading-character-demo.json
```

`src/cult-ui/examples/pixel-heading-character.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import PixelHeadingCharacterDemo from './cult-ui/examples/pixel-heading-character.vue'
</script>

<template>
  <PixelHeadingCharacterDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import PixelHeadingCharacterDemo from '~~/src/cult-ui/examples/pixel-heading-character.vue'
</script>

<template>
  <PixelHeadingCharacterDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `PixelHeadingCharacter`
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

### `PixelHeading`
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

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { PixelHeadingCharacter } from './cult-ui/items/pixel-heading-character'
</script>
<template>
  <PixelHeadingCharacter
    as="h2"
    mode="multi"
    :auto-play="true"
    show-label
    prefix="✺ "
    :cycle-interval="360"
    text="Cult UI Vue"
  />
</template>
```

## 组件源码 · `pixel-heading-character.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { makeHeading } from '../shared/pixel'
export const PixelHeadingCharacter = makeHeading(true)
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
