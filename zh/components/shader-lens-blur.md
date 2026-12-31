# Shader Lens Blur · Cult UI Vue

拖动滑块切换四种着色器效果，对比光晕的形状和模糊程度。

只需要组件时安装 shader-lens-blur.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（shader-lens-blur-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/shader-lens-blur/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/shader-lens-blur.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/shader-lens-blur-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/shader-lens-blur.json
```

`src/cult-ui/items/shader-lens-blur.ts`

Vite · `src/App.vue`

```ts
import { ShaderLensBlur } from './cult-ui/items/shader-lens-blur'
```

```vue
<script setup lang="ts">
import { ShaderLensBlur } from './cult-ui/items/shader-lens-blur'
import { ref } from 'vue'
const variation = ref(3)
</script>
<template>
  <div style="display: grid; width: min(100%, 540px); justify-items: center; gap: 16px">
    <ShaderLensBlur :config="{ variation, height: '305px' }" style="border-radius: 15px" />
    <input
      v-model.number="variation"
      min="0"
      max="3"
      step="1"
      type="range"
      aria-label="Variation"
      style="accent-color: currentColor"
    />
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { ShaderLensBlur } from '~~/src/cult-ui/items/shader-lens-blur'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/shader-lens-blur`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { ShaderLensBlur } from 'cult-ui-vue/shader-lens-blur'
import 'cult-ui-vue/styles/shader-lens-blur.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/shader-lens-blur.css'
import { ShaderLensBlur } from 'cult-ui-vue/shader-lens-blur'
import { ref } from 'vue'
const variation = ref(3)
</script>
<template>
  <div style="display: grid; width: min(100%, 540px); justify-items: center; gap: 16px">
    <ShaderLensBlur :config="{ variation, height: '305px' }" style="border-radius: 15px" />
    <input
      v-model.number="variation"
      min="0"
      max="3"
      step="1"
      type="range"
      aria-label="Variation"
      style="accent-color: currentColor"
    />
  </div>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@paper-design/shaders@0.0.84`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/shader-lens-blur-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./shader-lens-blur-demo.json
```

`src/cult-ui/examples/shader-lens-blur.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import ShaderLensBlurDemo from './cult-ui/examples/shader-lens-blur.vue'
</script>

<template>
  <ShaderLensBlurDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import ShaderLensBlurDemo from '~~/src/cult-ui/examples/shader-lens-blur.vue'
</script>

<template>
  <ShaderLensBlurDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `ShaderLensBlur`
- `config?: Partial<ShaderConfig>`
- `className?: string`
- `darkMode?: boolean`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { ShaderLensBlur } from './cult-ui/items/shader-lens-blur'
import { ref } from 'vue'
const variation = ref(3)
</script>
<template>
  <div style="display: grid; width: min(100%, 540px); justify-items: center; gap: 16px">
    <ShaderLensBlur :config="{ variation, height: '305px' }" style="border-radius: 15px" />
    <input
      v-model.number="variation"
      min="0"
      max="3"
      step="1"
      type="range"
      aria-label="Variation"
      style="accent-color: currentColor"
    />
  </div>
</template>
```

## 组件源码 · `shader-lens-blur.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export { configAtom } from '../shared/lens'
</script>
<script setup lang="ts">
import LensSurface from '../shared/LensSurface.vue'
import { configAtom, type ShaderConfig } from '../shared/lens'
withDefaults(
  defineProps<{ config?: Partial<ShaderConfig>; className?: string; darkMode?: boolean }>(),
  { darkMode: undefined },
)
</script>
<template>
  <LensSurface
    :config="{ ...configAtom, ...config }"
    :class="className"
    :dark-mode="darkMode"
    mode="theme"
  />
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
