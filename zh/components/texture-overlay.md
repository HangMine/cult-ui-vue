# Texture Overlay · Cult UI Vue

在同一背景上选择不同 CSS 纹理，对比图案的疏密和叠加效果。

只需要组件时安装 texture-overlay.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（texture-overlay-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/texture-overlay/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/texture-overlay.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/texture-overlay-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/texture-overlay.json
```

`src/cult-ui/items/texture-overlay.ts`

Vite · `src/App.vue`

```ts
import { TextureOverlay } from './cult-ui/items/texture-overlay'
```

```vue
<script setup lang="ts">
import { TextureOverlay } from './cult-ui/items/texture-overlay'
</script>

<template>
  <div style="position: relative; padding: 80px; background: #92e5c8">
    <TextureOverlay texture="grid" />
    Grid texture
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { TextureOverlay } from '~~/src/cult-ui/items/texture-overlay'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/texture-overlay`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { TextureOverlay } from 'cult-ui-vue/texture-overlay'
import 'cult-ui-vue/styles/texture-overlay.css'
```

```vue
<script setup lang="ts">
import { TextureOverlay } from 'cult-ui-vue/texture-overlay'
import 'cult-ui-vue/styles/texture-overlay.css'
</script>

<template>
  <div style="position: relative; padding: 80px; background: #92e5c8">
    <TextureOverlay texture="grid" />
    Grid texture
  </div>
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/texture-overlay-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./texture-overlay-demo.json
```

`src/cult-ui/examples/texture-overlay.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import TextureOverlayDemo from './cult-ui/examples/texture-overlay.vue'
</script>

<template>
  <TextureOverlayDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import TextureOverlayDemo from '~~/src/cult-ui/examples/texture-overlay.vue'
</script>

<template>
  <TextureOverlayDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `TextureOverlay`
- `texture: TextureType`（必填）
- `opacity?: number`
- `className?: string`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { TextureOverlay } from './cult-ui/items/texture-overlay'
import { ref } from 'vue'
const names = [
  'dots',
  'grid',
  'noise',
  'crosshatch',
  'diagonal',
  'scatteredDots',
  'halftone',
  'triangular',
  'chevron',
  'paperGrain',
  'horizontalLines',
  'verticalLines',
  'none',
] as const
const type = ref<(typeof names)[number]>('dots')
</script>
<template>
  <div class="wrap">
    <div class="sample"><TextureOverlay :texture="type" /><span>Patterns</span></div>
    <select v-model="type" class="cu-action cu-subtle" aria-label="Texture">
      <option v-for="name in names" :key="name">{{ name }}</option>
    </select>
  </div>
</template>
<style scoped>
.wrap {
  width: min(100%, 420px);
  display: grid;
  gap: 14px;
  justify-items: center;
}
.sample {
  width: 100%;
  min-height: 210px;
  position: relative;
  background: linear-gradient(125deg, #8df2ca, #74bcdb);
  display: grid;
  place-items: center;
  border-radius: 16px;
  overflow: hidden;
}
.sample span {
  font-size: 42px;
  letter-spacing: -0.055em;
  font-weight: 720;
  color: #0c3340;
  position: relative;
}
</style>
```

## 组件源码 · `texture-overlay.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { textureStyles, type TextureType } from '../shared/texture'
withDefaults(defineProps<{ texture: TextureType; opacity?: number; className?: string }>(), {
  opacity: 1,
})
</script>
<template>
  <div
    v-if="texture !== 'none'"
    aria-hidden="true"
    class="cu-overlay"
    :class="className"
    :style="{ ...textureStyles[texture], opacity }"
  />
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
