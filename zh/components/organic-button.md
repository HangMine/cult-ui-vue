# Organic Button · Cult UI Vue

模拟把内容加入收藏库，观察曲线按钮的图标和填充样式变化。

只需要组件时安装 organic-button.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（organic-button-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/organic-button/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/organic-button.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/organic-button-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/organic-button.json
```

`src/cult-ui/items/organic-button.ts`

Vite · `src/App.vue`

```ts
import { OrganicButton } from './cult-ui/items/organic-button'
```

```vue
<script setup lang="ts">
import { OrganicButton } from './cult-ui/items/organic-button'
</script>

<template>
  <OrganicButton label="Add to library" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { OrganicButton } from '~~/src/cult-ui/items/organic-button'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/organic-button`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { OrganicButton } from 'cult-ui-vue/organic-button'
import 'cult-ui-vue/styles/organic-button.css'
```

```vue
<script setup lang="ts">
import { OrganicButton } from 'cult-ui-vue/organic-button'
import 'cult-ui-vue/styles/organic-button.css'
</script>

<template>
  <OrganicButton label="Add to library" />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/organic-button-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./organic-button-demo.json
```

`src/cult-ui/examples/organic-button.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import OrganicButtonDemo from './cult-ui/examples/organic-button.vue'
</script>

<template>
  <OrganicButtonDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import OrganicButtonDemo from '~~/src/cult-ui/examples/organic-button.vue'
</script>

<template>
  <OrganicButtonDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `OrganicButton`
- `asChild?: boolean`
- `label?: string`
- `href?: string`
- `icon?: Component`
- `variantColor?: "secondary" | "primary" | "dither" | "toggleOff"`
- `animationSpeed?: "slow" | "normal" | "fast"`
- `size?: "md" | "sm" | "lg"`
- `@click (event: MouseEvent) => void`
- `#default`
- `#icon`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { OrganicButton } from './cult-ui/items/organic-button'
import { Plus, Check } from '@lucide/vue'
import { ref } from 'vue'
const added = ref(false)
</script>
<template>
  <OrganicButton
    :label="added ? 'Added to library' : 'Add to library'"
    :variant-color="added ? 'dither' : 'primary'"
    :icon="added ? Check : Plus"
    @click="added = !added"
  />
</template>
```

## 组件源码 · `organic-button.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { Primitive as Base } from 'reka-ui'
import { withNativeAttrs } from '../shared/native-attrs'
const Primitive = withNativeAttrs('a', Base)
import type { Component } from 'vue'
withDefaults(
  defineProps<{
    asChild?: boolean
    label?: string
    href?: string
    icon?: Component
    variantColor?: 'primary' | 'secondary' | 'dither' | 'toggleOff'
    animationSpeed?: 'slow' | 'normal' | 'fast'
    size?: 'sm' | 'md' | 'lg'
  }>(),
  { variantColor: 'primary', animationSpeed: 'normal', size: 'md' },
)
const emit = defineEmits<{ click: [event: MouseEvent] }>()
</script>
<template>
  <Primitive
    @click="emit('click', $event)"
    :as="href ? 'a' : 'button'"
    :as-child="asChild"
    :type="href || asChild ? undefined : 'button'"
    :href="href"
    class="cu-organic-btn"
    :data-size="size"
    :data-speed="animationSpeed"
    :data-color="variantColor"
  >
    <slot v-if="asChild" />
    <template v-else>
      <span class="cu-organic-base"
        ><slot>{{ label }}</slot></span
      >
      <svg class="cu-organic-end" aria-hidden="true" viewBox="0 0 18 40">
        <path
          d="M10.899 0H0V40H2C4.40603 40 6.55968 38.5075 7.4045 36.2547L17.4533 9.45786C19.1694 4.88161 15.7864 0 10.899 0Z"
        />
      </svg>
      <span class="cu-organic-arrow">
        <svg class="cu-organic-start" aria-hidden="true" viewBox="0 0 18 40">
          <path
            d="M7.101 40H18V0H16C13.594 0 11.4403 1.49249 10.5955 3.74532L0.546698 30.5421C-1.1694 35.1184 2.21356 40 7.101 40Z"
          />
        </svg>
        <span
          ><slot name="icon"><component :is="icon || ArrowUpRight" size="1.12em" /></slot
        ></span>
      </span>
    </template>
  </Primitive>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
