# Minimal Card · Cult UI Vue

将风景图、标题和说明组合为一张紧凑的图片卡片。

只需要组件时安装 minimal-card.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（minimal-card-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/minimal-card/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/minimal-card.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/minimal-card-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/minimal-card.json
```

`src/cult-ui/items/minimal-card.ts`

Vite · `src/App.vue`

```ts
import { MinimalCard } from './cult-ui/items/minimal-card'
```

```vue
<script setup lang="ts">
import { MinimalCard, MinimalCardContent, MinimalCardTitle } from './cult-ui/items/minimal-card'
</script>

<template>
  <MinimalCard>
    <MinimalCardContent><MinimalCardTitle>New project</MinimalCardTitle></MinimalCardContent>
  </MinimalCard>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { MinimalCard } from '~~/src/cult-ui/items/minimal-card'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/minimal-card`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { MinimalCard } from 'cult-ui-vue/minimal-card'
import 'cult-ui-vue/styles/minimal-card.css'
```

```vue
<script setup lang="ts">
import { MinimalCard, MinimalCardContent, MinimalCardTitle } from 'cult-ui-vue/minimal-card'
import 'cult-ui-vue/styles/minimal-card.css'
</script>

<template>
  <MinimalCard>
    <MinimalCardContent><MinimalCardTitle>New project</MinimalCardTitle></MinimalCardContent>
  </MinimalCard>
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/minimal-card-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./minimal-card-demo.json
```

`src/cult-ui/examples/minimal-card.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import MinimalCardDemo from './cult-ui/examples/minimal-card.vue'
</script>

<template>
  <MinimalCardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import MinimalCardDemo from '~~/src/cult-ui/examples/minimal-card.vue'
</script>

<template>
  <MinimalCardDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `MinimalCard`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `MinimalCardImage`
- `alt: string`（必填）
- `src: string`（必填）
- `loading?: string`
- `#default`

### `MinimalCardTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `MinimalCardDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `MinimalCardContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `MinimalCardFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { MinimalCard, MinimalCardImage, MinimalCardContent, MinimalCardTitle, MinimalCardDescription } from './cult-ui/items/minimal-card'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#cbe0d4"/><stop offset="1" stop-color="#a6d5d7"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#fff2d8"/><path fill="#83aeac" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#408b7e" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#184c53" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <MinimalCard style="width: min(100%, 330px)">
    <MinimalCardImage :src="art" alt="Pale green hills at sunrise" />
    <MinimalCardContent
      ><MinimalCardTitle>Early light</MinimalCardTitle>
      <MinimalCardDescription
        >Morning studies in the Pacific Northwest.</MinimalCardDescription
      ></MinimalCardContent
    >
  </MinimalCard>
</template>
```

## 组件源码 · `minimal-card.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { type Slot, type SlotsType, defineComponent, h } from 'vue'
import { part } from '../shared/primitive'
export const MinimalCard = part('MinimalCard', 'article', 'cu-minimal-card')
export const MinimalCardImage = defineComponent({
  name: 'MinimalCardImage',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: {
    src: { type: String, required: true },
    alt: { type: String, required: true },
    loading: { type: String, default: 'lazy' },
  },
  setup(p, { slots }) {
    return () =>
      h('div', { class: 'cu-minimal-img' }, [
        h('img', { src: p.src, alt: p.alt, loading: p.loading }),
        slots.default?.(),
      ])
  },
})
export const MinimalCardTitle = part('MinimalCardTitle', 'h3', 'cu-card-title')
export const MinimalCardDescription = part('MinimalCardDescription', 'p', 'cu-card-description')
export const MinimalCardContent = part('MinimalCardContent', 'div', 'cu-card-content')
export const MinimalCardFooter = part('MinimalCardFooter', 'footer', 'cu-card-footer')
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
