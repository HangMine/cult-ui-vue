# Text Gif · Cult UI Vue

Fill large letters with a moving SVG gradient and clip the animation to the text.

Install text-gif.json to use the component in your own layout. Choose Include demo (text-gif-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/text-gif/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/text-gif.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/text-gif-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/text-gif.json
```

`src/cult-ui/items/text-gif.ts`

Vite · `src/App.vue`

```ts
import { TextGif } from './cult-ui/items/text-gif'
```

```vue
<script setup lang="ts">
import { TextGif } from './cult-ui/items/text-gif'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
</script>

<template>
  <TextGif :gif-url="image" text="WAVE" size="xxl" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { TextGif } from '~~/src/cult-ui/items/text-gif'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/text-gif`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { TextGif } from 'cult-ui-vue/text-gif'
import 'cult-ui-vue/styles/text-gif.css'
```

```vue
<script setup lang="ts">
import { TextGif } from 'cult-ui-vue/text-gif'
import 'cult-ui-vue/styles/text-gif.css'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
</script>

<template>
  <TextGif :gif-url="image" text="WAVE" size="xxl" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/text-gif-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./text-gif-demo.json
```

`src/cult-ui/examples/text-gif.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import TextGifDemo from './cult-ui/examples/text-gif.vue'
</script>

<template>
  <TextGifDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import TextGifDemo from '~~/src/cult-ui/examples/text-gif.vue'
</script>

<template>
  <TextGifDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `TextGif`
- `gifUrl: string` (required)
- `text: string` (required)
- `size?: Size`
- `weight?: Weight`
- `font?: "default" | "mono" | "serif"`
- `className?: string`
- `fallbackColor?: string`
- `transitionDuration?: number`
- `@error () => void`
- `@load () => void`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { TextGif } from './cult-ui/items/text-gif'
import { computed, ref, onMounted } from 'vue'
import { usePreferredReducedMotion } from '@vueuse/core'
const motion = usePreferredReducedMotion()
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})
const texture = computed(() => {
  const shift =
    !mounted.value || motion.value === 'reduce'
      ? ''
      : '<animateTransform attributeName="gradientTransform" type="translate" values="-1 0;0 0;1 0" dur="4s" repeatCount="indefinite"/>'
  return (
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient spreadMethod="repeat" x2=".55" y2=".25" id="g"><stop stop-color="#1b47d9"/><stop offset=".23" stop-color="#38d6bf"/><stop offset=".48" stop-color="#a941cc"/><stop offset=".69" stop-color="#fd5f66"/><stop offset="1" stop-color="#1b47d9"/>${shift}</linearGradient></defs><rect width="300" height="110" fill="url(#g)"/></svg>`,
    )
  )
})
</script>
<template>
  <TextGif :gif-url="texture" text="WAVE" size="xxl" weight="black" />
</template>
```

## Component source · `text-gif.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { ref, watch, onMounted, useTemplateRef, computed } from 'vue'
import { type Size, type Weight } from '../shared/headings'
const p = withDefaults(
  defineProps<{
    gifUrl: string
    text: string
    size?: Size
    weight?: Weight
    font?: 'default' | 'mono' | 'serif'
    className?: string
    fallbackColor?: string
    transitionDuration?: number
  }>(),
  {
    fallbackColor: 'currentColor',
    transitionDuration: 300,
    size: 'default',
    weight: 'bold',
    font: 'default',
  },
)
const loaded = ref(false),
  image = useTemplateRef('image')
const emit = defineEmits<{ load: []; error: [] }>()
watch(
  () => p.gifUrl,
  () => (loaded.value = false),
)
const style = computed(() => ({
  backgroundImage: loaded.value ? 'url(' + JSON.stringify(p.gifUrl) + ')' : 'none',
  color: loaded.value ? 'transparent' : p.fallbackColor,
  transitionDuration: p.transitionDuration + 'ms',
}))
function show() {
  if (!loaded.value) {
    loaded.value = true
    emit('load')
  }
}
onMounted(() => {
  if (image.value?.complete && image.value.naturalWidth) show()
})
function fail() {
  loaded.value = false
  emit('error')
}
</script>
<template>
  <span class="cu-gif-wrap"
    ><img
      v-if="gifUrl"
      ref="image"
      :key="gifUrl"
      :src="gifUrl"
      width="1"
      height="1"
      alt=""
      aria-hidden="true"
      @load="show"
      @error="fail"
    /><span
      :class="['cu-text-gif', 'cu-text-' + size, 'cu-weight-' + weight, 'cu-type-' + font, className]"
      :style="style"
      >{{ text }}</span
    ></span
  >
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
