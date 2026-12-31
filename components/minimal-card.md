# Minimal Card · Cult UI Vue

Pair a landscape photo with a title and caption in a compact image card.

Install minimal-card.json to use the component in your own layout. Choose Include demo (minimal-card-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/minimal-card/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/minimal-card.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/minimal-card-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/minimal-card.json
```

`src/cult-ui/items/minimal-card.ts`

Vite · `src/App.vue`

```ts
import { MinimalCard } from './cult-ui/items/minimal-card'
```

```vue
<script setup lang="ts">
import { MinimalCard, MinimalCardContent, MinimalCardTitle } from './cult-ui/items/minimal-card'
</script>

<template>
  <MinimalCard>
    <MinimalCardContent><MinimalCardTitle>New project</MinimalCardTitle></MinimalCardContent>
  </MinimalCard>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { MinimalCard } from '~~/src/cult-ui/items/minimal-card'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/minimal-card`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { MinimalCard } from 'cult-ui-vue/minimal-card'
import 'cult-ui-vue/styles/minimal-card.css'
```

```vue
<script setup lang="ts">
import { MinimalCard, MinimalCardContent, MinimalCardTitle } from 'cult-ui-vue/minimal-card'
import 'cult-ui-vue/styles/minimal-card.css'
</script>

<template>
  <MinimalCard>
    <MinimalCardContent><MinimalCardTitle>New project</MinimalCardTitle></MinimalCardContent>
  </MinimalCard>
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/minimal-card-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./minimal-card-demo.json
```

`src/cult-ui/examples/minimal-card.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import MinimalCardDemo from './cult-ui/examples/minimal-card.vue'
</script>

<template>
  <MinimalCardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import MinimalCardDemo from '~~/src/cult-ui/examples/minimal-card.vue'
</script>

<template>
  <MinimalCardDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `MinimalCard`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `MinimalCardImage`
- `alt: string` (required)
- `src: string` (required)
- `loading?: string`
- `#default`

### `MinimalCardTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `MinimalCardDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `MinimalCardContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `MinimalCardFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { MinimalCard, MinimalCardImage, MinimalCardContent, MinimalCardTitle, MinimalCardDescription } from './cult-ui/items/minimal-card'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#cbe0d4"/><stop offset="1" stop-color="#a6d5d7"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#fff2d8"/><path fill="#83aeac" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#408b7e" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#184c53" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <MinimalCard style="width: min(100%, 330px)">
    <MinimalCardImage :src="art" alt="Pale green hills at sunrise" />
    <MinimalCardContent
      ><MinimalCardTitle>Early light</MinimalCardTitle>
      <MinimalCardDescription
        >Morning studies in the Pacific Northwest.</MinimalCardDescription
      ></MinimalCardContent
    >
  </MinimalCard>
</template>
```

## Component source · `minimal-card.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { type Slot, type SlotsType, defineComponent, h } from 'vue'
import { part } from '../shared/primitive'
export const MinimalCard = part('MinimalCard', 'article', 'cu-minimal-card')
export const MinimalCardImage = defineComponent({
  name: 'MinimalCardImage',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: {
    src: { type: String, required: true },
    alt: { type: String, required: true },
    loading: { type: String, default: 'lazy' },
  },
  setup(p, { slots }) {
    return () =>
      h('div', { class: 'cu-minimal-img' }, [
        h('img', { src: p.src, alt: p.alt, loading: p.loading }),
        slots.default?.(),
      ])
  },
})
export const MinimalCardTitle = part('MinimalCardTitle', 'h3', 'cu-card-title')
export const MinimalCardDescription = part('MinimalCardDescription', 'p', 'cu-card-description')
export const MinimalCardContent = part('MinimalCardContent', 'div', 'cu-card-content')
export const MinimalCardFooter = part('MinimalCardFooter', 'footer', 'cu-card-footer')
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
