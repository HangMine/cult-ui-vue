# Type Animate · Cult UI Vue

在输入提示条中轮播项目创意，观察短语自动打出和替换的效果。

只需要组件时安装 type-animate.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（type-animate-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/type-animate/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/type-animate.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/type-animate-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/type-animate.json
```

`src/cult-ui/items/type-animate.ts`

Vite · `src/App.vue`

```ts
import { AnimatedContainer } from './cult-ui/items/type-animate'
```

```vue
<script setup lang="ts">
import { AnimatedContainer } from './cult-ui/items/type-animate'
</script>
<template>
  <AnimatedContainer
    :delay="0.25"
    :texts="['launch page for my app', 'new Vue dashboard', 'custom color palette']"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { AnimatedContainer } from '~~/src/cult-ui/items/type-animate'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/type-animate`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { AnimatedContainer } from 'cult-ui-vue/type-animate'
import 'cult-ui-vue/styles/type-animate.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/type-animate.css'
import { AnimatedContainer } from 'cult-ui-vue/type-animate'
</script>
<template>
  <AnimatedContainer
    :delay="0.25"
    :texts="['launch page for my app', 'new Vue dashboard', 'custom color palette']"
  />
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/type-animate-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./type-animate-demo.json
```

`src/cult-ui/examples/type-animate.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import AnimatedContainerDemo from './cult-ui/examples/type-animate.vue'
</script>

<template>
  <AnimatedContainerDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import AnimatedContainerDemo from '~~/src/cult-ui/examples/type-animate.vue'
</script>

<template>
  <AnimatedContainerDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `AnimatedContainer`
- `texts?: string[]`
- `baseText?: string`
- `delay?: number`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { AnimatedContainer } from './cult-ui/items/type-animate'
</script>
<template>
  <AnimatedContainer
    :delay="0.25"
    :texts="['launch page for my app', 'new Vue dashboard', 'custom color palette']"
  />
</template>
```

## 组件源码 · `type-animate.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import Typewriter from './typewriter.vue'
import { prompts } from '../shared/type-prompts'
withDefaults(defineProps<{ texts?: string[]; baseText?: string; delay?: number }>(), {
  texts: () => prompts,
  baseText: 'Create a ',
  delay: 1,
})
</script>
<template>
  <div class="cu-animated-container">
    <slot><Typewriter :texts="texts" :base-text="baseText" :delay="delay" /></slot>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
