# Grid Beam · Cult UI Vue

在四行五列的网格上切换光束开关和配色，观察线条的发光效果。

只需要组件时安装 grid-beam.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（grid-beam-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/grid-beam/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/grid-beam.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/grid-beam-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/grid-beam.json
```

`src/cult-ui/items/grid-beam.ts`

Vite · `src/App.vue`

```ts
import { GridBeam } from './cult-ui/items/grid-beam'
```

```vue
<script setup lang="ts">
import { GridBeam } from './cult-ui/items/grid-beam'
</script>

<template>
  <GridBeam active color-variant="ocean" :rows="4" :cols="5"
    style="width: min(100%, 480px); background: #0b0c10; color: white">
    <div style="padding: 72px; text-align: center">Grid beam</div>
  </GridBeam>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { GridBeam } from '~~/src/cult-ui/items/grid-beam'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/grid-beam`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { GridBeam } from 'cult-ui-vue/grid-beam'
import 'cult-ui-vue/styles/grid-beam.css'
```

```vue
<script setup lang="ts">
import { GridBeam } from 'cult-ui-vue/grid-beam'
import 'cult-ui-vue/styles/grid-beam.css'
</script>

<template>
  <GridBeam active color-variant="ocean" :rows="4" :cols="5"
    style="width: min(100%, 480px); background: #0b0c10; color: white">
    <div style="padding: 72px; text-align: center">Grid beam</div>
  </GridBeam>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/grid-beam-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./grid-beam-demo.json
```

`src/cult-ui/examples/grid-beam.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import GridBeamDemo from './cult-ui/examples/grid-beam.vue'
</script>

<template>
  <GridBeamDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import GridBeamDemo from '~~/src/cult-ui/examples/grid-beam.vue'
</script>

<template>
  <GridBeamDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `GridBeam`
- `rows?: number`
- `cols?: number`
- `colorVariant?: "colorful" | "mono" | "ocean" | "sunset"`
- `theme?: GridBeamThemeProp`
- `active?: boolean`
- `duration?: number`
- `strength?: number`
- `breathe?: boolean`
- `borderRadius?: number`
- `className?: string`
- `dividerStroke?: string`
- `#default`

### `GridBeamCanvas`
- `borderRadius?: number`
- `canvasRef?: ((el: HTMLCanvasElement | null) => void)`

### `GridBeamDividers`
- `cols?: number`
- `rows?: number`
- `dividerStroke?: string`

### `GridBeamContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { GridBeam } from './cult-ui/items/grid-beam'
import { ref } from 'vue'
const palettes = ['colorful', 'mono', 'ocean', 'sunset'] as const
const palette = ref<(typeof palettes)[number]>('colorful'),
  active = ref(true)
</script>
<template>
  <div style="width: min(100%, 660px); display: grid; gap: 14px; justify-items: center">
    <GridBeam
      :border-radius="18"
      :strength="1.6"
      :active="active"
      :color-variant="palette"
      :rows="4"
      :cols="5"
      divider-stroke="#292d34"
      style="width: 100%; background: #0b0c10; color: white"
    >
      <div style="height: 290px; display: grid; place-items: center">
        <button
          class="cu-action"
          style="
            background: #111118;
            border: 1px solid #ffffff47;
            color: white;
            box-shadow: 0 0 27px #0009;
          "
          @click="active = !active"
        >
          {{ active ? 'Turn off' : 'Turn on' }}
        </button>
      </div>
    </GridBeam>
    <select class="cu-action cu-subtle" v-model="palette" aria-label="Palette">
      <option v-for="name in palettes" :key="name">{{ name }}</option>
    </select>
  </div>
</template>
```

## 组件源码 · `grid-beam.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export { GridBeamCanvas, GridBeamDividers, GridBeamContent, useGridBeam } from '../shared/gridBeam'
export { PALETTES, resolveGridBeamPalette } from '../shared/beams'
</script>
<script setup lang="ts">
import { GridBeamDividers, GridBeamContent, useGridBeam } from '../shared/gridBeam'
import type { UseGridBeamOptions } from '../shared/beams'
const p = withDefaults(
  defineProps<
    UseGridBeamOptions & { borderRadius?: number; className?: string; dividerStroke?: string }
  >(),
  { active: true, breathe: true, theme: 'dark', duration: 3, colorVariant: 'colorful', strength: 1 },
)
const { rows: r, cols: c, canvasRef } = useGridBeam(p)
</script>
<template>
  <div
    class="cu-grid-beam"
    :class="className"
    :style="{ borderRadius: borderRadius + 'px' }"
    data-slot="grid-beam"
  >
    <GridBeamDividers :divider-stroke="dividerStroke" :rows="r" :cols="c" />
    <canvas ref="canvasRef" class="cu-artboard" aria-hidden="true" />
    <GridBeamContent><slot /></GridBeamContent>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
