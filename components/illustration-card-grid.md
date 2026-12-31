# Illustration Card Grid · Cult UI Vue

Combine gateway diagrams and feature cards to explain model access, routing and failover.

Install illustration-card-grid.json to use the component in your own layout. Choose Include demo (illustration-card-grid-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/illustration-card-grid/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/illustration-card-grid.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/illustration-card-grid-demo.json)

## Installation and dependencies

For source installs in Vite, add jsx() to the plugins in vite.config.ts. Keep your existing settings.

```sh
npm install -D @vitejs/plugin-vue-jsx
```

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'

export default defineConfig({ plugins: [vue(), jsx()] })
```

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/illustration-card-grid.json
```

`src/cult-ui/items/illustration-card-grid.ts`

Vite · `src/App.vue`

```ts
import { IllustrationCardGrid } from './cult-ui/items/illustration-card-grid'
```

```vue
<script setup lang="ts">
import { IllustrationCardGrid } from './cult-ui/items/illustration-card-grid'
</script>
<template>
  <IllustrationCardGrid />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { IllustrationCardGrid } from '~~/src/cult-ui/items/illustration-card-grid'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/illustration-card-grid`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { IllustrationCardGrid } from 'cult-ui-vue/illustration-card-grid'
import 'cult-ui-vue/styles/illustration-card-grid.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/illustration-card-grid.css'
import { IllustrationCardGrid } from 'cult-ui-vue/illustration-card-grid'
</script>
<template>
  <IllustrationCardGrid />
</template>
```

### Source with demo

`Vue ^3.5.22` · `clsx@2.1.1`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/illustration-card-grid-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./illustration-card-grid-demo.json
```

`src/cult-ui/examples/illustration-card-grid.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import IllustrationCardGridDemo from './cult-ui/examples/illustration-card-grid.vue'
</script>

<template>
  <IllustrationCardGridDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import IllustrationCardGridDemo from '~~/src/cult-ui/examples/illustration-card-grid.vue'
</script>

<template>
  <IllustrationCardGridDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `IllustrationCardGrid`
- `items?: IllustrationCardGridItem[]`
- `className?: string`
- `contentClassName?: string`
- `cardClassName?: string`
- `descriptionClassName?: string`
- `titleClassName?: string`
- `illustrationClassName?: string`
- `#title { item, index }`
- `#description { item, index }`
- `#illustration { item, index }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { IllustrationCardGrid } from './cult-ui/items/illustration-card-grid'
</script>
<template>
  <IllustrationCardGrid />
</template>
```

## Component source · `illustration-card-grid.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import {
  type Slot,
  type SlotsType,
  defineComponent,
  h,
  isVNode,
  cloneVNode,
  type VNodeChild,
  type Component,
  type PropType,
} from 'vue'
import { GatewayEndpoint } from './gateway-endpoint-illustration'
import { GatewayOverhead } from './gateway-svg-illustration'
import { GatewayRouting } from './gateway-route-illustration'
export interface IllustrationCardGridItem {
  id?: string
  title: VNodeChild
  description: VNodeChild
  illustration: Component | VNodeChild
  className?: string
  contentClassName?: string
  titleClassName?: string
  descriptionClassName?: string
  illustrationClassName?: string
}
export const DEFAULT_ILLUSTRATION_CARD_GRID_ITEMS: IllustrationCardGridItem[] = [
  {
    id: 'gateway-endpoint',
    title: 'One API key, hundreds of models',
    description:
      'Unified billing and observability across your entire AI stack, with text, image, and video models.',
    illustration: GatewayEndpoint,
  },
  {
    id: 'gateway-overhead',
    title: 'Built-in failovers, better uptime',
    description:
      'Automatic fallbacks during provider outages so your app stays up even when a model goes down.',
    illustration: GatewayOverhead,
  },
  {
    id: 'gateway-routing',
    title: 'No markup, just list price',
    description: 'Pay exactly what providers charge with no platform fees.',
    illustration: GatewayRouting,
  },
]
function illustration(value: IllustrationCardGridItem['illustration']): VNodeChild {
  if (isVNode(value)) return cloneVNode(value)
  if (typeof value === 'function' || (value && typeof value === 'object' && !Array.isArray(value)))
    return h(value as Component)
  return value
}
export const IllustrationCardGrid = defineComponent({
  name: 'IllustrationCardGrid',
  slots: Object as SlotsType<{
    title?: Slot<{ item: IllustrationCardGridItem; index: number }>
    description?: Slot<{ item: IllustrationCardGridItem; index: number }>
    illustration?: Slot<{ item: IllustrationCardGridItem; index: number }>
  }>,
  props: {
    items: {
      type: Array as PropType<IllustrationCardGridItem[]>,
      default: () => DEFAULT_ILLUSTRATION_CARD_GRID_ITEMS,
    },
    className: String,
    cardClassName: String,
    contentClassName: String,
    titleClassName: String,
    descriptionClassName: String,
    illustrationClassName: String,
  },
  setup(p, { slots }) {
    return () =>
      h(
        'section',
        { class: ['cu-illustration-grid', p.className] },
        p.items.map((item, index) =>
          h('article', { key: item.id ?? index, class: [p.cardClassName, item.className] }, [
            h('div', { class: ['cu-illustration-body', p.contentClassName, item.contentClassName] }, [
              h(
                'h3',
                { class: [p.titleClassName, item.titleClassName] },
                slots.title?.({ item, index }) ?? [item.title],
              ),
              h(
                'p',
                { class: [p.descriptionClassName, item.descriptionClassName] },
                slots.description?.({ item, index }) ?? [item.description],
              ),
            ]),
            h(
              'div',
              { class: ['cu-illustration-foot', p.illustrationClassName, item.illustrationClassName] },
              slots.illustration?.({ item, index }) ?? [illustration(item.illustration)],
            ),
          ]),
        ),
      )
  },
})
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
