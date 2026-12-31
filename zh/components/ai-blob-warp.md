# AI Blob Warp · Cult UI Vue

切换头像配色，观察着色器怎样让色块在流动中融合。

只需要组件时安装 ai-blob-warp.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（ai-blob-warp-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/ai-blob-warp/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/ai-blob-warp.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/ai-blob-warp-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/ai-blob-warp.json
```

`src/cult-ui/items/ai-blob-warp.ts`

Vite · `src/App.vue`

```ts
import { AiBlobWarpAvatar } from './cult-ui/items/ai-blob-warp'
```

```vue
<script setup lang="ts">
import { AiBlobWarpAvatar } from './cult-ui/items/ai-blob-warp'
</script>

<template>
  <AiBlobWarpAvatar :size="120" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { AiBlobWarpAvatar } from '~~/src/cult-ui/items/ai-blob-warp'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/ai-blob-warp`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { AiBlobWarpAvatar } from 'cult-ui-vue/ai-blob-warp'
import 'cult-ui-vue/styles/ai-blob-warp.css'
```

```vue
<script setup lang="ts">
import { AiBlobWarpAvatar } from 'cult-ui-vue/ai-blob-warp'
import 'cult-ui-vue/styles/ai-blob-warp.css'
</script>

<template>
  <AiBlobWarpAvatar :size="120" />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@paper-design/shaders@0.0.84`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/ai-blob-warp-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./ai-blob-warp-demo.json
```

`src/cult-ui/examples/ai-blob-warp.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import AiBlobWarpAvatarDemo from './cult-ui/examples/ai-blob-warp.vue'
</script>

<template>
  <AiBlobWarpAvatarDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import AiBlobWarpAvatarDemo from '~~/src/cult-ui/examples/ai-blob-warp.vue'
</script>

<template>
  <AiBlobWarpAvatarDemo />
</template>
```

这里只提供界面和本地交互。请在自己的应用里接入实际服务。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `AiBlobWarpAvatar`
- `warpProps?: (WarpParams & { width?: number; height?: number; className?: string; })`
- `pulseDurationSec?: number`
- `size?: string | number`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { AiBlobWarpAvatar } from './cult-ui/items/ai-blob-warp'
import { ref } from 'vue'
const colors = [
  ['#ff0080', '#7928ca', '#00d4ff', '#0070f3'],
  ['#ffb35b', '#f22468', '#b215ce'],
  ['#76ff92', '#037f65', '#00f7fe', '#0f93fa'],
]
const current = ref(0)
</script>
<template>
  <div style="display: grid; place-items: center; gap: 20px">
    <AiBlobWarpAvatar :size="120" :warp-props="{ colors: colors[current], speed: 1.4 }" />
    <div class="cu-inline">
      <button
        v-for="(palette, i) in colors"
        :key="i"
        type="button"
        :aria-label="'Palette ' + (i + 1)"
        :aria-pressed="current === i"
        @click="current = i"
        :style="{
          width: '27px',
          height: '27px',
          borderRadius: '50%',
          border: '2px solid white',
          background: 'linear-gradient(140deg,' + palette.join(',') + ')',
          boxShadow: current === i ? '0 0 0 1.5px currentColor' : '0 1px 4px #0002',
          cursor: 'pointer',
        }"
      />
    </div>
  </div>
</template>
```

## 组件源码 · `ai-blob-warp.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { computed } from 'vue'
import { warpFragmentShader, WarpPatterns, type WarpParams } from '@paper-design/shaders'
import ShaderLayer from '../shared/ShaderLayer.vue'
import { sizing, colorList } from '../shared/shader'
const p = withDefaults(
  defineProps<{
    warpProps?: WarpParams & { width?: number; height?: number; className?: string }
    pulseDurationSec?: number
    size?: number | string
  }>(),
  { pulseDurationSec: 5.2, size: 48 },
)
const size = computed(() => (typeof p.size === 'number' ? p.size + 'px' : p.size))
const config = computed(() => ({
  colors: ['#ff0080', '#7928ca', '#00d4ff', '#0070f3'],
  distortion: 0.25,
  proportion: 0.54,
  scale: 0.2,
  shape: 'checks' as const,
  shapeScale: 1,
  softness: 1,
  speed: 1,
  swirl: 0.8,
  swirlIterations: 10,
  ...p.warpProps,
}))
const uniforms = computed(() => {
  const w = config.value
  return {
    ...sizing(w),
    ...colorList(w.colors, 10),
    u_distortion: w.distortion,
    u_proportion: w.proportion,
    u_shape: WarpPatterns[w.shape],
    u_shapeScale: w.shapeScale,
    u_softness: w.softness,
    u_swirl: w.swirl,
    u_swirlIterations: w.swirlIterations,
  }
})
</script>
<template>
  <div
    class="cu-blob"
    :style="{ width: size, height: size, '--cu-blob-pulse': pulseDurationSec + 's' }"
  >
    <div class="cu-blob-lens">
      <ShaderLayer
        :class="warpProps?.className"
        :fragment="warpFragmentShader"
        :uniforms="uniforms"
        :speed="config.speed"
        :frame="config.frame"
        :fallback="
          'conic-gradient(from 50deg,' + config.colors.join(',') + ',' + config.colors[0] + ')'
        "
      />
    </div>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
