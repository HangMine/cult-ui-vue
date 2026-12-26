# Shader Shape Lens Blur · Cult UI Vue

调整透镜的尺寸和着色器参数，实时观察图形与光晕的变化。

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

Nuxt 4 · `app/app.vue`

```ts
import { ImprovedShaderAnimation } from '~~/src/cult-ui/items/shader-shape-lens-blur'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/shader-shape-lens-blur`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { ImprovedShaderAnimation } from 'cult-ui-vue/shader-shape-lens-blur'
import 'cult-ui-vue/styles/shader-shape-lens-blur.css'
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

## API

### `ImprovedShaderAnimation`
- `initialConfig?: Partial<ShaderConfig>`

### `ShaderAnimation`
- `config: ShaderConfig`（必填）
- `mode?: "theme" | "plain"`
- `darkMode?: boolean`
- `#default`

## 示例代码

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import { ImprovedShaderAnimation } from 'cult-ui-vue'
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
