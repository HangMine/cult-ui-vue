# Fractal Grid · Cult UI Vue

查看标题背后的蓝色点阵和薄荷绿高光怎样组成扩散的波纹。

只需要组件时安装 bg-animated-fractal-dot-grid.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（bg-animated-fractal-dot-grid-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/bg-animated-fractal-dot-grid/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/bg-animated-fractal-dot-grid.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/bg-animated-fractal-dot-grid-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-animated-fractal-dot-grid.json
```

`src/cult-ui/items/bg-animated-fractal-dot-grid.ts`

Vite · `src/App.vue`

```ts
import { FractalDotGrid } from './cult-ui/items/bg-animated-fractal-dot-grid'
```

```vue
<script setup lang="ts">
import { FractalDotGrid } from './cult-ui/items/bg-animated-fractal-dot-grid'
</script>
<template>
  <div class="cu-fx-scene" style="background: #111626">
    <FractalDotGrid
      dot-color="#96b8ff"
      glow-color="#2ae9be"
      :wave-intensity="46"
      :dot-spacing="15"
      :dot-opacity="0.62"
    /><strong style="color: white">Ripple</strong>
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { FractalDotGrid } from '~~/src/cult-ui/items/bg-animated-fractal-dot-grid'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/bg-animated-fractal-dot-grid`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { FractalDotGrid } from 'cult-ui-vue/bg-animated-fractal-dot-grid'
import 'cult-ui-vue/styles/bg-animated-fractal-dot-grid.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/bg-animated-fractal-dot-grid.css'
import { FractalDotGrid } from 'cult-ui-vue/bg-animated-fractal-dot-grid'
</script>
<template>
  <div class="cu-fx-scene" style="background: #111626">
    <FractalDotGrid
      dot-color="#96b8ff"
      glow-color="#2ae9be"
      :wave-intensity="46"
      :dot-spacing="15"
      :dot-opacity="0.62"
    /><strong style="color: white">Ripple</strong>
  </div>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-animated-fractal-dot-grid-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./bg-animated-fractal-dot-grid-demo.json
```

`src/cult-ui/examples/bg-animated-fractal-dot-grid.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import FractalDotGridDemo from './cult-ui/examples/bg-animated-fractal-dot-grid.vue'
</script>

<template>
  <FractalDotGridDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import FractalDotGridDemo from '~~/src/cult-ui/examples/bg-animated-fractal-dot-grid.vue'
</script>

<template>
  <FractalDotGridDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `FractalDotGrid`
- `dotSize?: number`
- `dotSpacing?: number`
- `dotOpacity?: number`
- `gradientAnimationDuration?: number`
- `mouseTrackingStiffness?: number`
- `mouseTrackingDamping?: number`
- `waveIntensity?: number`
- `waveRadius?: number`
- `gradients?: GradientType[]`
- `dotColor?: string`
- `glowColor?: string`
- `enableNoise?: boolean`
- `noiseOpacity?: number`
- `enableMouseGlow?: boolean`
- `initialPerformance?: "medium" | "low" | "high"`
- `enableGradient?: boolean`
- `className?: string`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { FractalDotGrid } from './cult-ui/items/bg-animated-fractal-dot-grid'
</script>
<template>
  <div class="cu-fx-scene" style="background: #111626">
    <FractalDotGrid
      dot-color="#96b8ff"
      glow-color="#2ae9be"
      :wave-intensity="46"
      :dot-spacing="15"
      :dot-opacity="0.62"
    /><strong style="color: white">Ripple</strong>
  </div>
</template>
```

## 组件源码 · `bg-animated-fractal-dot-grid.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import CanvasFractalGrid from './canvas-fractal-grid.vue'
import type { FractalGridProps } from '../shared/fractal'
const props = withDefaults(defineProps<FractalGridProps>(), {
  enableNoise: true,
  enableMouseGlow: true,
})
</script>
<template><CanvasFractalGrid v-bind="props" :enable-gradient="false" /></template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
