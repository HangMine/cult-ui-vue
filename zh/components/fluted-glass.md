# Fluted Glass · Cult UI Vue

切换玻璃形状并调整扭曲强度，观察照片透过竖纹时的折射变化。

只需要组件时安装 fluted-glass.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（fluted-glass-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/fluted-glass/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/fluted-glass.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/fluted-glass-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/fluted-glass.json
```

`src/cult-ui/items/fluted-glass.ts`

Vite · `src/App.vue`

```ts
import { FlutedGlass } from './cult-ui/items/fluted-glass'
```

```vue
<script setup lang="ts">
import { FlutedGlass } from './cult-ui/items/fluted-glass'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
</script>

<template>
  <FlutedGlass :image="image" :size="0.35" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { FlutedGlass } from '~~/src/cult-ui/items/fluted-glass'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/fluted-glass`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { FlutedGlass } from 'cult-ui-vue/fluted-glass'
import 'cult-ui-vue/styles/fluted-glass.css'
```

```vue
<script setup lang="ts">
import { FlutedGlass } from 'cult-ui-vue/fluted-glass'
import 'cult-ui-vue/styles/fluted-glass.css'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
</script>

<template>
  <FlutedGlass :image="image" :size="0.35" />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@paper-design/shaders@0.0.84`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/fluted-glass-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./fluted-glass-demo.json
```

`src/cult-ui/examples/fluted-glass.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import FlutedGlassDemo from './cult-ui/examples/fluted-glass.vue'
</script>

<template>
  <FlutedGlassDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import FlutedGlassDemo from '~~/src/cult-ui/examples/fluted-glass.vue'
</script>

<template>
  <FlutedGlassDemo />
</template>
```

示例引用本地素材。使用含示例的 JSON 一起导入。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `FlutedGlass`
- `width?: number`
- `height?: number`
- `image?: string | HTMLImageElement`
- `colorBack?: string`
- `colorShadow?: string`
- `colorHighlight?: string`
- `size?: number`
- `shadows?: number`
- `highlights?: number`
- `shape?: "pattern" | "wave" | "lines" | "linesIrregular" | "zigzag"`
- `angle?: number`
- `distortionShape?: "flat" | "contour" | "prism" | "lens" | "cascade"`
- `distortion?: number`
- `shift?: number`
- `stretch?: number`
- `blur?: number`
- `edges?: number`
- `grainMixer?: number`
- `grainOverlay?: number`
- `fit?: "none" | "contain" | "cover"`
- `scale?: number`
- `rotation?: number`
- `originX?: number`
- `originY?: number`
- `offsetX?: number`
- `offsetY?: number`
- `worldWidth?: number`
- `worldHeight?: number`
- `margin?: number`
- `marginLeft?: number`
- `marginRight?: number`
- `marginTop?: number`
- `marginBottom?: number`
- `className?: string`
- `maxPixelCount?: number`
- `@error (reason: unknown) => void`
- `@load () => void`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { FlutedGlass } from './cult-ui/items/fluted-glass'
import { ref } from 'vue'
import { twilightPoster } from './cult-ui/demo/demo-media'
const choices = ['lines', 'linesIrregular', 'wave', 'zigzag', 'pattern'] as const
const shape = ref<(typeof choices)[number]>('lines'),
  amount = ref(0.62)
</script>
<template>
  <div style="width: min(100%, 530px); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px">
    <FlutedGlass
      :image="twilightPoster"
      :shape="shape"
      :distortion="amount"
      :size="0.35"
      :highlights="0.33"
      style="border-radius: 16px"
    />
    <div class="cu-inline">
      <select class="cu-action cu-subtle" v-model="shape" aria-label="Glass shape">
        <option v-for="choice in choices" :key="choice">{{ choice }}</option>
      </select>
      <input
        aria-label="Distortion"
        type="range"
        v-model.number="amount"
        min="0"
        max="1"
        step=".01"
        style="accent-color: currentColor; min-width: 0; flex: 1"
      />
    </div>
  </div>
</template>
```

## 组件源码 · `fluted-glass.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
import { landscapes } from '../shared/scenery'
export const defaultFlutedGlassProps = {
  width: 1280,
  height: 720,
  image: landscapes[1],
  colorBack: '#00000000',
  colorShadow: '#000',
  colorHighlight: '#fff',
  size: 0.5,
  shadows: 0.25,
  highlights: 0.1,
  shape: 'lines',
  angle: 0,
  distortionShape: 'prism',
  distortion: 0.5,
  shift: 0,
  stretch: 0,
  blur: 0,
  edges: 0.25,
  margin: 0,
  grainMixer: 0,
  grainOverlay: 0,
  fit: 'cover',
} as const
</script>
<script setup lang="ts">
import { ref, computed, onMounted, shallowRef, watch } from 'vue'
import {
  flutedGlassFragmentShader,
  GlassDistortionShapes,
  GlassGridShapes,
  type GlassDistortionShape,
  type GlassGridShape,
} from '@paper-design/shaders'
import ShaderLayer from '../shared/ShaderLayer.vue'
import { sizing, shaderColor } from '../shared/shader'
const p = withDefaults(
  defineProps<{
    width?: number
    height?: number
    image?: string | HTMLImageElement
    colorBack?: string
    colorShadow?: string
    colorHighlight?: string
    size?: number
    shadows?: number
    highlights?: number
    shape?: GlassGridShape
    angle?: number
    distortionShape?: GlassDistortionShape
    distortion?: number
    shift?: number
    stretch?: number
    blur?: number
    edges?: number
    grainMixer?: number
    grainOverlay?: number
    fit?: 'none' | 'cover' | 'contain'
    scale?: number
    rotation?: number
    originX?: number
    originY?: number
    offsetX?: number
    offsetY?: number
    worldWidth?: number
    worldHeight?: number
    margin?: number
    marginLeft?: number
    marginRight?: number
    marginTop?: number
    marginBottom?: number
    className?: string
    maxPixelCount?: number
  }>(),
  defaultFlutedGlassProps,
)
const emit = defineEmits<{ load: []; error: [reason: unknown] }>()
const source = shallowRef<HTMLImageElement>(),
  ready = ref(false)
const imageSrc = computed(() => (typeof p.image === 'string' ? p.image : p.image.src))
onMounted(() =>
  watch(
    () => p.image,
    (value, _, cleanup) => {
      source.value = undefined
      ready.value = false
      let alive = true
      cleanup(() => (alive = false))
      const image = typeof value === 'string' ? new Image() : value
      if (typeof value === 'string') {
        image.crossOrigin = 'anonymous'
        image.src = value
      }
      void image
        .decode()
        .then(() => {
          if (alive) source.value = image
        })
        .catch((e) => {
          if (alive) emit('error', e)
        })
    },
    { immediate: true },
  ),
)
const uniforms = computed(() => ({
  ...sizing(p),
  u_image: source.value,
  u_colorBack: shaderColor(p.colorBack),
  u_colorShadow: shaderColor(p.colorShadow),
  u_colorHighlight: shaderColor(p.colorHighlight),
  u_shadows: p.shadows,
  u_size: p.size,
  u_angle: p.angle,
  u_distortion: p.distortion,
  u_shift: p.shift,
  u_blur: p.blur,
  u_edges: p.edges,
  u_marginLeft: p.marginLeft ?? p.margin,
  u_marginRight: p.marginRight ?? p.margin,
  u_marginTop: p.marginTop ?? p.margin,
  u_marginBottom: p.marginBottom ?? p.margin,
  u_stretch: p.stretch,
  u_distortionShape: GlassDistortionShapes[p.distortionShape],
  u_shape: GlassGridShapes[p.shape],
  u_highlights: p.highlights,
  u_grainMixer: p.grainMixer,
  u_grainOverlay: p.grainOverlay,
}))
function onReady() {
  ready.value = true
  emit('load')
}
function onFallback(reason: unknown) {
  ready.value = false
  emit('error', reason)
}
</script>
<template>
  <div
    class="cu-fluted-glass"
    :class="className"
    :style="{ width: 'min(100%, ' + width + 'px)', aspectRatio: width + '/' + height }"
  >
    <div
      v-if="!ready"
      aria-hidden="true"
      class="cu-overlay cu-fluted-fallback"
      :style="{
        backgroundImage:
          'repeating-linear-gradient(' +
          (90 + angle) +
          'deg,#fff2,transparent 3%,#0003 4%),url(' +
          JSON.stringify(imageSrc) +
          ')',
      }"
    />
    <ShaderLayer
      v-if="source"
      :fragment="flutedGlassFragmentShader"
      :uniforms="uniforms"
      :speed="0"
      :max-pixels="maxPixelCount"
      @ready="onReady"
      @fallback="onFallback"
    />
    <slot />
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
