# Organic Card Small · Cult UI Vue

Fit an image, category, edition and title into a compact card with a curved edge.

Install organic-card-small.json to use the component in your own layout. Choose Include demo (organic-card-small-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/organic-card-small/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/organic-card-small.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/organic-card-small-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/organic-card-small.json
```

`src/cult-ui/items/organic-card-small.ts`

Vite · `src/App.vue`

```ts
import { OrganicCardSmall } from './cult-ui/items/organic-card-small'
```

```vue
<script setup lang="ts">
import { OrganicCardSmall } from './cult-ui/items/organic-card-small'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#bfeaff"/><stop offset="1" stop-color="#b0bcff"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#f8f0e7"/><path fill="#9287ed" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#516fe3" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#293886" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <OrganicCardSmall
    style="width: min(100%, 330px)"
    :image="art"
    image-alt="Indigo hills"
    category="Collections"
    date="Edition 03"
    title="The blue hour"
    href="#/organic-card"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { OrganicCardSmall } from '~~/src/cult-ui/items/organic-card-small'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/organic-card-small`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { OrganicCardSmall } from 'cult-ui-vue/organic-card-small'
import 'cult-ui-vue/styles/organic-card-small.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/organic-card-small.css'
import { OrganicCardSmall } from 'cult-ui-vue/organic-card-small'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#bfeaff"/><stop offset="1" stop-color="#b0bcff"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#f8f0e7"/><path fill="#9287ed" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#516fe3" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#293886" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <OrganicCardSmall
    style="width: min(100%, 330px)"
    :image="art"
    image-alt="Indigo hills"
    category="Collections"
    date="Edition 03"
    title="The blue hour"
    href="#/organic-card"
  />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/organic-card-small-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./organic-card-small-demo.json
```

`src/cult-ui/examples/organic-card-small.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import OrganicCardSmallDemo from './cult-ui/examples/organic-card-small.vue'
</script>

<template>
  <OrganicCardSmallDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import OrganicCardSmallDemo from '~~/src/cult-ui/examples/organic-card-small.vue'
</script>

<template>
  <OrganicCardSmallDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `OrganicCardSmall`
- `image: string` (required)
- `category: string` (required)
- `date: string` (required)
- `title: string` (required)
- `imageAlt?: string`
- `href?: string`
- `surfaceColor?: string`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { OrganicCardSmall } from './cult-ui/items/organic-card-small'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#bfeaff"/><stop offset="1" stop-color="#b0bcff"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#f8f0e7"/><path fill="#9287ed" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#516fe3" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#293886" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <OrganicCardSmall
    style="width: min(100%, 330px)"
    :image="art"
    image-alt="Indigo hills"
    category="Collections"
    date="Edition 03"
    title="The blue hour"
    href="#/organic-card"
  />
</template>
```

## Component source · `organic-card-small.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import {
  OrganicCard,
  OrganicCardBand,
  OrganicCardBody,
  OrganicCardImage,
  OrganicCardTitle,
  OrganicCardFooter,
  OrganicCardFooterLabel,
  OrganicCardFooterIcon,
} from './organic-card'
withDefaults(
  defineProps<{
    image: string
    imageAlt?: string
    category: string
    date: string
    title: string
    href?: string
    surfaceColor?: string
  }>(),
  { imageAlt: '', surfaceColor: 'light-dark(#f0eee9,#2d2c2a)' },
)
</script>
<template>
  <OrganicCard class="cu-organic-small" :background-color="surfaceColor" :href="href">
    <OrganicCardBody>
      <OrganicCardImage :src="image" :alt="imageAlt" />
      <OrganicCardTitle>{{ title }}</OrganicCardTitle>
    </OrganicCardBody>
    <OrganicCardBand />
    <OrganicCardFooter
      ><OrganicCardFooterLabel>{{ category }} · {{ date }}</OrganicCardFooterLabel
      ><OrganicCardFooterIcon
    /></OrganicCardFooter>
  </OrganicCard>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
