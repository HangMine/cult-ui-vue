# Feature Carousel · Cult UI Vue

Follow a four-step product tour, pause it and inspect the transition between screenshots.

Install feature-carousel.json to use the component in your own layout. Choose Include demo (feature-carousel-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/feature-carousel/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/feature-carousel.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/feature-carousel-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/feature-carousel.json
```

`src/cult-ui/items/feature-carousel.ts`

Vite · `src/App.vue`

```ts
import { FeatureCarousel } from './cult-ui/items/feature-carousel'
```

```vue
<script setup lang="ts">
import { FeatureCarousel } from './cult-ui/items/feature-carousel'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
const slides = {
  step1light1: image, step1light2: image, step2light1: image,
  step2light2: image, step3light: image, step4light: image,
  alt: 'Mint circle',
}
</script>

<template>
  <FeatureCarousel title="Gallery" description="A quick tour" :image="slides" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { FeatureCarousel } from '~~/src/cult-ui/items/feature-carousel'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/feature-carousel`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { FeatureCarousel } from 'cult-ui-vue/feature-carousel'
import 'cult-ui-vue/styles/feature-carousel.css'
```

```vue
<script setup lang="ts">
import { FeatureCarousel } from 'cult-ui-vue/feature-carousel'
import 'cult-ui-vue/styles/feature-carousel.css'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
const slides = {
  step1light1: image, step1light2: image, step2light1: image,
  step2light2: image, step3light: image, step4light: image,
  alt: 'Mint circle',
}
</script>

<template>
  <FeatureCarousel title="Gallery" description="A quick tour" :image="slides" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/feature-carousel-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./feature-carousel-demo.json
```

`src/cult-ui/examples/feature-carousel.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import FeatureCarouselDemo from './cult-ui/examples/feature-carousel.vue'
</script>

<template>
  <FeatureCarouselDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import FeatureCarouselDemo from '~~/src/cult-ui/examples/feature-carousel.vue'
</script>

<template>
  <FeatureCarouselDemo />
</template>
```

The example uses local assets. Install the demo JSON to include them.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `FeatureCarousel`
- `title: string` (required)
- `description: string` (required)
- `image: FeatureImageSet` (required)
- `bgClass?: string`
- `step1img1Class?: string`
- `step1img2Class?: string`
- `step2img1Class?: string`
- `step2img2Class?: string`
- `step3imgClass?: string`
- `step4imgClass?: string`
- `steps?: FeatureStep[]`
- `interval?: number`
- `autoPlay?: boolean`
- `@change (step: number) => void`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { FeatureCarousel } from './cult-ui/items/feature-carousel'
import { featureImages } from './cult-ui/demo/feature-images'
const steps = [
  {
    name: 'Capture',
    title: 'Signal & motion.',
    description: 'Explore the collection in Vue 3.',
  },
  {
    name: 'Compose',
    title: 'Make it your own',
    description: 'Pick a region and place it on a globe.',
  },
  {
    name: 'Connect',
    title: 'Around the world.',
    description: 'Drag the planet to follow connections across six cities.',
  },
  {
    name: 'Polish',
    title: 'Light & form.',
    description: 'Set the glow, then try the loading and success states.',
  },
]
</script>
<template>
  <FeatureCarousel
    title="From prototype to product"
    description="A tour of the component collection"
    :interval="6000"
    :steps="steps"
    :image="featureImages"
  />
</template>
```

## Component source · `feature-carousel.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export interface FeatureImageSet {
  step1light1: string
  step1light2: string
  step2light1: string
  step2light2: string
  step3light: string
  step4light: string
  step1dark1?: string
  step1dark2?: string
  step2dark1?: string
  step2dark2?: string
  step3dark?: string
  step4dark?: string
  alt: string
}
export interface FeatureStep {
  name: string
  title: string
  description: string
}
</script>
<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { Check, Play, Pause } from '@lucide/vue'
import { useSlides } from '../shared/slides'
const props = withDefaults(
  defineProps<{
    title: string
    description: string
    image: FeatureImageSet
    bgClass?: string
    step1img1Class?: string
    step1img2Class?: string
    step2img1Class?: string
    step2img2Class?: string
    step3imgClass?: string
    step4imgClass?: string
    steps?: FeatureStep[]
    interval?: number
    autoPlay?: boolean
  }>(),
  { interval: 3000, autoPlay: true },
)
const emit = defineEmits<{ change: [step: number] }>()
const root = ref<HTMLElement | null>(null)
const { index, paused, running, reduced, go, step, events } = useSlides(
  root,
  () => 4,
  () => (props.autoPlay ? props.interval : 0),
  (i) => emit('change', i),
)
const slides = computed(() => {
  const p = props.image
  return [
    [
      [p.step1light1, p.step1dark1, props.step1img1Class],
      [p.step1light2, p.step1dark2, props.step1img2Class],
    ],
    [
      [p.step2light1, p.step2dark1, props.step2img1Class],
      [p.step2light2, p.step2dark2, props.step2img2Class],
    ],
    [[p.step3light, p.step3dark, props.step3imgClass]],
    [[p.step4light, p.step4dark, props.step4imgClass]],
  ]
})
function highlight(e: PointerEvent) {
  if (!root.value || e.pointerType !== 'mouse' || reduced.value) return
  const rect = root.value.getBoundingClientRect()
  root.value.style.setProperty('--spot-x', e.clientX - rect.left + 'px')
  root.value.style.setProperty('--spot-y', e.clientY - rect.top + 'px')
}
function navigate(e: KeyboardEvent) {
  if (e.key === 'Home') go(0)
  else if (e.key === 'End') go(3)
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') events.keydown(e)
  else return
  e.preventDefault()
  nextTick(() =>
    root.value?.querySelector<HTMLButtonElement>('[aria-current=step]')?.focus({ preventScroll: true }),
  )
}
defineExpose({ go, step, index, paused })
</script>
<template>
  <section
    ref="root"
    :class="['cu-feature-cycle', bgClass]"
    :aria-label="title"
    aria-roledescription="carousel"
    :data-step="index + 1"
    @pointermove="highlight"
    v-on="{ ...events, keydown: navigate }"
  >
    <div class="cu-feature-caption" :aria-live="running ? 'off' : 'polite'">
      <header :key="index">
        <h2>{{ steps?.[index]?.title ?? title }}</h2>
        <p>{{ steps?.[index]?.description ?? description }}</p>
      </header>
      <button
        v-if="autoPlay && interval > 0 && !reduced"
        type="button"
        :aria-label="paused ? 'Play slides' : 'Pause slides'"
        @click="paused = !paused"
      >
        <component :is="paused ? Play : Pause" :size="15" />
      </button>
    </div>
    <Transition name="cu-step" mode="out-in">
      <div :key="index" class="cu-feature-pictures" :data-layout="index + 1">
        <slot :name="'step' + (index + 1)" :index="index" :images="slides[index]">
          <div
            v-for="([light, dark, classes], i) in slides[index]"
            :key="i"
            :class="['cu-step-image', classes]"
          >
            <img
              :class="{ 'cu-step-light': dark }"
              :alt="i === 0 ? image.alt : ''"
              :src="light"
              draggable="false"
            />
            <img
              v-if="dark"
              class="cu-step-dark"
              :alt="i === 0 ? image.alt : ''"
              :src="dark"
              draggable="false"
            />
          </div>
        </slot>
      </div>
    </Transition>
    <nav aria-label="Steps">
      <button
        v-for="i in 4"
        :key="i"
        type="button"
        :aria-current="index === i - 1 ? 'step' : undefined"
        @click="go(i - 1)"
      >
        <i aria-hidden="true"
          ><Check v-if="i - 1 < index" :size="13" /><template v-else>{{ i }}</template></i
        >
        <span>{{ steps?.[i - 1]?.name ?? 'Step ' + i }}</span>
      </button>
    </nav>
  </section>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
