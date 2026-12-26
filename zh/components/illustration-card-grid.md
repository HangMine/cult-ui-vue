# Illustration Card Grid · Cult UI Vue

用图文卡片介绍模型接入、路由和故障切换，查看插图如何与功能说明搭配。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/illustration-card-grid/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/illustration-card-grid.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/illustration-card-grid-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/illustration-card-grid.json
```

`src/cult-ui/items/illustration-card-grid.ts`

Vite · `src/App.vue`

```ts
import { IllustrationCardGrid } from './cult-ui/items/illustration-card-grid'
```

Nuxt 4 · `app/app.vue`

```ts
import { IllustrationCardGrid } from '~~/src/cult-ui/items/illustration-card-grid'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/illustration-card-grid`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { IllustrationCardGrid } from 'cult-ui-vue/illustration-card-grid'
import 'cult-ui-vue/styles/illustration-card-grid.css'
```

### 含示例的源码

`Vue ^3.5.22` · `clsx@2.1.1`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/illustration-card-grid-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./illustration-card-grid-demo.json
```

`src/cult-ui/examples/illustration-card-grid.vue`

源码需要 Vue JSX 支持。

## API

### `IllustrationCardGrid`
- `items?: IllustrationCardGridItem[]`
- `className?: string`
- `contentClassName?: string`
- `cardClassName?: string`
- `descriptionClassName?: string`
- `titleClassName?: string`
- `illustrationClassName?: string`
- `#title { item, index }`
- `#description { item, index }`
- `#illustration { item, index }`

## 示例代码

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import { IllustrationCardGrid } from 'cult-ui-vue'
</script>
<template>
  <IllustrationCardGrid />
</template>
```

## 组件源码 · `illustration-card-grid.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import {
  type Slot,
  type SlotsType,
  defineComponent,
  h,
  isVNode,
  cloneVNode,
  type VNodeChild,
  type Component,
  type PropType,
} from 'vue'
import { GatewayEndpoint } from './gateway-endpoint-illustration'
import { GatewayOverhead } from './gateway-svg-illustration'
import { GatewayRouting } from './gateway-route-illustration'
export interface IllustrationCardGridItem {
  id?: string
  title: VNodeChild
  description: VNodeChild
  illustration: Component | VNodeChild
  className?: string
  contentClassName?: string
  titleClassName?: string
  descriptionClassName?: string
  illustrationClassName?: string
}
export const DEFAULT_ILLUSTRATION_CARD_GRID_ITEMS: IllustrationCardGridItem[] = [
  {
    id: 'gateway-endpoint',
    title: 'One API key, hundreds of models',
    description:
      'Unified billing and observability across your entire AI stack, with text, image, and video models.',
    illustration: GatewayEndpoint,
  },
  {
    id: 'gateway-overhead',
    title: 'Built-in failovers, better uptime',
    description:
      'Automatic fallbacks during provider outages so your app stays up even when a model goes down.',
    illustration: GatewayOverhead,
  },
  {
    id: 'gateway-routing',
    title: 'No markup, just list price',
    description: 'Pay exactly what providers charge with no platform fees.',
    illustration: GatewayRouting,
  },
]
function illustration(value: IllustrationCardGridItem['illustration']): VNodeChild {
  if (isVNode(value)) return cloneVNode(value)
  if (typeof value === 'function' || (value && typeof value === 'object' && !Array.isArray(value)))
    return h(value as Component)
  return value
}
export const IllustrationCardGrid = defineComponent({
  name: 'IllustrationCardGrid',
  slots: Object as SlotsType<{
    title?: Slot<{ item: IllustrationCardGridItem; index: number }>
    description?: Slot<{ item: IllustrationCardGridItem; index: number }>
    illustration?: Slot<{ item: IllustrationCardGridItem; index: number }>
  }>,
  props: {
    items: {
      type: Array as PropType<IllustrationCardGridItem[]>,
      default: () => DEFAULT_ILLUSTRATION_CARD_GRID_ITEMS,
    },
    className: String,
    cardClassName: String,
    contentClassName: String,
    titleClassName: String,
    descriptionClassName: String,
    illustrationClassName: String,
  },
  setup(p, { slots }) {
    return () =>
      h(
        'section',
        { class: ['cu-illustration-grid', p.className] },
        p.items.map((item, index) =>
          h('article', { key: item.id ?? index, class: [p.cardClassName, item.className] }, [
            h('div', { class: ['cu-illustration-body', p.contentClassName, item.contentClassName] }, [
              h(
                'h3',
                { class: [p.titleClassName, item.titleClassName] },
                slots.title?.({ item, index }) ?? [item.title],
              ),
              h(
                'p',
                { class: [p.descriptionClassName, item.descriptionClassName] },
                slots.description?.({ item, index }) ?? [item.description],
              ),
            ]),
            h(
              'div',
              { class: ['cu-illustration-foot', p.illustrationClassName, item.illustrationClassName] },
              slots.illustration?.({ item, index }) ?? [illustration(item.illustration)],
            ),
          ]),
        ),
      )
  },
})
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
