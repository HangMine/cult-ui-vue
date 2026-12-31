# Dither Image · Cult UI Vue

Choose a local photo and change the Bayer matrix size to compare dither patterns.

Install dither-image.json to use the component in your own layout. Choose Include demo (dither-image-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/dither-image/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/dither-image.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/dither-image-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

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

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/dither-image`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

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

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/dither-image-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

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

The example uses local assets. Install the demo JSON to include them.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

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
- `src: string` (required)
- `fill?: boolean`
- `alt?: string`
- `className?: string`

### `DitherImageOverlay`
- `src: string` (required)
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

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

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

## Component source · `dither-image.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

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

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
