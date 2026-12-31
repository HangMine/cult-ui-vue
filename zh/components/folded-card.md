# Folded Card · Cult UI Vue

利用纸张折角、网格和消息气泡组合出团队对话预览。

只需要组件时安装 folded-card.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（folded-card-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/folded-card/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/folded-card.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/folded-card-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/folded-card.json
```

`src/cult-ui/items/folded-card.ts`

Vite · `src/App.vue`

```ts
import { FoldedCard } from './cult-ui/items/folded-card'
```

```vue
<script setup lang="ts">
import {
  FoldedCard,
  FoldedCardFold,
  FoldedCardPreview,
  FoldedCardGrid,
  FoldedCardFooter,
  FoldedCardTitle,
} from './cult-ui/items/folded-card'
</script>

<template>
  <FoldedCard>
    <FoldedCardFold />
    <FoldedCardPreview><FoldedCardGrid :rows="5" :columns="7" /></FoldedCardPreview>
    <FoldedCardFooter><FoldedCardTitle>Activity</FoldedCardTitle></FoldedCardFooter>
  </FoldedCard>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { FoldedCard } from '~~/src/cult-ui/items/folded-card'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/folded-card`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { FoldedCard } from 'cult-ui-vue/folded-card'
import 'cult-ui-vue/styles/folded-card.css'
```

```vue
<script setup lang="ts">
import {
  FoldedCard,
  FoldedCardFold,
  FoldedCardPreview,
  FoldedCardGrid,
  FoldedCardFooter,
  FoldedCardTitle,
} from 'cult-ui-vue/folded-card'
import 'cult-ui-vue/styles/folded-card.css'
</script>

<template>
  <FoldedCard>
    <FoldedCardFold />
    <FoldedCardPreview><FoldedCardGrid :rows="5" :columns="7" /></FoldedCardPreview>
    <FoldedCardFooter><FoldedCardTitle>Activity</FoldedCardTitle></FoldedCardFooter>
  </FoldedCard>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/folded-card-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./folded-card-demo.json
```

`src/cult-ui/examples/folded-card.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import FoldedCardDemo from './cult-ui/examples/folded-card.vue'
</script>

<template>
  <FoldedCardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import FoldedCardDemo from '~~/src/cult-ui/examples/folded-card.vue'
</script>

<template>
  <FoldedCardDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `FoldedCard`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardFold`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardLink`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardBorder`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardPreview`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardGrid`
- `rows?: number`
- `columns?: number`

### `FoldedCardFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardHeading`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardBadge`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `ChatTail`
- `isLight?: boolean`
- `side?: "right" | "left"`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { FoldedCard, FoldedCardFold, FoldedCardBorder, FoldedCardPreview, FoldedCardGrid, FoldedCardFooter, FoldedCardHeading, FoldedCardTitle, FoldedCardBadge, FoldedCardDescription } from './cult-ui/items/folded-card'
import { CheckCheck } from '@lucide/vue'
</script>
<template>
  <FoldedCard style="width: min(100%, 340px)">
    <FoldedCardFold /><FoldedCardBorder />
    <FoldedCardPreview>
      <FoldedCardGrid :rows="5" :columns="7" />
      <div class="thread">
        <span>Ready to ship?</span><span>All checks passed <CheckCheck :size="15" /></span>
      </div>
    </FoldedCardPreview>
    <FoldedCardFooter
      ><FoldedCardHeading
        ><FoldedCardTitle>Team chat</FoldedCardTitle
        ><FoldedCardBadge>New</FoldedCardBadge></FoldedCardHeading
      >
      <FoldedCardDescription>Keep everyone in the loop.</FoldedCardDescription></FoldedCardFooter
    >
  </FoldedCard>
</template>
<style scoped>
.thread {
  display: grid;
  position: relative;
  justify-items: start;
  gap: 12px;
  width: 80%;
}
.thread span {
  background: var(--cu-surface);
  color: var(--cu-ink);
  padding: 10px 14px;
  border-radius: 18px 18px 18px 3px;
  font-size: 13px;
  box-shadow: var(--cu-shadow);
}
.thread span + span {
  justify-self: end;
  color: white;
  background: #346de9;
  display: flex;
  gap: 6px;
  align-items: center;
  border-radius: 18px 18px 3px 18px;
}
</style>
```

## 组件源码 · `folded-card.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { defineComponent, h, type PropType } from 'vue'
import { part } from '../shared/primitive'
export const FoldedCard = part('FoldedCard', 'article', 'cu-folded')
export const FoldedCardFold = part('FoldedCardFold', 'div', 'cu-fold')
export const FoldedCardLink = part('FoldedCardLink', 'a', 'cu-folded cu-fold-link')
export const FoldedCardBorder = part('FoldedCardBorder', 'div', 'cu-fold-border')
export const FoldedCardPreview = part('FoldedCardPreview', 'div', 'cu-fold-preview')
export const FoldedCardFooter = part('FoldedCardFooter', 'footer', 'cu-fold-footer')
export const FoldedCardHeading = part('FoldedCardHeading', 'div', 'cu-fold-heading')
export const FoldedCardTitle = part('FoldedCardTitle', 'h3', 'cu-card-title')
export const FoldedCardBadge = part('FoldedCardBadge', 'span', 'cu-fold-badge')
export const FoldedCardDescription = part('FoldedCardDescription', 'p', 'cu-card-description')
export const FoldedCardGrid = defineComponent({
  name: 'FoldedCardGrid',
  props: { rows: { type: Number, default: 4 }, columns: { type: Number, default: 4 } },
  setup(p) {
    return () =>
      h('div', { class: 'cu-fold-grid', 'aria-hidden': true }, [
        ...Array.from({ length: Math.max(0, p.rows - 1) }, (_, i) =>
          h('i', { style: { top: (100 * (i + 1)) / p.rows + '%' } }),
        ),
        ...Array.from({ length: Math.max(0, p.columns - 1) }, (_, i) =>
          h('b', { style: { left: (100 * (i + 1)) / p.columns + '%' } }),
        ),
      ])
  },
})
export const ChatTail = defineComponent({
  name: 'ChatTail',
  props: { isLight: { type: Boolean, default: true }, side: String as PropType<'left' | 'right'> },
  setup(p) {
    return () =>
      h(
        'svg',
        { class: 'cu-chat-tail', 'aria-hidden': true, width: 24, height: 24, viewBox: '0 0 24 24' },
        [
          h('path', {
            d: 'M20 0v21c-5 1-12 0-18-2 8-2 10-7 10-19',
            fill: p.isLight ? 'var(--cu-surface)' : 'var(--cu-muted)',
            stroke: 'var(--cu-line)',
            transform: p.side === 'right' ? 'translate(24 0) scale(-1 1)' : undefined,
          }),
        ],
      )
  },
})
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
