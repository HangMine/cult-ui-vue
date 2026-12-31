# Globe (COBE) · Cult UI Vue

Drag a 3D globe or use the arrow keys to explore city markers on a network map.

Install globe.json to use the component in your own layout. Choose Include demo (globe-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/globe/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/globe.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/globe-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/globe.json
```

`src/cult-ui/items/globe.ts`

Vite · `src/App.vue`

```ts
import { MarketingHeroGlobe } from './cult-ui/items/globe'
```

```vue
<script setup lang="ts">
import { MarketingHeroGlobe } from './cult-ui/items/globe'
</script>
<template>
  <MarketingHeroGlobe
    title="Around the world."
    heading-subtitle="One release."
    subtitle="Drag or use the arrow keys to explore the network."
    orbit-phrase="Vue 3 · Global network · "
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { MarketingHeroGlobe } from '~~/src/cult-ui/items/globe'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/globe`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { MarketingHeroGlobe } from 'cult-ui-vue/globe'
import 'cult-ui-vue/styles/globe.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/globe.css'
import { MarketingHeroGlobe } from 'cult-ui-vue/globe'
</script>
<template>
  <MarketingHeroGlobe
    title="Around the world."
    heading-subtitle="One release."
    subtitle="Drag or use the arrow keys to explore the network."
    orbit-phrase="Vue 3 · Global network · "
  />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@vueuse/core@^15.1.0` · `cobe@2.2.1`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/globe-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./globe-demo.json
```

`src/cult-ui/examples/globe.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import MarketingHeroGlobeDemo from './cult-ui/examples/globe.vue'
</script>

<template>
  <MarketingHeroGlobeDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import MarketingHeroGlobeDemo from '~~/src/cult-ui/examples/globe.vue'
</script>

<template>
  <MarketingHeroGlobeDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `MarketingHeroGlobe`
- `srTitle?: string`
- `title?: string`
- `headingSubtitle?: string`
- `subtitle?: string`
- `orbitPhrase?: string`
- `globeSize?: number`
- `hideEyebrow?: boolean`
- `#eyebrow`
- `#default`

### `DefaultShowcaseGlobe`
- `globeSize?: number`
- `title?: string`
- `orbitPhrase?: string`
- `hideCenterTitle?: boolean`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { MarketingHeroGlobe } from './cult-ui/items/globe'
</script>
<template>
  <MarketingHeroGlobe
    title="Around the world."
    heading-subtitle="One release."
    subtitle="Drag or use the arrow keys to explore the network."
    orbit-phrase="Vue 3 · Global network · "
  />
</template>
```

## Component source · `globe.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export { default as DefaultShowcaseGlobe } from '../shared/DefaultShowcaseGlobe.vue'
export {
  showcaseDefaultMarkers,
  showcaseDefaultArcs,
  stickerMarkers,
  liveMarkers,
  interactiveMarkers,
  polaroidMarkers,
  pulseMarkers,
  barMarkers,
  analyticsMarkers,
  flightArcs,
  flightMarkers,
  labelMarkers,
  satelliteMarkers,
  cdnMarkers,
  cdnArcs,
  weatherMarkers,
  showcaseConfigs,
  showcases,
  getShowcaseMarkers,
  getShowcaseArcs,
} from '../shared/globe-presets'
</script>
<script setup lang="ts">
import DefaultShowcaseGlobe from '../shared/DefaultShowcaseGlobe.vue'
const {
  title = 'Cult Pro',
  headingSubtitle = 'Sections you can ship today.',
  globeSize = 460,
} = defineProps<{
  srTitle?: string
  title?: string
  headingSubtitle?: string
  subtitle?: string
  orbitPhrase?: string
  globeSize?: number
  hideEyebrow?: boolean
}>()
</script>
<template>
  <section class="cu-planet-hero" :aria-label="srTitle || title">
    <div class="cu-planet-layout">
      <div>
        <p v-if="!hideEyebrow" class="cu-planet-brow">
          <slot name="eyebrow">From the registry · globe hero</slot>
        </p>
        <h2 data-slot="marketing-hero-globe-heading">
          <span v-for="(line, n) in [title, headingSubtitle]" :key="n"
            ><span
              v-for="(word, i) in line.split(' ')"
              :key="i"
              :style="{ animationDelay: i * 0.07 + n * 0.14 + 's' }"
              >{{ word }}{{ ' ' }}</span
            ></span
          >
        </h2>
        <div v-if="subtitle || $slots.default" class="cu-planet-subtitle">
          <slot>{{ subtitle }}</slot>
        </div>
      </div>
      <DefaultShowcaseGlobe
        :globe-size="globeSize"
        hide-center-title
        :orbit-phrase="orbitPhrase"
        :title="title"
      />
    </div>
  </section>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
