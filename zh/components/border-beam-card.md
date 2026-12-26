# Border Beam Card · Cult UI Vue

暂停或恢复模拟云同步，查看边框流光如何随连接状态变化。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/border-beam-card/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/border-beam-card.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/border-beam-card-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/border-beam-card.json
```

`src/cult-ui/items/border-beam-card.ts`

Vite · `src/App.vue`

```ts
import { BorderBeamCard } from './cult-ui/items/border-beam-card'
```

Nuxt 4 · `app/app.vue`

```ts
import { BorderBeamCard } from '~~/src/cult-ui/items/border-beam-card'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/border-beam-card`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { BorderBeamCard } from 'cult-ui-vue/border-beam-card'
import 'cult-ui-vue/styles/border-beam-card.css'
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/border-beam-card-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./border-beam-card-demo.json
```

`src/cult-ui/examples/border-beam-card.vue`

## API

### `BorderBeamCard`
- `active?: boolean`
- `colorVariant?: "colorful" | "mono" | "ocean" | "sunset"`
- `theme?: BorderBeamTheme`
- `size?: string`
- `beamSize?: "md" | "line" | "sm" | "lg"`
- `staticColors?: boolean | string[]`
- `duration?: number`
- `borderRadius?: string | number`
- `brightness?: number`
- `saturation?: number`
- `hueRange?: number | number[]`
- `strength?: number`
- `borderBeamStyle?: CSSProperties`
- `borderBeamClassName?: string`
- `contentClassName?: string`
- `cardClassName?: string`
- `@activate (...args: any[]) => void`
- `@deactivate (...args: any[]) => void`
- `#default`

### `BorderBeamCardHeader`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `BorderBeamCardTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `BorderBeamCardDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `BorderBeamCardAction`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `BorderBeamCardContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `BorderBeamCardFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## 示例代码

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import {
  BorderBeamCard,
  BorderBeamCardHeader,
  BorderBeamCardTitle,
  BorderBeamCardDescription,
  BorderBeamCardAction,
  BorderBeamCardFooter,
} from 'cult-ui-vue'
import { Cloud } from '@lucide/vue'
import { ref } from 'vue'
const active = ref(true)
</script>
<template>
  <BorderBeamCard style="width: min(100%, 310px)" :active="active" color-variant="ocean"
    ><BorderBeamCardHeader
      ><BorderBeamCardTitle>Background sync</BorderBeamCardTitle
      ><BorderBeamCardAction><Cloud :size="19" /></BorderBeamCardAction
      ><BorderBeamCardDescription>{{
        active ? 'Connected to the cloud' : 'Sync is paused'
      }}</BorderBeamCardDescription></BorderBeamCardHeader
    ><BorderBeamCardFooter
      ><button class="cu-action cu-subtle" @click="active = !active">
        {{ active ? 'Pause' : 'Resume' }}
      </button></BorderBeamCardFooter
    ></BorderBeamCard
  >
</template>
```

## 组件源码 · `border-beam-card.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { type Slot, type SlotsType, defineComponent, h } from 'vue'
import { beamProps, useBeam } from '../shared/beam'
import { part } from '../shared/primitive'
export const BorderBeamCard = defineComponent({
  name: 'BorderBeamCard',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { ...beamProps, size: String, cardClassName: String, contentClassName: String },
  emits: ['activate', 'deactivate'],
  setup(p, { emit, slots }) {
    const beam = useBeam(p, emit, 'md')
    return () =>
      h(
        'div',
        {
          ...beam.host(),
          'data-size': p.size,
          class: ['cu-beam cu-beam-card cu-surface', p.cardClassName, p.borderBeamClassName],
        },
        [h('div', { class: ['cu-beam-body', p.contentClassName] }, slots.default?.()), beam.overlay()],
      )
  },
})
export const BorderBeamCardHeader = part('BorderBeamCardHeader', 'header', 'cu-card-header')
export const BorderBeamCardTitle = part('BorderBeamCardTitle', 'h3', 'cu-card-title')
export const BorderBeamCardAction = part('BorderBeamCardAction', 'div', 'cu-card-action')
export const BorderBeamCardDescription = part('BorderBeamCardDescription', 'p', 'cu-card-description')
export const BorderBeamCardContent = part('BorderBeamCardContent', 'div', 'cu-card-content')
export const BorderBeamCardFooter = part('BorderBeamCardFooter', 'footer', 'cu-card-footer')
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
