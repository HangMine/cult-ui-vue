# Stripe Bg Guides · Cult UI Vue

在八列布局中组合实线与虚线，观察高光沿辅助线移动的效果。

只需要组件时安装 stripe-bg-guides.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（stripe-bg-guides-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/stripe-bg-guides/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/stripe-bg-guides.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/stripe-bg-guides-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/stripe-bg-guides.json
```

`src/cult-ui/items/stripe-bg-guides.ts`

Vite · `src/App.vue`

```ts
import { StripeBgGuides } from './cult-ui/items/stripe-bg-guides'
```

```vue
<script setup lang="ts">
import { StripeBgGuides } from './cult-ui/items/stripe-bg-guides'
</script>
<template>
  <div class="cu-fx-scene" style="background: #0a0b12">
    <StripeBgGuides
      contained
      dark-mode
      :column-count="8"
      :randomize="false"
      :solid-lines="[2, 4, 6]"
      :animation-duration="3"
      :animation-delay="-0.44"
      glow-color="#91ffe6"
      glow-size="125px"
      :glow-opacity="0.95"
    />
    <strong style="color: #eefffa">Guides</strong>
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { StripeBgGuides } from '~~/src/cult-ui/items/stripe-bg-guides'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/stripe-bg-guides`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { StripeBgGuides } from 'cult-ui-vue/stripe-bg-guides'
import 'cult-ui-vue/styles/stripe-bg-guides.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/stripe-bg-guides.css'
import { StripeBgGuides } from 'cult-ui-vue/stripe-bg-guides'
</script>
<template>
  <div class="cu-fx-scene" style="background: #0a0b12">
    <StripeBgGuides
      contained
      dark-mode
      :column-count="8"
      :randomize="false"
      :solid-lines="[2, 4, 6]"
      :animation-duration="3"
      :animation-delay="-0.44"
      glow-color="#91ffe6"
      glow-size="125px"
      :glow-opacity="0.95"
    />
    <strong style="color: #eefffa">Guides</strong>
  </div>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/stripe-bg-guides-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./stripe-bg-guides-demo.json
```

`src/cult-ui/examples/stripe-bg-guides.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import StripeBgGuidesDemo from './cult-ui/examples/stripe-bg-guides.vue'
</script>

<template>
  <StripeBgGuidesDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import StripeBgGuidesDemo from '~~/src/cult-ui/examples/stripe-bg-guides.vue'
</script>

<template>
  <StripeBgGuidesDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `StripeBgGuides`
- `columnCount?: number`
- `className?: string`
- `solidLines?: number[]`
- `animated?: boolean`
- `animationDuration?: number`
- `animationDelay?: number`
- `glowColor?: string`
- `glowSize?: string`
- `glowOpacity?: number`
- `randomize?: boolean`
- `randomInterval?: number`
- `direction?: "both" | "random" | "top-to-bottom" | "bottom-to-top"`
- `easing?: "spring" | "easeInOut" | "easeIn" | "easeOut" | "linear"`
- `responsive?: boolean`
- `minColumnWidth?: string`
- `maxActiveColumns?: number`
- `darkMode?: boolean`
- `contained?: boolean`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { StripeBgGuides } from './cult-ui/items/stripe-bg-guides'
</script>
<template>
  <div class="cu-fx-scene" style="background: #0a0b12">
    <StripeBgGuides
      contained
      dark-mode
      :column-count="8"
      :randomize="false"
      :solid-lines="[2, 4, 6]"
      :animation-duration="3"
      :animation-delay="-0.44"
      glow-color="#91ffe6"
      glow-size="125px"
      :glow-opacity="0.95"
    />
    <strong style="color: #eefffa">Guides</strong>
  </div>
</template>
```

## 组件源码 · `stripe-bg-guides.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { computed, useTemplateRef, watch, ref } from 'vue'
import { useElementSize } from '@vueuse/core'
import { useReducedMotion, useVisible } from '../shared/motion'
const p = withDefaults(
  defineProps<{
    columnCount?: number
    className?: string
    solidLines?: number[]
    animated?: boolean
    animationDuration?: number
    animationDelay?: number
    glowColor?: string
    glowSize?: string
    glowOpacity?: number
    randomize?: boolean
    randomInterval?: number
    direction?: 'top-to-bottom' | 'bottom-to-top' | 'both' | 'random'
    easing?: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'spring'
    responsive?: boolean
    minColumnWidth?: string
    maxActiveColumns?: number
    darkMode?: boolean
    contained?: boolean
  }>(),
  {
    columnCount: 4,
    solidLines: () => [],
    animated: true,
    animationDuration: 62,
    animationDelay: 0.8,
    glowColor: '#85d7a0',
    glowSize: '10vh',
    glowOpacity: 0.4,
    randomize: true,
    randomInterval: 9000,
    direction: 'both',
    easing: 'spring',
    minColumnWidth: '4rem',
    maxActiveColumns: 3,
  },
)
const root = useTemplateRef('root'),
  measure = useTemplateRef('measure')
const visible = useVisible(root),
  reduced = useReducedMotion()
const { width } = useElementSize(root),
  col = useElementSize(measure)
const count = computed(() =>
  Math.max(
    1,
    Math.min(
      120,
      Math.floor(p.responsive && col.width.value ? width.value / col.width.value : p.columnCount),
    ),
  ),
)
const active = ref<number[]>([]),
  reversed = ref<number[]>([])
const timings = {
  linear: 'linear',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
  spring: 'cubic-bezier(.25,.7,.22,1)',
}
function choose() {
  const all = Array.from({ length: count.value }, (_, i) => i + 1)
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[all[i], all[j]] = [all[j]!, all[i]!]
  }
  active.value = all.slice(0, Math.max(0, p.maxActiveColumns))
  reversed.value = all.filter(() => Math.random() < 0.5)
}
watch(
  [
    visible,
    count,
    () => p.randomize,
    () => p.randomInterval,
    () => p.maxActiveColumns,
    reduced,
    () => p.animated,
  ],
  ([view], _, clear) => {
    if (!view || !p.animated || reduced.value) return
    choose()
    if (p.randomize) {
      const id = setInterval(choose, Math.max(100, p.randomInterval))
      clear(() => clearInterval(id))
    }
  },
  { immediate: true },
)
function direction(i: number) {
  if (p.direction === 'both') return 'alternate'
  if (p.direction === 'bottom-to-top' || (p.direction === 'random' && reversed.value.includes(i)))
    return 'reverse'
  return 'normal'
}
</script>
<template>
  <div
    ref="root"
    aria-hidden="true"
    class="cu-guides"
    :class="className"
    :data-dark="darkMode"
    :style="{ position: contained ? 'absolute' : 'fixed', zIndex: contained ? 0 : -1 }"
  >
    <span
      ref="measure"
      style="position: absolute; visibility: hidden"
      :style="{ width: minColumnWidth }"
    />
    <div v-for="i in count" :key="i" class="cu-guide" :data-solid="solidLines.includes(i)">
      <i
        v-if="animated && (!randomize || active.includes(i))"
        :style="{
          height: glowSize,
          opacity: glowOpacity,
          '--guide-light': glowColor,
          animationDuration: animationDuration + 's',
          animationDelay: (i - 1) * animationDelay + 's',
          animationDirection: direction(i),
          animationTimingFunction: timings[easing],
        }"
      />
    </div>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
