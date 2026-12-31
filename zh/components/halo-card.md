# Halo Card · Cult UI Vue

在带磨砂边框的卡片中刷新示例环境报告，体验保存操作。

只需要组件时安装 halo-card.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（halo-card-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/halo-card/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-card.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-card-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-card.json
```

`src/cult-ui/items/halo-card.ts`

Vite · `src/App.vue`

```ts
import { HaloCard } from './cult-ui/items/halo-card'
```

```vue
<script setup lang="ts">
import {
  HaloCard,
  HaloCardHeader,
  HaloCardTitle,
  HaloCardContent,
} from './cult-ui/items/halo-card'
</script>

<template>
  <HaloCard>
    <HaloCardHeader><HaloCardTitle>Production</HaloCardTitle></HaloCardHeader>
    <HaloCardContent>All systems online</HaloCardContent>
  </HaloCard>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloCard } from '~~/src/cult-ui/items/halo-card'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-card`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloCard } from 'cult-ui-vue/halo-card'
import 'cult-ui-vue/styles/halo-card.css'
```

```vue
<script setup lang="ts">
import {
  HaloCard,
  HaloCardHeader,
  HaloCardTitle,
  HaloCardContent,
} from 'cult-ui-vue/halo-card'
import 'cult-ui-vue/styles/halo-card.css'
</script>

<template>
  <HaloCard>
    <HaloCardHeader><HaloCardTitle>Production</HaloCardTitle></HaloCardHeader>
    <HaloCardContent>All systems online</HaloCardContent>
  </HaloCard>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-card-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./halo-card-demo.json
```

`src/cult-ui/examples/halo-card.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloCardDemo from './cult-ui/examples/halo-card.vue'
</script>

<template>
  <HaloCardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloCardDemo from '~~/src/cult-ui/examples/halo-card.vue'
</script>

<template>
  <HaloCardDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloCard`
- `translucent?: boolean`
- `interactive?: boolean`
- `padding?: string`
- `#default`

### `HaloCardHeader`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloCardTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloCardDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloCardAction`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloCardContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloCardFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloCardButton`
- `size?: string`
- `variant?: string`
- `#default`

### `HaloCardPolished`
- `translucent?: boolean`
- `interactive?: boolean`
- `padding?: string`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { HaloCard, HaloCardHeader, HaloCardTitle, HaloCardAction, HaloCardDescription, HaloCardContent, HaloCardFooter, HaloCardButton } from './cult-ui/items/halo-card'
import { ref } from 'vue'
import { Cloud } from '@lucide/vue'
const saved = ref(false),
  heights = ref(
    Array.from({ length: 34 }, (_, i) =>
      Math.round(57 + 20 * Math.sin(i * 0.6) + 19 * Math.sin(i * 2)),
    ),
  )
function refresh() {
  heights.value = heights.value.slice(6).concat(heights.value.slice(0, 6))
}
</script>
<template>
  <HaloCard style="width: min(100%, 344px)">
    <HaloCardHeader
      ><HaloCardTitle>Production</HaloCardTitle><HaloCardAction><Cloud :size="19" /></HaloCardAction
      ><HaloCardDescription>Paris · eu-west-3</HaloCardDescription></HaloCardHeader
    >
    <HaloCardContent
      ><div style="display: flex; gap: 3px; align-items: end; height: 55px">
        <span
          v-for="(h, i) in heights"
          :key="i"
          :style="{
            flex: 1,
            borderRadius: '5px',
            background: i < 27 ? '#41be9a' : '#9ca5ed',
            height: h + '%',
          }"
        /></div
    ></HaloCardContent>
    <HaloCardFooter
      ><HaloCardButton variant="secondary" @click="refresh">Refresh</HaloCardButton
      ><HaloCardButton @click="saved = !saved">{{
        saved ? 'Saved' : 'Save report'
      }}</HaloCardButton></HaloCardFooter
    >
  </HaloCard>
</template>
```

## 组件源码 · `halo-card.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { withNativeAttrs } from '../shared/native-attrs'
import { type Slot, type SlotsType, defineComponent, h, mergeProps } from 'vue'
import { part } from '../shared/primitive'
export const HaloCard = withNativeAttrs(
  'div',
  defineComponent({
    name: 'HaloCard',
    slots: Object as SlotsType<{ default?: Slot }>,
    props: {
      translucent: { type: Boolean, default: true },
      interactive: { type: Boolean, default: true },
      padding: { type: String, default: 'md' },
    },
    setup(p, { slots }) {
      const track = (e: PointerEvent) => {
        if (!p.interactive) return
        const el = e.currentTarget as HTMLElement,
          r = el.getBoundingClientRect()
        el.style.setProperty(
          '--cu-halo-position',
          e.clientX - r.left + 'px ' + (e.clientY - r.top) + 'px',
        )
      }
      return () =>
        h(
          'div',
          {
            class: 'cu-halo-card cu-surface',
            'data-interactive': p.interactive,
            'data-translucent': p.translucent,
            'data-padding': p.padding,
            onPointermove: track,
          },
          slots.default?.(),
        )
    },
  }),
)
export const HaloCardPolished = HaloCard
export const HaloCardHeader = part('HaloCardHeader', 'header', 'cu-card-header')
export const HaloCardTitle = part('HaloCardTitle', 'h3', 'cu-card-title')
export const HaloCardDescription = part('HaloCardDescription', 'p', 'cu-card-description')
export const HaloCardContent = part('HaloCardContent', 'div', 'cu-card-content')
export const HaloCardFooter = part('HaloCardFooter', 'footer', 'cu-card-footer')
export const HaloCardAction = part('HaloCardAction', 'div', 'cu-card-action')
export const HaloCardButton = withNativeAttrs(
  'button',
  defineComponent({
    name: 'HaloCardButton',
    slots: Object as SlotsType<{ default?: Slot }>,
    inheritAttrs: false,
    props: { variant: String, size: String },
    setup(p, { attrs, slots }) {
      return () =>
        h(
          'button',
          mergeProps(
            {
              type: 'button',
              class: [
                'cu-action',
                { 'cu-subtle': p.variant === 'secondary', 'cu-icon-btn': p.size === 'icon' },
              ],
            },
            attrs,
          ),
          slots.default?.(),
        )
    },
  }),
)
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
