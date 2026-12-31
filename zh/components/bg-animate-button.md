# Bg Animate Button · Cult UI Vue

反复点击同一按钮，在多套动态渐变配色之间切换。

只需要组件时安装 bg-animate-button.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（bg-animate-button-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/bg-animate-button/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/bg-animate-button.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/bg-animate-button-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-animate-button.json
```

`src/cult-ui/items/bg-animate-button.ts`

Vite · `src/App.vue`

```ts
import { BgAnimateButton } from './cult-ui/items/bg-animate-button'
```

```vue
<script setup lang="ts">
import { BgAnimateButton } from './cult-ui/items/bg-animate-button'
</script>

<template>
  <BgAnimateButton gradient="ocean">Try it</BgAnimateButton>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { BgAnimateButton } from '~~/src/cult-ui/items/bg-animate-button'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/bg-animate-button`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { BgAnimateButton } from 'cult-ui-vue/bg-animate-button'
import 'cult-ui-vue/styles/bg-animate-button.css'
```

```vue
<script setup lang="ts">
import { BgAnimateButton } from 'cult-ui-vue/bg-animate-button'
import 'cult-ui-vue/styles/bg-animate-button.css'
</script>

<template>
  <BgAnimateButton gradient="ocean">Try it</BgAnimateButton>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-animate-button-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./bg-animate-button-demo.json
```

`src/cult-ui/examples/bg-animate-button.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import BgAnimateButtonDemo from './cult-ui/examples/bg-animate-button.vue'
</script>

<template>
  <BgAnimateButtonDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import BgAnimateButtonDemo from '~~/src/cult-ui/examples/bg-animate-button.vue'
</script>

<template>
  <BgAnimateButtonDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `BgAnimateButton`
- `variant?: "ghost" | "destructive" | "success" | "secondary" | "primary"`
- `size?: "default" | "sm" | "lg"`
- `shadow?: "flat" | "soft" | "base" | "deep" | "deeper"`
- `rounded?: "sm" | "base" | "full" | "xl" | "2xl" | "3xl" | "xs"`
- `asChild?: boolean`
- `showBackground?: boolean`
- `animation?: "spin" | "pulse" | "spin-slow" | "spin-fast"`
- `gradient?: "default" | "ocean" | "sunset" | "sunrise" | "candy" | "forest" | "nebula"`
- `@click (event: MouseEvent) => void`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { BgAnimateButton } from './cult-ui/items/bg-animate-button'
import { Sparkles } from '@lucide/vue'
import { ref } from 'vue'
const colors = ['candy', 'ocean', 'forest', 'sunrise', 'sunset', 'nebula'] as const
const current = ref(0)
</script>
<template>
  <BgAnimateButton :gradient="colors[current]" @click="current = (current + 1) % colors.length"
    ><Sparkles :size="16" />Try another</BgAnimateButton
  >
</template>
```

## 组件源码 · `bg-animate-button.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { Primitive as Base } from 'reka-ui'
import { withNativeAttrs } from '../shared/native-attrs'
const Primitive = withNativeAttrs('button', Base)
const radii = {
  full: '999px',
  xl: '12px',
  '2xl': '16px',
  '3xl': '24px',
  sm: '6px',
  xs: '3px',
  base: '8px',
}
withDefaults(
  defineProps<{
    variant?: 'primary' | 'success' | 'secondary' | 'destructive' | 'ghost'
    size?: 'sm' | 'lg' | 'default'
    shadow?: 'flat' | 'soft' | 'base' | 'deep' | 'deeper'
    rounded?: keyof typeof radii
    asChild?: boolean
    showBackground?: boolean
    animation?: 'spin' | 'pulse' | 'spin-slow' | 'spin-fast'
    gradient?: 'sunrise' | 'ocean' | 'candy' | 'default' | 'forest' | 'sunset' | 'nebula'
  }>(),
  { size: 'default', variant: 'primary', shadow: 'soft', rounded: 'full', animation: 'spin' },
)
const emit = defineEmits<{ click: [event: MouseEvent] }>()
</script>
<template>
  <Primitive
    @click="emit('click', $event)"
    as="button"
    :type="asChild ? undefined : 'button'"
    :as-child="asChild"
    class="cu-press cu-bg-btn"
    :data-variant="variant"
    :data-size="size"
    :data-shadow="shadow"
    :data-anim="animation"
    :data-gradient="gradient || (showBackground ? 'forest' : undefined)"
    :style="{ borderRadius: radii[rounded] }"
    ><slot>Button</slot></Primitive
  >
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
