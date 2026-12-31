# Distorted Glass · Cult UI Vue

在日落山景上叠加 SVG 扭曲滤镜，观察玻璃波纹造成的局部变形。

只需要组件时安装 distorted-glass.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（distorted-glass-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/distorted-glass/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/distorted-glass.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/distorted-glass-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/distorted-glass.json
```

`src/cult-ui/items/distorted-glass.ts`

Vite · `src/App.vue`

```ts
import { DistortedGlass } from './cult-ui/items/distorted-glass'
```

```vue
<script setup lang="ts">
import { DistortedGlass } from './cult-ui/items/distorted-glass'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#fee1ba"/><stop offset="1" stop-color="#ffa788"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#ffeed1"/><path fill="#ee8062" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#c15453" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#562c42" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <div style="width: min(100%, 440px); position: relative; overflow: hidden; border-radius: 17px">
    <img :src="art" alt="Hills at sunset" style="width: 100%; display: block" />
    <DistortedGlass style="left: 38%; border-left: 1px solid #fff4" />
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { DistortedGlass } from '~~/src/cult-ui/items/distorted-glass'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/distorted-glass`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { DistortedGlass } from 'cult-ui-vue/distorted-glass'
import 'cult-ui-vue/styles/distorted-glass.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/distorted-glass.css'
import { DistortedGlass } from 'cult-ui-vue/distorted-glass'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#fee1ba"/><stop offset="1" stop-color="#ffa788"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#ffeed1"/><path fill="#ee8062" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#c15453" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#562c42" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <div style="width: min(100%, 440px); position: relative; overflow: hidden; border-radius: 17px">
    <img :src="art" alt="Hills at sunset" style="width: 100%; display: block" />
    <DistortedGlass style="left: 38%; border-left: 1px solid #fff4" />
  </div>
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/distorted-glass-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./distorted-glass-demo.json
```

`src/cult-ui/examples/distorted-glass.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import DistortedGlassDemo from './cult-ui/examples/distorted-glass.vue'
</script>

<template>
  <DistortedGlassDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import DistortedGlassDemo from '~~/src/cult-ui/examples/distorted-glass.vue'
</script>

<template>
  <DistortedGlassDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `DistortedGlass`
- `className?: string`
- `frequency?: number`
- `scale?: number`
- `opacity?: number`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { DistortedGlass } from './cult-ui/items/distorted-glass'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#fee1ba"/><stop offset="1" stop-color="#ffa788"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#ffeed1"/><path fill="#ee8062" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#c15453" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#562c42" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <div style="width: min(100%, 440px); position: relative; overflow: hidden; border-radius: 17px">
    <img :src="art" alt="Hills at sunset" style="width: 100%; display: block" />
    <DistortedGlass style="left: 38%; border-left: 1px solid #fff4" />
  </div>
</template>
```

## 组件源码 · `distorted-glass.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { useId } from 'vue'
withDefaults(
  defineProps<{ className?: string; frequency?: number; scale?: number; opacity?: number }>(),
  { frequency: 0.12, scale: 30, opacity: 1 },
)
const id = 'cu-warp-' + useId()
</script>
<template>
  <div class="cu-overlay cu-distortion" :class="className" :style="{ opacity }" aria-hidden="true">
    <svg width="0" height="0">
      <defs>
        <filter :id="id" color-interpolation-filters="sRGB">
          <feTurbulence
            type="fractalNoise"
            :baseFrequency="frequency + ' ' + frequency"
            :numOctaves="1"
            result="warp"
          />
          <feDisplacementMap
            xChannelSelector="R"
            yChannelSelector="G"
            :scale="scale"
            in="SourceGraphic"
            in2="warp"
          />
        </filter>
      </defs>
    </svg>
    <div class="cu-glass-noise" :style="{ filter: 'url(#' + id + ')' }" />
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
