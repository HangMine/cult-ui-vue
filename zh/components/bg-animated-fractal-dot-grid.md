# Fractal Grid · Cult UI Vue

查看标题背后的蓝色点阵和薄荷绿高光怎样组成扩散的波纹。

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

Nuxt 4 · `app/app.vue`

```ts
import { FractalDotGrid } from '~~/src/cult-ui/items/bg-animated-fractal-dot-grid'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/bg-animated-fractal-dot-grid`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { FractalDotGrid } from 'cult-ui-vue/bg-animated-fractal-dot-grid'
import 'cult-ui-vue/styles/bg-animated-fractal-dot-grid.css'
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

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import { FractalDotGrid } from 'cult-ui-vue'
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
