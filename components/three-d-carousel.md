# 3D Carousel · Cult UI Vue

Rotate a 3D photo carousel with the arrow keys to bring each image to the front.

Install three-d-carousel.json to use the component in your own layout. Choose Include demo (three-d-carousel-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/three-d-carousel/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/three-d-carousel.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/three-d-carousel-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/three-d-carousel.json
```

`src/cult-ui/items/three-d-carousel.ts`

Vite · `src/App.vue`

```ts
import { ThreeDPhotoCarousel } from './cult-ui/items/three-d-carousel'
```

```vue
<script setup lang="ts">
import { ThreeDPhotoCarousel } from './cult-ui/items/three-d-carousel'
</script>
<template>
  <ThreeDPhotoCarousel />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { ThreeDPhotoCarousel } from '~~/src/cult-ui/items/three-d-carousel'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/three-d-carousel`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { ThreeDPhotoCarousel } from 'cult-ui-vue/three-d-carousel'
import 'cult-ui-vue/styles/three-d-carousel.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/three-d-carousel.css'
import { ThreeDPhotoCarousel } from 'cult-ui-vue/three-d-carousel'
</script>
<template>
  <ThreeDPhotoCarousel />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@vueuse/core@^15.1.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/three-d-carousel-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./three-d-carousel-demo.json
```

`src/cult-ui/examples/three-d-carousel.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import ThreeDPhotoCarouselDemo from './cult-ui/examples/three-d-carousel.vue'
</script>

<template>
  <ThreeDPhotoCarouselDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import ThreeDPhotoCarouselDemo from '~~/src/cult-ui/examples/three-d-carousel.vue'
</script>

<template>
  <ThreeDPhotoCarouselDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `ThreeDPhotoCarousel`
- `cards?: string[]`
- `images?: string[]`
- `labels?: string[]`
- `className?: string`
- `@change (index: number) => void`
- `@select (url: string, index: number) => void`

### `ThreeDCarousel`
- `cards?: string[]`
- `images?: string[]`
- `labels?: string[]`
- `className?: string`
- `@change (index: number) => void`
- `@select (url: string, index: number) => void`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { ThreeDPhotoCarousel } from './cult-ui/items/three-d-carousel'
</script>
<template>
  <ThreeDPhotoCarousel />
</template>
```

## Component source · `three-d-carousel.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
import { onMounted, onBeforeUnmount, shallowRef, watch, type WatchSource } from 'vue'
export function useIsomorphicLayoutEffect(
  effect: () => void | (() => void),
  sources: WatchSource[] = [],
) {
  onMounted(() =>
    watch(
      sources,
      (_, __, cleanup) => {
        const dispose = effect()
        if (dispose) cleanup(dispose)
      },
      { immediate: true, flush: 'post' },
    ),
  )
}
export function useMediaQuery(
  query: string,
  options: { defaultValue?: boolean; initializeWithValue?: boolean } = {},
) {
  const read = () => (typeof window !== 'undefined' ? window.matchMedia?.(query) : undefined)
  const matches = shallowRef(
    (options.initializeWithValue === false ? undefined : read()?.matches) ??
      options.defaultValue ??
      false,
  )
  let media: MediaQueryList | undefined
  const change = () => {
    if (media) matches.value = media.matches
  }
  onMounted(() => {
    media = read()
    change()
    media?.addEventListener('change', change)
  })
  onBeforeUnmount(() => media?.removeEventListener('change', change))
  return matches
}
</script>
<script setup lang="ts">
import { ref, computed, useTemplateRef } from 'vue'
import { useElementSize } from '@vueuse/core'
import {
  DialogRoot,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogClose,
} from 'reka-ui'
import { ChevronLeft, ChevronRight, X } from '@lucide/vue'
import { landscapes } from '../shared/scenery'
const p = withDefaults(
  defineProps<{ cards?: string[]; images?: string[]; labels?: string[]; className?: string }>(),
  { cards: () => landscapes },
)
const emit = defineEmits<{ select: [url: string, index: number]; change: [index: number] }>()
const items = computed(() => p.images ?? p.cards)
const root = useTemplateRef('root')
const { width } = useElementSize(root, { width: 600, height: 300 })
const radius = computed(() => Math.min(290, Math.max(118, (width.value || 600) * 0.45)))
const angle = computed(() => 360 / Math.max(1, items.value.length))
const face = computed(() =>
  Math.min(
    245,
    (width.value || 600) * 0.62,
    ((radius.value * Math.PI * 2) / Math.max(3, items.value.length)) * 0.95,
  ),
)
const deg = ref(0),
  chosen = ref(0),
  open = ref(false),
  moving = ref(false)
const front = computed(() =>
  items.value.length
    ? ((Math.round(-deg.value / angle.value) % items.value.length) + items.value.length) %
      items.value.length
    : 0,
)
let x = 0,
  base = 0,
  previous = 0,
  last = 0,
  velocity = 0,
  blockClick = false,
  drag: number | undefined
function turn(dir: number) {
  deg.value = (Math.round(deg.value / angle.value) - dir) * angle.value
  emit('change', front.value)
}
function down(e: PointerEvent) {
  if (!e.isPrimary || e.button !== 0 || items.value.length < 2) return
  drag = e.pointerId
  x = previous = e.clientX
  last = e.timeStamp
  velocity = 0
  base = deg.value
  blockClick = false
}
function move(e: PointerEvent) {
  if (drag !== e.pointerId) return
  const delta = e.clientX - x
  if (!moving.value && Math.abs(delta) < 5) return
  if (!moving.value) (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  moving.value = blockClick = true
  velocity = (e.clientX - previous) / Math.max(1, e.timeStamp - last)
  previous = e.clientX
  last = e.timeStamp
  deg.value = base + (delta / radius.value) * 57.296
}
function end(e: PointerEvent) {
  if (drag !== e.pointerId) return
  drag = undefined
  if (!moving.value) return
  moving.value = false
  if (e.type === 'pointerup' && e.timeStamp - last < 70)
    deg.value += Math.max(-68, Math.min(68, velocity * 35))
  turn(0)
}
function select(e: MouseEvent, i: number) {
  if (e.detail && blockClick) {
    blockClick = false
    return
  }
  const item = items.value[i]
  if (item === undefined) return
  chosen.value = i
  open.value = true
  emit('select', item, i)
}
function label(i: number) {
  return p.labels?.[i] ?? 'Landscape ' + (i + 1)
}
// WebKit can hit a back-facing card even when its backface is hidden.
function facesViewer(i: number) {
  return Math.cos(((angle.value * i + deg.value) * Math.PI) / 180) > 0.02
}
</script>
<template>
  <div
    class="cu-three-d"
    :class="className"
    ref="root"
    role="region"
    aria-roledescription="carousel"
    aria-label="Photo carousel"
    @keydown.left.prevent="turn(-1)"
    @keydown.right.prevent="turn(1)"
  >
    <div
      class="cu-cylinder-stage"
      :style="{ height: Math.max(172, face * 1.11) + 'px' }"
      @pointerdown="down"
      @pointermove="move"
      @pointerup="end"
      @pointercancel="end"
      @lostpointercapture="end"
    >
      <div
        class="cu-cylinder"
        :data-drag="moving"
        :style="{ transform: 'translateZ(-' + radius + 'px) rotateY(' + deg + 'deg)' }"
      >
        <button
          v-for="(image, i) in items"
          type="button"
          :key="i"
          :aria-label="'View ' + label(i)"
          :aria-current="i === front"
          :inert="!facesViewer(i)"
          :tabindex="i === front ? 0 : -1"
          class="cu-photo-face"
          :style="{
            width: face + 'px',
            pointerEvents: !facesViewer(i) ? 'none' : undefined,
            transform:
              'translate(-50%,-50%) rotateY(' + angle * i + 'deg) translateZ(' + radius + 'px)',
          }"
          @click="select($event, i)"
        >
          <img draggable="false" :src="image" :alt="label(i)" />
        </button>
      </div>
    </div>
    <div v-if="items.length > 1" class="cu-inline">
      <button class="cu-icon-btn" type="button" aria-label="Previous photo" @click="turn(-1)">
        <ChevronLeft :size="17" /></button
      ><output>{{ front + 1 }} / {{ items.length }}</output
      ><button class="cu-icon-btn" type="button" aria-label="Next photo" @click="turn(1)">
        <ChevronRight :size="17" />
      </button>
    </div>
    <DialogRoot v-model:open="open">
      <DialogPortal
        ><DialogOverlay class="cu-screen-overlay" /><DialogContent
          class="cu-photo-lightbox"
          :aria-describedby="undefined"
        >
          <DialogTitle class="cu-sr-only">{{ label(chosen) }}</DialogTitle>
          <img :src="items[chosen]" :alt="label(chosen)" @click="open = false" />
          <DialogClose class="cu-icon-btn" aria-label="Close photo"
            ><X :size="18"
          /></DialogClose> </DialogContent
      ></DialogPortal>
    </DialogRoot>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
