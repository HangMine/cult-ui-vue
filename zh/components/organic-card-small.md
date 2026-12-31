# Organic Card Small · Cult UI Vue

在紧凑的曲边卡片中安排图片、分类、期号与标题。

只需要组件时安装 organic-card-small.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（organic-card-small-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/organic-card-small/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/organic-card-small.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/organic-card-small-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/organic-card-small.json
```

`src/cult-ui/items/organic-card-small.ts`

Vite · `src/App.vue`

```ts
import { OrganicCardSmall } from './cult-ui/items/organic-card-small'
```

```vue
<script setup lang="ts">
import { OrganicCardSmall } from './cult-ui/items/organic-card-small'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#bfeaff"/><stop offset="1" stop-color="#b0bcff"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#f8f0e7"/><path fill="#9287ed" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#516fe3" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#293886" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <OrganicCardSmall
    style="width: min(100%, 330px)"
    :image="art"
    image-alt="Indigo hills"
    category="Collections"
    date="Edition 03"
    title="The blue hour"
    href="#/organic-card"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { OrganicCardSmall } from '~~/src/cult-ui/items/organic-card-small'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/organic-card-small`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { OrganicCardSmall } from 'cult-ui-vue/organic-card-small'
import 'cult-ui-vue/styles/organic-card-small.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/organic-card-small.css'
import { OrganicCardSmall } from 'cult-ui-vue/organic-card-small'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#bfeaff"/><stop offset="1" stop-color="#b0bcff"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#f8f0e7"/><path fill="#9287ed" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#516fe3" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#293886" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <OrganicCardSmall
    style="width: min(100%, 330px)"
    :image="art"
    image-alt="Indigo hills"
    category="Collections"
    date="Edition 03"
    title="The blue hour"
    href="#/organic-card"
  />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/organic-card-small-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./organic-card-small-demo.json
```

`src/cult-ui/examples/organic-card-small.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import OrganicCardSmallDemo from './cult-ui/examples/organic-card-small.vue'
</script>

<template>
  <OrganicCardSmallDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import OrganicCardSmallDemo from '~~/src/cult-ui/examples/organic-card-small.vue'
</script>

<template>
  <OrganicCardSmallDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `OrganicCardSmall`
- `image: string`（必填）
- `category: string`（必填）
- `date: string`（必填）
- `title: string`（必填）
- `imageAlt?: string`
- `href?: string`
- `surfaceColor?: string`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { OrganicCardSmall } from './cult-ui/items/organic-card-small'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#bfeaff"/><stop offset="1" stop-color="#b0bcff"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#f8f0e7"/><path fill="#9287ed" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#516fe3" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#293886" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <OrganicCardSmall
    style="width: min(100%, 330px)"
    :image="art"
    image-alt="Indigo hills"
    category="Collections"
    date="Edition 03"
    title="The blue hour"
    href="#/organic-card"
  />
</template>
```

## 组件源码 · `organic-card-small.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import {
  OrganicCard,
  OrganicCardBand,
  OrganicCardBody,
  OrganicCardImage,
  OrganicCardTitle,
  OrganicCardFooter,
  OrganicCardFooterLabel,
  OrganicCardFooterIcon,
} from './organic-card'
withDefaults(
  defineProps<{
    image: string
    imageAlt?: string
    category: string
    date: string
    title: string
    href?: string
    surfaceColor?: string
  }>(),
  { imageAlt: '', surfaceColor: 'light-dark(#f0eee9,#2d2c2a)' },
)
</script>
<template>
  <OrganicCard class="cu-organic-small" :background-color="surfaceColor" :href="href">
    <OrganicCardBody>
      <OrganicCardImage :src="image" :alt="imageAlt" />
      <OrganicCardTitle>{{ title }}</OrganicCardTitle>
    </OrganicCardBody>
    <OrganicCardBand />
    <OrganicCardFooter
      ><OrganicCardFooterLabel>{{ category }} · {{ date }}</OrganicCardFooterLabel
      ><OrganicCardFooterIcon
    /></OrganicCardFooter>
  </OrganicCard>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
