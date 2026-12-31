# Dither Image · Cult UI Vue

选择一张本地照片，调整 Bayer 矩阵大小，对比不同密度的抖动图案。

只需要组件时安装 dither-image.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（dither-image-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/dither-image/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/dither-image.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/dither-image-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/dither-image.json
```

`src/cult-ui/items/dither-image.ts`

Vite · `src/App.vue`

```ts
import { DitherImage } from './cult-ui/items/dither-image'
```

```vue
<script setup lang="ts">
import { DitherImage, DitherImageFrame, DitherImageContent } from './cult-ui/items/dither-image'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
</script>

<template>
  <DitherImage style="width: min(100%, 480px)">
    <DitherImageFrame aspect-ratio="video">
      <DitherImageContent fill :src="image" alt="Mint circle" />
    </DitherImageFrame>
  </DitherImage>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { DitherImage } from '~~/src/cult-ui/items/dither-image'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/dither-image`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { DitherImage } from 'cult-ui-vue/dither-image'
import 'cult-ui-vue/styles/dither-image.css'
```

```vue
<script setup lang="ts">
import { DitherImage, DitherImageFrame, DitherImageContent } from 'cult-ui-vue/dither-image'
import 'cult-ui-vue/styles/dither-image.css'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
</script>

<template>
  <DitherImage style="width: min(100%, 480px)">
    <DitherImageFrame aspect-ratio="video">
      <DitherImageContent fill :src="image" alt="Mint circle" />
    </DitherImageFrame>
  </DitherImage>
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/dither-image-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./dither-image-demo.json
```

`src/cult-ui/examples/dither-image.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import DitherImageDemo from './cult-ui/examples/dither-image.vue'
</script>

<template>
  <DitherImageDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import DitherImageDemo from '~~/src/cult-ui/examples/dither-image.vue'
</script>

<template>
  <DitherImageDemo />
</template>
```

示例引用本地素材。使用含示例的 JSON 一起导入。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `DitherImage`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `DitherImageFrame`
- `size?: DitherSize`
- `rounded?: string | boolean`
- `invertOnDark?: boolean`
- `opacity?: number`
- `className?: string`
- `brightness?: number`
- `blur?: string | number`
- `aspectRatio?: string | number`
- `grayscale?: number`
- `contrast?: number`
- `#default`

### `DitherImageReveal`
- `size?: string | number`
- `className?: string`
- `#default`

### `DitherImageContent`
- `src: string`（必填）
- `fill?: boolean`
- `alt?: string`
- `className?: string`

### `DitherImageOverlay`
- `src: string`（必填）
- `fill?: boolean`
- `direction?: DitherRevealDirection`
- `from?: number`
- `to?: number`
- `alt?: string`
- `className?: string`
- `maskClassName?: string`

### `DitherImageCaption`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { DitherImage, DitherImageFrame, DitherImageReveal, DitherImageContent, DitherImageOverlay, DitherImageCaption } from './cult-ui/items/dither-image'
import { ref, useTemplateRef, onBeforeUnmount } from 'vue'
import { twilightPoster } from './cult-ui/demo/demo-media'
const image = ref(twilightPoster),
  cut = ref(43),
  input = useTemplateRef('input')
const options = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const
const size = ref<(typeof options)[number]>('xl')
let local = ''
function release() {
  if (local) URL.revokeObjectURL(local)
}
function upload(e: Event) {
  const el = e.target as HTMLInputElement,
    file = el.files?.[0]
  if (!file || !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) return
  release()
  local = URL.createObjectURL(file)
  image.value = local
  el.value = ''
}
onBeforeUnmount(release)
</script>
<template>
  <div style="width: min(100%, 460px); display: grid; gap: 14px">
    <DitherImage>
      <DitherImageReveal style="border-radius: 14px">
        <DitherImageFrame :size="size" aspect-ratio="video" :brightness="0.75">
          <DitherImageContent fill :src="image" alt="Dithered preview" />
        </DitherImageFrame>
        <DitherImageOverlay
          fill
          :src="image"
          :to="Math.min(100, cut + 8)"
          :from="Math.max(0, cut - 8)"
          alt=""
        />
      </DitherImageReveal>
      <DitherImageCaption>Original and dithered · {{ size }}</DitherImageCaption>
    </DitherImage>
    <input
      type="range"
      min="0"
      max="100"
      v-model.number="cut"
      aria-label="Reveal original"
      style="width: 100%; accent-color: currentColor"
    />
    <div class="cu-inline" style="justify-content: space-between">
      <select v-model="size" class="cu-action cu-subtle" aria-label="Dither size">
        <option v-for="n in options" :key="n">{{ n }}</option>
      </select>
      <button type="button" class="cu-action" @click="input?.click()">Choose local image</button>
      <input ref="input" type="file" accept="image/png,image/jpeg,image/webp" hidden @change="upload" />
    </div>
  </div>
</template>
```

## 组件源码 · `dither-image.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { type Slot, type SlotsType, defineComponent, h, type PropType } from 'vue'
import { part } from '../shared/primitive'
export type DitherSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
export type DitherRevealDirection =
  'l' | 'r' | 't' | 'b' | 'tl-br' | 'tr-bl' | 'bl-tr' | 'br-tl' | 'radial'
export type DitherAspectRatio = number | string
const ratios: Record<string, string> = {
  square: '1 / 1',
  video: '16 / 9',
  portrait: '3 / 4',
  wide: '21 / 9',
}
export const DitherImage = part('DitherImage', 'figure', 'cu-dither', { 'data-slot': 'dither-image' })
export const DitherImageCaption = part('DitherImageCaption', 'figcaption', 'cu-dither-caption', {
  'data-slot': 'dither-image-caption',
})
export const DitherImageFrame = defineComponent({
  name: 'DitherImageFrame',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: {
    size: { type: String as PropType<DitherSize>, default: 'lg' },
    aspectRatio: [Number, String],
    grayscale: Number,
    contrast: Number,
    brightness: Number,
    blur: [Number, String],
    opacity: Number,
    rounded: { type: [Boolean, String], default: true },
    invertOnDark: Boolean,
    className: String,
  },
  setup(p, { slots }) {
    return () =>
      h(
        'div',
        {
          class: ['cu-dither-frame', p.rounded === true ? 'cu-dither-rounded' : p.rounded, p.className],
          'data-size': p.size,
          'data-slot': 'dither-image-frame',
          'data-invert': p.invertOnDark,
          style: {
            aspectRatio:
              p.aspectRatio != null ? (ratios[p.aspectRatio] ?? String(p.aspectRatio)) : undefined,
            '--dither-cell': 'var(--dither-cell-' + p.size + ')',
            '--dither-gray': p.grayscale,
            '--dither-contrast': p.contrast,
            '--dither-bright': p.brightness,
            '--dither-blur': typeof p.blur === 'number' ? p.blur + 'px' : p.blur,
            '--dither-opacity': p.opacity,
          },
        },
        slots.default?.(),
      )
  },
})
export const DitherImageReveal = defineComponent({
  name: 'DitherImageReveal',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { size: [Number, String], className: String },
  setup(p, { slots }) {
    return () => {
      const numeric = p.size != null && /^\d+$/.test(String(p.size))
      return h(
        'div',
        {
          class: ['cu-dither-reveal', !numeric && p.size, p.className],
          style: numeric ? { width: Number(p.size) * 0.25 + 'rem', aspectRatio: '1' } : undefined,
          'data-slot': 'dither-image-reveal',
        },
        slots.default?.(),
      )
    }
  },
})
const axis = {
  r: 'right',
  l: 'left',
  t: 'bottom',
  b: 'top',
  'tl-br': 'bottom right',
  'tr-bl': 'bottom left',
  'bl-tr': 'top right',
  'br-tl': 'top left',
}
function mask(direction: DitherRevealDirection, from: number, to: number) {
  const colors = 'black ' + Math.min(from, to) + '%,transparent ' + Math.max(from, to) + '%)'
  return direction === 'radial'
    ? 'radial-gradient(circle at center,' + colors
    : 'linear-gradient(to ' + axis[direction] + ',' + colors
}
const imgProps = {
  alt: { type: String, default: '' },
  src: { type: String, required: true as const },
  fill: Boolean,
  className: String,
}
export const DitherImageOverlay = defineComponent({
  name: 'DitherImageOverlay',
  props: {
    ...imgProps,
    from: { type: Number, default: 0 },
    to: { type: Number, default: 65 },
    direction: { type: String as PropType<DitherRevealDirection>, default: 'r' },
    maskClassName: String,
  },
  setup(p) {
    return () => {
      const gradient = p.maskClassName === undefined ? mask(p.direction, p.from, p.to) : undefined
      return h('img', {
        src: p.src,
        alt: p.alt,
        class: ['cu-dither-overlay', p.className, p.maskClassName],
        'data-fill': p.fill,
        'data-slot': 'dither-image-overlay',
        style: { maskImage: gradient, WebkitMaskImage: gradient },
      })
    }
  },
})
export const DitherImageContent = defineComponent({
  name: 'DitherImageContent',
  props: imgProps,
  setup(p) {
    return () =>
      h('img', {
        src: p.src,
        alt: p.alt,
        class: ['cu-dither-content', p.className],
        'data-fill': p.fill,
        'data-slot': 'dither-image-content',
      })
  },
})
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
