# Organic Card · Cult UI Vue

Open a photo story with a curved corner and follow its link to the compact layout.

Install organic-card.json to use the component in your own layout. Choose Include demo (organic-card-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/organic-card/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/organic-card.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/organic-card-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/organic-card.json
```

`src/cult-ui/items/organic-card.ts`

Vite · `src/App.vue`

```ts
import { OrganicCard } from './cult-ui/items/organic-card'
```

```vue
<script setup lang="ts">
import {
  OrganicCard,
  OrganicCardBody,
  OrganicCardEyebrow,
  OrganicCardTitle,
  OrganicCardDescription,
} from './cult-ui/items/organic-card'
</script>

<template>
  <OrganicCard>
    <OrganicCardBody>
      <OrganicCardEyebrow>Field notes</OrganicCardEyebrow>
      <OrganicCardTitle>A walk at dusk</OrganicCardTitle>
      <OrganicCardDescription>An evening in the valley.</OrganicCardDescription>
    </OrganicCardBody>
  </OrganicCard>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { OrganicCard } from '~~/src/cult-ui/items/organic-card'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/organic-card`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { OrganicCard } from 'cult-ui-vue/organic-card'
import 'cult-ui-vue/styles/organic-card.css'
```

```vue
<script setup lang="ts">
import {
  OrganicCard,
  OrganicCardBody,
  OrganicCardEyebrow,
  OrganicCardTitle,
  OrganicCardDescription,
} from 'cult-ui-vue/organic-card'
import 'cult-ui-vue/styles/organic-card.css'
</script>

<template>
  <OrganicCard>
    <OrganicCardBody>
      <OrganicCardEyebrow>Field notes</OrganicCardEyebrow>
      <OrganicCardTitle>A walk at dusk</OrganicCardTitle>
      <OrganicCardDescription>An evening in the valley.</OrganicCardDescription>
    </OrganicCardBody>
  </OrganicCard>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/organic-card-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./organic-card-demo.json
```

`src/cult-ui/examples/organic-card.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import OrganicCardDemo from './cult-ui/examples/organic-card.vue'
</script>

<template>
  <OrganicCardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import OrganicCardDemo from '~~/src/cult-ui/examples/organic-card.vue'
</script>

<template>
  <OrganicCardDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `OrganicCard`
- `href?: string`
- `backgroundColor?: string`
- `#default`

### `OrganicCardBody`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `OrganicCardImage`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `OrganicCardEyebrow`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `OrganicCardTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `OrganicCardDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `OrganicCardFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `OrganicCardFooterLabel`
- `#default`

### `OrganicCardFooterIcon`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { OrganicCard, OrganicCardBody, OrganicCardImage, OrganicCardEyebrow, OrganicCardTitle, OrganicCardDescription, OrganicCardBand, OrganicCardFooter, OrganicCardFooterLabel, OrganicCardFooterIcon } from './cult-ui/items/organic-card'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#fee1ba"/><stop offset="1" stop-color="#ffa788"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#ffeed1"/><path fill="#ee8062" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#c15453" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#562c42" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <OrganicCard
    style="width: min(100%, 352px)"
    background-color="light-dark(#f6f0e9,#302a27)"
    href="#/organic-card-small"
  >
    <OrganicCardBody
      ><OrganicCardImage :src="art" alt="Layered hills under an apricot sky" /><OrganicCardEyebrow
        >Field notes · 06</OrganicCardEyebrow
      ><OrganicCardTitle>Chasing the last light</OrganicCardTitle
      ><OrganicCardDescription
        >A slow walk through the valley at dusk.</OrganicCardDescription
      ></OrganicCardBody
    >
    <OrganicCardBand /><OrganicCardFooter
      ><OrganicCardFooterLabel>View compact card</OrganicCardFooterLabel><OrganicCardFooterIcon
    /></OrganicCardFooter>
  </OrganicCard>
</template>
```

## Component source · `organic-card.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { type Slot, type SlotsType, h, defineComponent } from 'vue'
import { ArrowUpRight } from '@lucide/vue'
import { part } from '../shared/primitive'
export const OrganicCard = defineComponent({
  name: 'OrganicCard',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { backgroundColor: String, href: String },
  setup(p, { slots }) {
    return () =>
      h(
        p.href ? 'a' : 'article',
        {
          class: 'cu-organic-card',
          style: { '--organic-bg': p.backgroundColor || 'var(--cu-surface)' },
          href: p.href,
        },
        slots.default?.(),
      )
  },
})
export const OrganicCardBody = part('OrganicCardBody', 'div', 'cu-organic-body')
export const OrganicCardEyebrow = part('OrganicCardEyebrow', 'p', 'cu-organic-eyebrow')
export const OrganicCardTitle = part('OrganicCardTitle', 'h3', 'cu-organic-title')
export const OrganicCardDescription = part('OrganicCardDescription', 'p', 'cu-organic-desc')
export const OrganicCardFooter = part('OrganicCardFooter', 'div', 'cu-organic-footer')
export const OrganicCardImage = part('OrganicCardImage', 'img', 'cu-organic-img', {
  loading: 'lazy',
  alt: '',
})
export const OrganicCardBand = defineComponent({
  name: 'OrganicCardBand',
  setup() {
    return () =>
      h(
        'svg',
        {
          class: 'cu-organic-band',
          viewBox: '0 0 670 111',
          preserveAspectRatio: 'none',
          'aria-hidden': true,
        },
        [
          h('path', {
            fill: 'currentColor',
            d: 'M670 0H0V91C0 102.046 8.9543 111 20 111H518.641C526.216 111 533.14 106.721 536.529 99.9469L570.988 31.0531C574.377 24.2789 581.301 20 588.875 20H650C661.046 20 670 11.0457 670 0Z',
          }),
        ],
      )
  },
})
export const OrganicCardFooterLabel = defineComponent({
  name: 'OrganicCardFooterLabel',
  slots: Object as SlotsType<{ default?: Slot }>,
  setup(_, { slots }) {
    return () => h('p', { class: 'cu-organic-label' }, slots.default?.() ?? 'Read more')
  },
})
export const OrganicCardFooterIcon = defineComponent({
  name: 'OrganicCardFooterIcon',
  slots: Object as SlotsType<{ default?: Slot }>,
  setup(_, { slots }) {
    return () =>
      h('div', { class: 'cu-organic-foot-icon' }, slots.default?.() ?? h(ArrowUpRight, { size: 20 }))
  },
})
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
