# Fluted Glass · Cult UI Vue

Change the glass shape and distortion strength to see how a photo refracts behind the ribs.

Install fluted-glass.json to use the component in your own layout. Choose Include demo (fluted-glass-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/fluted-glass/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/fluted-glass.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/fluted-glass-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/fluted-glass.json
```

`src/cult-ui/items/fluted-glass.ts`

Vite · `src/App.vue`

```ts
import { FlutedGlass } from './cult-ui/items/fluted-glass'
```

```vue
<script setup lang="ts">
import { FlutedGlass } from './cult-ui/items/fluted-glass'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
</script>

<template>
  <FlutedGlass :image="image" :size="0.35" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { FlutedGlass } from '~~/src/cult-ui/items/fluted-glass'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/fluted-glass`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { FlutedGlass } from 'cult-ui-vue/fluted-glass'
import 'cult-ui-vue/styles/fluted-glass.css'
```

```vue
<script setup lang="ts">
import { FlutedGlass } from 'cult-ui-vue/fluted-glass'
import 'cult-ui-vue/styles/fluted-glass.css'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
</script>

<template>
  <FlutedGlass :image="image" :size="0.35" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@paper-design/shaders@0.0.84`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/fluted-glass-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./fluted-glass-demo.json
```

`src/cult-ui/examples/fluted-glass.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import FlutedGlassDemo from './cult-ui/examples/fluted-glass.vue'
</script>

<template>
  <FlutedGlassDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import FlutedGlassDemo from '~~/src/cult-ui/examples/fluted-glass.vue'
</script>

<template>
  <FlutedGlassDemo />
</template>
```

The example uses local assets. Install the demo JSON to include them.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `FlutedGlass`
- `width?: number`
- `height?: number`
- `image?: string | HTMLImageElement`
- `colorBack?: string`
- `colorShadow?: string`
- `colorHighlight?: string`
- `size?: number`
- `shadows?: number`
- `highlights?: number`
- `shape?: "pattern" | "wave" | "lines" | "linesIrregular" | "zigzag"`
- `angle?: number`
- `distortionShape?: "flat" | "contour" | "prism" | "lens" | "cascade"`
- `distortion?: number`
- `shift?: number`
- `stretch?: number`
- `blur?: number`
- `edges?: number`
- `grainMixer?: number`
- `grainOverlay?: number`
- `fit?: "none" | "contain" | "cover"`
- `scale?: number`
- `rotation?: number`
- `originX?: number`
- `originY?: number`
- `offsetX?: number`
- `offsetY?: number`
- `worldWidth?: number`
- `worldHeight?: number`
- `margin?: number`
- `marginLeft?: number`
- `marginRight?: number`
- `marginTop?: number`
- `marginBottom?: number`
- `className?: string`
- `maxPixelCount?: number`
- `@error (reason: unknown) => void`
- `@load () => void`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { FlutedGlass } from './cult-ui/items/fluted-glass'
import { ref } from 'vue'
import { twilightPoster } from './cult-ui/demo/demo-media'
const choices = ['lines', 'linesIrregular', 'wave', 'zigzag', 'pattern'] as const
const shape = ref<(typeof choices)[number]>('lines'),
  amount = ref(0.62)
</script>
<template>
  <div style="width: min(100%, 530px); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px">
    <FlutedGlass
      :image="twilightPoster"
      :shape="shape"
      :distortion="amount"
      :size="0.35"
      :highlights="0.33"
      style="border-radius: 16px"
    />
    <div class="cu-inline">
      <select class="cu-action cu-subtle" v-model="shape" aria-label="Glass shape">
        <option v-for="choice in choices" :key="choice">{{ choice }}</option>
      </select>
      <input
        aria-label="Distortion"
        type="range"
        v-model.number="amount"
        min="0"
        max="1"
        step=".01"
        style="accent-color: currentColor; min-width: 0; flex: 1"
      />
    </div>
  </div>
</template>
```

## Component source · `fluted-glass.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
import { landscapes } from '../shared/scenery'
export const defaultFlutedGlassProps = {
  width: 1280,
  height: 720,
  image: landscapes[1],
  colorBack: '#00000000',
  colorShadow: '#000',
  colorHighlight: '#fff',
  size: 0.5,
  shadows: 0.25,
  highlights: 0.1,
  shape: 'lines',
  angle: 0,
  distortionShape: 'prism',
  distortion: 0.5,
  shift: 0,
  stretch: 0,
  blur: 0,
  edges: 0.25,
  margin: 0,
  grainMixer: 0,
  grainOverlay: 0,
  fit: 'cover',
} as const
</script>
<script setup lang="ts">
import { ref, computed, onMounted, shallowRef, watch } from 'vue'
import {
  flutedGlassFragmentShader,
  GlassDistortionShapes,
  GlassGridShapes,
  type GlassDistortionShape,
  type GlassGridShape,
} from '@paper-design/shaders'
import ShaderLayer from '../shared/ShaderLayer.vue'
import { sizing, shaderColor } from '../shared/shader'
const p = withDefaults(
  defineProps<{
    width?: number
    height?: number
    image?: string | HTMLImageElement
    colorBack?: string
    colorShadow?: string
    colorHighlight?: string
    size?: number
    shadows?: number
    highlights?: number
    shape?: GlassGridShape
    angle?: number
    distortionShape?: GlassDistortionShape
    distortion?: number
    shift?: number
    stretch?: number
    blur?: number
    edges?: number
    grainMixer?: number
    grainOverlay?: number
    fit?: 'none' | 'cover' | 'contain'
    scale?: number
    rotation?: number
    originX?: number
    originY?: number
    offsetX?: number
    offsetY?: number
    worldWidth?: number
    worldHeight?: number
    margin?: number
    marginLeft?: number
    marginRight?: number
    marginTop?: number
    marginBottom?: number
    className?: string
    maxPixelCount?: number
  }>(),
  defaultFlutedGlassProps,
)
const emit = defineEmits<{ load: []; error: [reason: unknown] }>()
const source = shallowRef<HTMLImageElement>(),
  ready = ref(false)
const imageSrc = computed(() => (typeof p.image === 'string' ? p.image : p.image.src))
onMounted(() =>
  watch(
    () => p.image,
    (value, _, cleanup) => {
      source.value = undefined
      ready.value = false
      let alive = true
      cleanup(() => (alive = false))
      const image = typeof value === 'string' ? new Image() : value
      if (typeof value === 'string') {
        image.crossOrigin = 'anonymous'
        image.src = value
      }
      void image
        .decode()
        .then(() => {
          if (alive) source.value = image
        })
        .catch((e) => {
          if (alive) emit('error', e)
        })
    },
    { immediate: true },
  ),
)
const uniforms = computed(() => ({
  ...sizing(p),
  u_image: source.value,
  u_colorBack: shaderColor(p.colorBack),
  u_colorShadow: shaderColor(p.colorShadow),
  u_colorHighlight: shaderColor(p.colorHighlight),
  u_shadows: p.shadows,
  u_size: p.size,
  u_angle: p.angle,
  u_distortion: p.distortion,
  u_shift: p.shift,
  u_blur: p.blur,
  u_edges: p.edges,
  u_marginLeft: p.marginLeft ?? p.margin,
  u_marginRight: p.marginRight ?? p.margin,
  u_marginTop: p.marginTop ?? p.margin,
  u_marginBottom: p.marginBottom ?? p.margin,
  u_stretch: p.stretch,
  u_distortionShape: GlassDistortionShapes[p.distortionShape],
  u_shape: GlassGridShapes[p.shape],
  u_highlights: p.highlights,
  u_grainMixer: p.grainMixer,
  u_grainOverlay: p.grainOverlay,
}))
function onReady() {
  ready.value = true
  emit('load')
}
function onFallback(reason: unknown) {
  ready.value = false
  emit('error', reason)
}
</script>
<template>
  <div
    class="cu-fluted-glass"
    :class="className"
    :style="{ width: 'min(100%, ' + width + 'px)', aspectRatio: width + '/' + height }"
  >
    <div
      v-if="!ready"
      aria-hidden="true"
      class="cu-overlay cu-fluted-fallback"
      :style="{
        backgroundImage:
          'repeating-linear-gradient(' +
          (90 + angle) +
          'deg,#fff2,transparent 3%,#0003 4%),url(' +
          JSON.stringify(imageSrc) +
          ')',
      }"
    />
    <ShaderLayer
      v-if="source"
      :fragment="flutedGlassFragmentShader"
      :uniforms="uniforms"
      :speed="0"
      :max-pixels="maxPixelCount"
      @ready="onReady"
      @fallback="onFallback"
    />
    <slot />
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
