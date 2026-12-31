# Halo Progress · Cult UI Vue

拖动滑块模拟资源上传，观察进度条和百分比同步变化。

只需要组件时安装 halo-progress.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（halo-progress-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/halo-progress/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-progress.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-progress-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-progress.json
```

`src/cult-ui/items/halo-progress.ts`

Vite · `src/App.vue`

```ts
import { HaloProgress } from './cult-ui/items/halo-progress'
```

```vue
<script setup lang="ts">
import { HaloProgress } from './cult-ui/items/halo-progress'
</script>

<template>
  <HaloProgress label="Uploading" :value="68" show-value />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloProgress } from '~~/src/cult-ui/items/halo-progress'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-progress`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloProgress } from 'cult-ui-vue/halo-progress'
import 'cult-ui-vue/styles/halo-progress.css'
```

```vue
<script setup lang="ts">
import { HaloProgress } from 'cult-ui-vue/halo-progress'
import 'cult-ui-vue/styles/halo-progress.css'
</script>

<template>
  <HaloProgress label="Uploading" :value="68" show-value />
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-progress-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./halo-progress-demo.json
```

`src/cult-ui/examples/halo-progress.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloProgressDemo from './cult-ui/examples/halo-progress.vue'
</script>

<template>
  <HaloProgressDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloProgressDemo from '~~/src/cult-ui/examples/halo-progress.vue'
</script>

<template>
  <HaloProgressDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloProgress`
- `value?: number | null`
- `min?: number`
- `max?: number`
- `label?: string`
- `showValue?: boolean`
- `translucent?: boolean`
- `trackClassName?: string`
- `indicatorClassName?: string`
- `#label`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { HaloProgress } from './cult-ui/items/halo-progress'
import { ref } from 'vue'
const value = ref(67)
</script>
<template>
  <div style="width: min(290px, 100%); display: grid; gap: 18px">
    <HaloProgress label="Uploading assets" :value="value" show-value />
    <input type="range" aria-label="Upload progress" v-model.number="value" min="0" max="100" />
  </div>
</template>
```

## 组件源码 · `halo-progress.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { computed, useId } from 'vue'
import { clamp } from '../shared/model'
const p = withDefaults(
  defineProps<{
    value?: number | null
    min?: number
    max?: number
    label?: string
    showValue?: boolean
    translucent?: boolean
    trackClassName?: string
    indicatorClassName?: string
  }>(),
  { min: 0, max: 100, translucent: true },
)
const id = useId()
const ratio = computed(() =>
  p.value == null ? null : clamp((p.value - p.min) / Math.max(0.00001, p.max - p.min), 0, 1),
)
</script>
<template>
  <div class="cu-progress">
    <div v-if="label || showValue || $slots.label" class="cu-progress-meta">
      <span :id="id"
        ><slot name="label">{{ label }}</slot></span
      >
      <span v-if="showValue && ratio !== null">{{ Math.round(ratio * 100) }}%</span>
    </div>
    <div
      class="cu-halo cu-progress-track"
      :data-solid="!translucent"
      :class="trackClassName"
      role="progressbar"
      :aria-valuemin="min"
      :aria-valuemax="max"
      :aria-valuenow="ratio !== null ? min + ratio * (max - min) : undefined"
      :aria-labelledby="label || $slots.label ? id : undefined"
      :aria-label="!label && !$slots.label ? 'Progress' : undefined"
    >
      <span
        class="cu-progress-meter"
        :class="indicatorClassName"
        :style="{ width: ratio === null ? '40%' : ratio * 100 + '%' }"
        :data-busy="ratio === null"
      />
    </div>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
