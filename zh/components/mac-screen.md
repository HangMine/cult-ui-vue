# Mac Screen · Cult UI Vue

将像素风山景嵌进经典显像管显示器外框，查看图片与屏幕的适配效果。

只需要组件时安装 mac-screen.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（mac-screen-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/mac-screen/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/mac-screen.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/mac-screen-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/mac-screen.json
```

`src/cult-ui/items/mac-screen.ts`

Vite · `src/App.vue`

```ts
import { MacScreen } from './cult-ui/items/mac-screen'
```

```vue
<script setup lang="ts">
import { MacScreen } from './cult-ui/items/mac-screen'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
</script>

<template>
  <MacScreen :gif-url="image" alt="Mint circle" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { MacScreen } from '~~/src/cult-ui/items/mac-screen'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/mac-screen`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { MacScreen } from 'cult-ui-vue/mac-screen'
import 'cult-ui-vue/styles/mac-screen.css'
```

```vue
<script setup lang="ts">
import { MacScreen } from 'cult-ui-vue/mac-screen'
import 'cult-ui-vue/styles/mac-screen.css'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
</script>

<template>
  <MacScreen :gif-url="image" alt="Mint circle" />
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/mac-screen-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./mac-screen-demo.json
```

`src/cult-ui/examples/mac-screen.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import MacScreenDemo from './cult-ui/examples/mac-screen.vue'
</script>

<template>
  <MacScreenDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import MacScreenDemo from '~~/src/cult-ui/examples/mac-screen.vue'
</script>

<template>
  <MacScreenDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `MacScreen`
- `gifUrl?: string`
- `alt?: string`
- `frameSrc?: string`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { MacScreen } from './cult-ui/items/mac-screen'

// Draw one column per pixel so the illustration scales with the curved glass.
function ridge(color: string, heights: number[]) {
  const points = heights.flatMap((h, i) =>
    i === 0
      ? []
      : Array.from({ length: 8 }, (_, n) =>
          Math.round(heights[i - 1]! + ((h - heights[i - 1]!) * n) / 8),
        ),
  )
  return `<path fill="${color}" d="M0 64${points.map((h) => 'V' + h + 'h1').join('')}V64Z"/>`
}
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 64" shape-rendering="crispEdges">
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop stop-color="#ef967c"/><stop offset=".58" stop-color="#ffd39d"/>
    </linearGradient>
  </defs>
  <rect width="96" height="64" fill="url(#sky)"/>
  <circle cx="49" cy="33" r="20" fill="#fff3ba"/>
  ${ridge('#91d4a1', [43, 41, 39, 38, 40, 38, 35, 32, 28, 32, 38, 36, 39])}
  ${ridge('#47b596', [39, 36, 32, 34, 38, 41, 44, 43, 40, 36, 32, 36, 38])}
  ${ridge('#1d8e79', [45, 42, 44, 46, 49, 47, 44, 42, 37, 34, 38, 41, 43])}
  ${ridge('#09665c', [50, 48, 46, 47, 51, 53, 55, 54, 52, 50, 48, 51, 52])}
  ${ridge('#03413e', [47, 43, 46, 49, 51, 55, 57, 60, 58, 56, 54, 52, 49])}
</svg>`)
</script>
<template>
  <MacScreen :gif-url="art" alt="Pixel mountains" />
</template>
```

## 组件源码 · `mac-screen.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import frame from '../assets/retro-terminal.webp'
withDefaults(defineProps<{ gifUrl?: string; alt?: string; frameSrc?: string }>(), {
  alt: 'Screen content',
})
</script>
<template>
  <div class="cu-retro-mac" :data-frame="frameSrc ? 'custom' : 'terminal'">
    <img :src="frameSrc || frame" alt="Retro desktop display" decoding="async" />
    <div class="cu-retro-monitor">
      <slot><img v-if="gifUrl" :src="gifUrl" :alt="alt" /><em v-else>hello.</em></slot>
    </div>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
