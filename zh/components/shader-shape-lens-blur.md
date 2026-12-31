# Shader Shape Lens Blur · Cult UI Vue

调整透镜的尺寸和着色器参数，实时观察图形与光晕的变化。

只需要组件时安装 shader-shape-lens-blur.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（shader-shape-lens-blur-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/shader-shape-lens-blur/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/shader-shape-lens-blur.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/shader-shape-lens-blur-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/shader-shape-lens-blur.json
```

`src/cult-ui/items/shader-shape-lens-blur.ts`

Vite · `src/App.vue`

```ts
import { ImprovedShaderAnimation } from './cult-ui/items/shader-shape-lens-blur'
```

```vue
<script setup lang="ts">
import { ImprovedShaderAnimation } from './cult-ui/items/shader-shape-lens-blur'
</script>
<template>
  <ImprovedShaderAnimation />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { ImprovedShaderAnimation } from '~~/src/cult-ui/items/shader-shape-lens-blur'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/shader-shape-lens-blur`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { ImprovedShaderAnimation } from 'cult-ui-vue/shader-shape-lens-blur'
import 'cult-ui-vue/styles/shader-shape-lens-blur.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/shader-shape-lens-blur.css'
import { ImprovedShaderAnimation } from 'cult-ui-vue/shader-shape-lens-blur'
</script>
<template>
  <ImprovedShaderAnimation />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@paper-design/shaders@0.0.84`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/shader-shape-lens-blur-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./shader-shape-lens-blur-demo.json
```

`src/cult-ui/examples/shader-shape-lens-blur.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import ImprovedShaderAnimationDemo from './cult-ui/examples/shader-shape-lens-blur.vue'
</script>

<template>
  <ImprovedShaderAnimationDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import ImprovedShaderAnimationDemo from '~~/src/cult-ui/examples/shader-shape-lens-blur.vue'
</script>

<template>
  <ImprovedShaderAnimationDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `ImprovedShaderAnimation`
- `initialConfig?: Partial<ShaderConfig>`

### `ShaderAnimation`
- `config: ShaderConfig`（必填）
- `mode?: "theme" | "plain"`
- `darkMode?: boolean`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { ImprovedShaderAnimation } from './cult-ui/items/shader-shape-lens-blur'
</script>
<template>
  <ImprovedShaderAnimation />
</template>
```

## 组件源码 · `shader-shape-lens-blur.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export { default as ShaderAnimation } from '../shared/LensSurface.vue'
</script>
<script setup lang="ts">
import { reactive } from 'vue'
import LensSurface from '../shared/LensSurface.vue'
import type { ShaderConfig } from '../shared/lens'
const p = defineProps<{ initialConfig?: Partial<ShaderConfig> }>()
const config = reactive<ShaderConfig>({
  variation: 0,
  color1: '#ff0000',
  color2: '#00ff00',
  color3: '#0000ff',
  color4: '#ffff00',
  enableHover: true,
  invertMouse: true,
  width: '100%',
  height: '300px',
  ...p.initialConfig,
})
const keys = ['color1', 'color2', 'color3', 'color4'] as const
defineExpose({ config })
</script>
<template>
  <div class="cu-lens-editor">
    <div class="cu-lens-stage"><LensSurface :config="config" /></div>
    <div class="cu-lens-controls">
      <label
        >Variation
        <select v-model.number="config.variation" class="cu-action cu-subtle">
          <option v-for="i in 4" :key="i" :value="i - 1">{{ i - 1 }}</option>
        </select></label
      >
      <div class="cu-inline">
        <input
          v-for="name in keys"
          :key="name"
          v-model="config[name]"
          type="color"
          :aria-label="name"
        />
      </div>
      <label>Width <input class="cu-flow-input" v-model="config.width" /></label>
      <label>Height <input class="cu-flow-input" v-model="config.height" /></label>
      <label>Enable hover <input type="checkbox" v-model="config.enableHover" /></label>
      <label>Invert pointer <input type="checkbox" v-model="config.invertMouse" /></label>
    </div>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
