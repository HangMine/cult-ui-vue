# Animated Gradient · Cult UI Vue

在标题背后放置动态径向渐变，查看缓慢流动的极光效果。

只需要组件时安装 bg-animated-gradient.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（bg-animated-gradient-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/bg-animated-gradient/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/bg-animated-gradient.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/bg-animated-gradient-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-animated-gradient.json
```

`src/cult-ui/items/bg-animated-gradient.ts`

Vite · `src/App.vue`

```ts
import { GradientAnimation } from './cult-ui/items/bg-animated-gradient'
```

```vue
<script setup lang="ts">
import { GradientAnimation } from './cult-ui/items/bg-animated-gradient'
</script>

<template>
  <div style="position: relative; width: min(100%, 480px); height: 240px; overflow: hidden">
    <GradientAnimation :animation-duration="5" />
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { GradientAnimation } from '~~/src/cult-ui/items/bg-animated-gradient'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/bg-animated-gradient`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { GradientAnimation } from 'cult-ui-vue/bg-animated-gradient'
import 'cult-ui-vue/styles/bg-animated-gradient.css'
```

```vue
<script setup lang="ts">
import { GradientAnimation } from 'cult-ui-vue/bg-animated-gradient'
import 'cult-ui-vue/styles/bg-animated-gradient.css'
</script>

<template>
  <div style="position: relative; width: min(100%, 480px); height: 240px; overflow: hidden">
    <GradientAnimation :animation-duration="5" />
  </div>
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-animated-gradient-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./bg-animated-gradient-demo.json
```

`src/cult-ui/examples/bg-animated-gradient.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import GradientAnimationDemo from './cult-ui/examples/bg-animated-gradient.vue'
</script>

<template>
  <GradientAnimationDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import GradientAnimationDemo from '~~/src/cult-ui/examples/bg-animated-gradient.vue'
</script>

<template>
  <GradientAnimationDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `GradientAnimation`
- `gradients?: GradientType[]`
- `animationDuration?: number`
- `className?: string`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import './cult-ui/styles/fields.css'

import { GradientAnimation } from './cult-ui/items/bg-animated-gradient'
</script>
<template>
  <div class="cu-fx-scene" style="background: #fff5da">
    <GradientAnimation :animation-duration="5" /><strong style="color: #453254">Aurora</strong>
  </div>
</template>
```

## 组件源码 · `bg-animated-gradient.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { useTemplateRef, watch } from 'vue'
import { defaultGradients, type GradientType } from '../shared/gradients'
import { useFrame } from '../shared/motion'
const p = withDefaults(
  defineProps<{ gradients?: GradientType[]; animationDuration?: number; className?: string }>(),
  { gradients: () => defaultGradients, animationDuration: 20 },
)
const root = useTemplateRef('root')
function gradient(g: GradientType) {
  return (
    'radial-gradient(circle at ' +
    g.centerX +
    '% ' +
    g.centerY +
    '%, ' +
    g.stops.map((stop) => stop.color + ' ' + stop.position + '%').join(', ') +
    ')'
  )
}
function paint(ms: number) {
  const phases = p.gradients.length - 1
  const duration = Math.max(1, p.animationDuration * 1000)
  const at =
    p.animationDuration > 0 ? Math.max(0, phases) * (1 - Math.abs(((ms / duration) % 2) - 1)) : 0
  if (!root.value) return
  for (const [i, node] of Array.from(root.value.children).entries()) {
    ;(node as HTMLElement).style.opacity = String(Math.max(0, 1 - Math.abs(at - i)))
  }
}
useFrame(root, paint, () => p.gradients.length > 1 && p.animationDuration > 0)
watch(
  () => p.gradients,
  () => paint(0),
  { flush: 'post' },
)
</script>
<template>
  <div ref="root" class="cu-overlay cu-gradient-frames" :class="className" aria-hidden="true">
    <div
      v-for="(g, i) in gradients"
      class="cu-overlay"
      :key="i"
      :style="{ background: gradient(g), opacity: i ? 0 : 1 }"
    />
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
