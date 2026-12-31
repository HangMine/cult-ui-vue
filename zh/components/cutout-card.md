# Cutout Card · Cult UI Vue

在带镂空边角的照片上找到收藏按钮，点按切换保存状态。

只需要组件时安装 cutout-card.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（cutout-card-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/cutout-card/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/cutout-card.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/cutout-card-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/cutout-card.json
```

`src/cult-ui/items/cutout-card.ts`

Vite · `src/App.vue`

```ts
import { CutoutCard } from './cult-ui/items/cutout-card'
```

```vue
<script setup lang="ts">
import {
  CutoutCard,
  CutoutCardMedia,
  CutoutCardImage,
  CutoutCardContent,
} from './cult-ui/items/cutout-card'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
</script>

<template>
  <CutoutCard>
    <CutoutCardMedia><CutoutCardImage :src="image" alt="Mint circle" /></CutoutCardMedia>
    <CutoutCardContent>Morning light</CutoutCardContent>
  </CutoutCard>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { CutoutCard } from '~~/src/cult-ui/items/cutout-card'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/cutout-card`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { CutoutCard } from 'cult-ui-vue/cutout-card'
import 'cult-ui-vue/styles/cutout-card.css'
```

```vue
<script setup lang="ts">
import {
  CutoutCard,
  CutoutCardMedia,
  CutoutCardImage,
  CutoutCardContent,
} from 'cult-ui-vue/cutout-card'
import 'cult-ui-vue/styles/cutout-card.css'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
</script>

<template>
  <CutoutCard>
    <CutoutCardMedia><CutoutCardImage :src="image" alt="Mint circle" /></CutoutCardMedia>
    <CutoutCardContent>Morning light</CutoutCardContent>
  </CutoutCard>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/cutout-card-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./cutout-card-demo.json
```

`src/cult-ui/examples/cutout-card.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import CutoutCardDemo from './cult-ui/examples/cutout-card.vue'
</script>

<template>
  <CutoutCardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import CutoutCardDemo from '~~/src/cult-ui/examples/cutout-card.vue'
</script>

<template>
  <CutoutCardDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `CutoutCard`
- `hovered?: boolean`
- `defaultHovered?: boolean`
- `trackPointerHover?: boolean`
- `@update:hovered (...args: any[]) => void`
- `@hoveredChange (...args: any[]) => void`
- `#default { hovered, setHovered }`

### `CutoutCardMedia`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `CutoutCardImage`
- `fill?: boolean`
- `alt?: string`

### `CutoutCardOverlay`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `CutoutCardContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `CutoutCardFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `CutoutCorner`
- `size?: number`

### `CutoutCardInsetLabel`
- `#default`

### `CutoutCardPin`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `CutoutCardAction`
- `revealOnHover?: boolean`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { CutoutCard, CutoutCardMedia, CutoutCardImage, CutoutCardOverlay, CutoutCardContent, CutoutCardInsetLabel, CutoutCardPin, CutoutCardFooter, CutoutCardAction } from './cult-ui/items/cutout-card'
import { ref } from 'vue'
import { MapPin } from '@lucide/vue'
const saved = ref(false)
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#ffd785"/><stop offset="1" stop-color="#fadcb8"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#fffece"/><path fill="#d6944e" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#b05232" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#633343" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <CutoutCard style="width: min(335px, 100%)">
    <CutoutCardMedia
      ><CutoutCardImage :src="art" alt="Dunes in amber light" /><CutoutCardOverlay
    /></CutoutCardMedia>
    <CutoutCardInsetLabel>Landscapes</CutoutCardInsetLabel
    ><CutoutCardPin><MapPin :size="16" /></CutoutCardPin>
    <CutoutCardContent
      ><strong style="font-size: 26px; letter-spacing: -0.03em">Copper valley</strong>
      <CutoutCardFooter
        ><span>Print 04 / 12</span
        ><CutoutCardAction
          ><button class="cu-action" @click="saved = !saved">
            {{ saved ? 'Saved' : 'Save print' }}
          </button></CutoutCardAction
        ></CutoutCardFooter
      >
    </CutoutCardContent>
  </CutoutCard>
</template>
```

## 组件源码 · `cutout-card.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { withNativeAttrs } from '../shared/native-attrs'
import {
  type Slot,
  type SlotsType,
  defineComponent,
  h,
  inject,
  provide,
  type InjectionKey,
  type WritableComputedRef,
} from 'vue'
import { part } from '../shared/primitive'
import { useControllable } from '../shared/model'
import { useReducedMotion } from '../shared/motion'
export const cutoutCardSurfaceShadowClassName = 'cu-cutout-shadow'
export const cutoutCardSurfaceClassName = 'cu-cutout cu-cutout-shadow'
export interface CutoutContext {
  hovered: WritableComputedRef<boolean>
  setHovered: (value: boolean) => void
}
const key: InjectionKey<CutoutContext> = Symbol('CutoutCard')
export function useOptionalCutoutCard() {
  return inject(key, null)
}
export function useCutoutCard() {
  const ctx = useOptionalCutoutCard()
  if (!ctx) throw new Error('useCutoutCard requires a CutoutCard')
  return ctx
}
export function useCutoutContentStaggerVariants() {
  const reduced = useReducedMotion()
  return (i: number) => ({ transitionDelay: reduced.value ? '0ms' : Math.max(i, 0) * 42 + 'ms' })
}
export const CutoutCard = defineComponent({
  name: 'CutoutCard',
  slots: Object as SlotsType<{
    default?: Slot<{ hovered: boolean; setHovered: CutoutContext['setHovered'] }>
  }>,
  props: {
    hovered: { type: Boolean, default: undefined },
    defaultHovered: Boolean,
    trackPointerHover: { type: Boolean, default: true },
  },
  emits: ['update:hovered', 'hoveredChange'],
  setup(p, { slots, emit }) {
    const hovered = useControllable(
      () => p.hovered,
      p.defaultHovered,
      (v) => {
        emit('update:hovered', v)
        emit('hoveredChange', v)
      },
    )
    const setHovered = (v: boolean) => {
      if (hovered.value !== v) hovered.value = v
    }
    provide(key, { hovered, setHovered })
    return () =>
      h(
        'article',
        {
          class: cutoutCardSurfaceClassName,
          tabindex: 0,
          'data-hovered': hovered.value,
          onPointerenter: () => p.trackPointerHover && setHovered(true),
          onPointerleave: (e: PointerEvent) =>
            p.trackPointerHover &&
            !(e.currentTarget as Element).matches(':focus-within') &&
            setHovered(false),
          onFocusin: () => setHovered(true),
          onFocusout: (e: FocusEvent) => {
            if (!(e.currentTarget as Element).contains(e.relatedTarget as Node)) setHovered(false)
          },
        },
        slots.default?.({ hovered: hovered.value, setHovered }),
      )
  },
})
export const CutoutCardMedia = part('CutoutCardMedia', 'div', 'cu-cutout-media')
export const CutoutCardOverlay = part('CutoutCardOverlay', 'div', 'cu-cutout-overlay')
export const CutoutCardContent = part('CutoutCardContent', 'div', 'cu-cutout-content')
export const CutoutCardFooter = part('CutoutCardFooter', 'div', 'cu-cutout-footer')
export const CutoutCardPin = part('CutoutCardPin', 'div', 'cu-cutout-pin')
export const CutoutCardImage = withNativeAttrs(
  'img',
  defineComponent({
    name: 'CutoutCardImage',
    props: { alt: { type: String, default: '' }, fill: { type: Boolean, default: true } },
    setup(p) {
      return () =>
        h('img', {
          alt: p.alt,
          loading: 'lazy',
          sizes: '(max-width:768px) 100vw,28rem',
          class: 'cu-cutout-img',
          'data-fill': p.fill,
        })
    },
  }),
)
export const CutoutCorner = defineComponent({
  name: 'CutoutCorner',
  props: { size: { type: Number, default: 32 } },
  setup(p) {
    return () =>
      h('svg', { viewBox: '0 0 200 200', width: p.size, height: p.size, 'aria-hidden': true }, [
        h('path', { d: 'M0 200C155.996 199.961 200.029 156.308 200 0V200H0Z', fill: 'currentColor' }),
      ])
  },
})
export const CutoutCardInsetLabel = defineComponent({
  name: 'CutoutCardInsetLabel',
  slots: Object as SlotsType<{ default?: Slot }>,
  setup(_, { slots }) {
    return () =>
      h('div', { class: 'cu-cutout-label' }, [h(CutoutCorner), slots.default?.(), h(CutoutCorner)])
  },
})
export const CutoutCardAction = defineComponent({
  name: 'CutoutCardAction',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { revealOnHover: { type: Boolean, default: true } },
  setup(p, { slots }) {
    const { hovered } = useCutoutCard()
    return () =>
      h(
        'div',
        { class: 'cu-cutout-action', 'data-visible': !p.revealOnHover || hovered.value },
        slots.default?.(),
      )
  },
})
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
