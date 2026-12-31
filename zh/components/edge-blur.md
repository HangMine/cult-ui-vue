# Edge Blur · Cult UI Vue

通过多层模糊和渐变蒙版柔化山景图的上下边缘，保留中间的清晰细节。

只需要组件时安装 edge-blur.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（edge-blur-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/edge-blur/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/edge-blur.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/edge-blur-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/edge-blur.json
```

`src/cult-ui/items/edge-blur.ts`

Vite · `src/App.vue`

```ts
import { EdgeBlur } from './cult-ui/items/edge-blur'
```

```vue
<script setup lang="ts">
import { TopBlur, BottomBlur } from './cult-ui/items/edge-blur'
</script>

<template>
  <div style="position: relative; overflow: hidden">
    <div style="padding: 40px; font-size: 48px">Morning mist</div>
    <TopBlur contained :height="68" />
    <BottomBlur contained :height="68" />
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { EdgeBlur } from '~~/src/cult-ui/items/edge-blur'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/edge-blur`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { EdgeBlur } from 'cult-ui-vue/edge-blur'
import 'cult-ui-vue/styles/edge-blur.css'
```

```vue
<script setup lang="ts">
import { TopBlur, BottomBlur } from 'cult-ui-vue/edge-blur'
import 'cult-ui-vue/styles/edge-blur.css'
</script>

<template>
  <div style="position: relative; overflow: hidden">
    <div style="padding: 40px; font-size: 48px">Morning mist</div>
    <TopBlur contained :height="68" />
    <BottomBlur contained :height="68" />
  </div>
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/edge-blur-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./edge-blur-demo.json
```

`src/cult-ui/examples/edge-blur.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import EdgeBlurDemo from './cult-ui/examples/edge-blur.vue'
</script>

<template>
  <EdgeBlurDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import EdgeBlurDemo from '~~/src/cult-ui/examples/edge-blur.vue'
</script>

<template>
  <EdgeBlurDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `EdgeBlur`
- `height?: number`
- `position?: "top" | "bottom"`
- `contained?: boolean`

### `TopBlur`
- `height?: number`
- `position?: "top" | "bottom"`
- `contained?: boolean`

### `BottomBlur`
- `height?: number`
- `position?: "top" | "bottom"`
- `contained?: boolean`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { TopBlur, BottomBlur } from './cult-ui/items/edge-blur'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#cbe0d4"/><stop offset="1" stop-color="#a6d5d7"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#fff2d8"/><path fill="#83aeac" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#408b7e" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#184c53" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <div
    style="
      width: min(100%, 420px);
      display: grid;
      position: relative;
      border-radius: 14px;
      overflow: hidden;
    "
  >
    <img :src="art" alt="Mountain range" style="width: 100%" />
    <TopBlur contained :height="90" /><BottomBlur contained :height="92" />
  </div>
</template>
```

## 组件源码 · `edge-blur.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { h, defineComponent, type PropType } from 'vue'
const layers = [1, 2, 3, 6, 12]
function makeEdge(name: string, initial: 'top' | 'bottom') {
  return defineComponent({
    name,
    props: {
      position: { type: String as PropType<'top' | 'bottom'>, default: initial },
      height: { type: Number, default: 75 },
      contained: Boolean,
    },
    setup(p) {
      return () => {
        const mask =
          'linear-gradient(to ' + (p.position === 'top' ? 'bottom' : 'top') + ',black,transparent)'
        return h(
          'div',
          {
            class: 'cu-edge-blur',
            'aria-hidden': true,
            style: {
              position: p.contained ? 'absolute' : 'fixed',
              height: p.height + 'px',
              [p.position]: 0,
            },
          },
          layers.map((n) => {
            const filter = 'blur(' + n + 'px)'
            return h('div', {
              key: n,
              class: 'cu-overlay',
              style: {
                backdropFilter: filter,
                WebkitBackdropFilter: filter,
                maskImage: mask,
                WebkitMaskImage: mask,
              },
            })
          }),
        )
      }
    },
  })
}
export const EdgeBlur = makeEdge('EdgeBlur', 'bottom')
export const TopBlur = makeEdge('TopBlur', 'top')
export const BottomBlur = makeEdge('BottomBlur', 'bottom')
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
