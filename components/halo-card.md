# Halo Card · Cult UI Vue

Refresh a sample production report and save it from a card with a frosted border.

Install halo-card.json to use the component in your own layout. Choose Include demo (halo-card-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/halo-card/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/halo-card.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/halo-card-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-card.json
```

`src/cult-ui/items/halo-card.ts`

Vite · `src/App.vue`

```ts
import { HaloCard } from './cult-ui/items/halo-card'
```

```vue
<script setup lang="ts">
import {
  HaloCard,
  HaloCardHeader,
  HaloCardTitle,
  HaloCardContent,
} from './cult-ui/items/halo-card'
</script>

<template>
  <HaloCard>
    <HaloCardHeader><HaloCardTitle>Production</HaloCardTitle></HaloCardHeader>
    <HaloCardContent>All systems online</HaloCardContent>
  </HaloCard>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloCard } from '~~/src/cult-ui/items/halo-card'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-card`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloCard } from 'cult-ui-vue/halo-card'
import 'cult-ui-vue/styles/halo-card.css'
```

```vue
<script setup lang="ts">
import {
  HaloCard,
  HaloCardHeader,
  HaloCardTitle,
  HaloCardContent,
} from 'cult-ui-vue/halo-card'
import 'cult-ui-vue/styles/halo-card.css'
</script>

<template>
  <HaloCard>
    <HaloCardHeader><HaloCardTitle>Production</HaloCardTitle></HaloCardHeader>
    <HaloCardContent>All systems online</HaloCardContent>
  </HaloCard>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-card-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./halo-card-demo.json
```

`src/cult-ui/examples/halo-card.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloCardDemo from './cult-ui/examples/halo-card.vue'
</script>

<template>
  <HaloCardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloCardDemo from '~~/src/cult-ui/examples/halo-card.vue'
</script>

<template>
  <HaloCardDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloCard`
- `translucent?: boolean`
- `interactive?: boolean`
- `padding?: string`
- `#default`

### `HaloCardHeader`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloCardTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloCardDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloCardAction`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloCardContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloCardFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloCardButton`
- `size?: string`
- `variant?: string`
- `#default`

### `HaloCardPolished`
- `translucent?: boolean`
- `interactive?: boolean`
- `padding?: string`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { HaloCard, HaloCardHeader, HaloCardTitle, HaloCardAction, HaloCardDescription, HaloCardContent, HaloCardFooter, HaloCardButton } from './cult-ui/items/halo-card'
import { ref } from 'vue'
import { Cloud } from '@lucide/vue'
const saved = ref(false),
  heights = ref(
    Array.from({ length: 34 }, (_, i) =>
      Math.round(57 + 20 * Math.sin(i * 0.6) + 19 * Math.sin(i * 2)),
    ),
  )
function refresh() {
  heights.value = heights.value.slice(6).concat(heights.value.slice(0, 6))
}
</script>
<template>
  <HaloCard style="width: min(100%, 344px)">
    <HaloCardHeader
      ><HaloCardTitle>Production</HaloCardTitle><HaloCardAction><Cloud :size="19" /></HaloCardAction
      ><HaloCardDescription>Paris · eu-west-3</HaloCardDescription></HaloCardHeader
    >
    <HaloCardContent
      ><div style="display: flex; gap: 3px; align-items: end; height: 55px">
        <span
          v-for="(h, i) in heights"
          :key="i"
          :style="{
            flex: 1,
            borderRadius: '5px',
            background: i < 27 ? '#41be9a' : '#9ca5ed',
            height: h + '%',
          }"
        /></div
    ></HaloCardContent>
    <HaloCardFooter
      ><HaloCardButton variant="secondary" @click="refresh">Refresh</HaloCardButton
      ><HaloCardButton @click="saved = !saved">{{
        saved ? 'Saved' : 'Save report'
      }}</HaloCardButton></HaloCardFooter
    >
  </HaloCard>
</template>
```

## Component source · `halo-card.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { withNativeAttrs } from '../shared/native-attrs'
import { type Slot, type SlotsType, defineComponent, h, mergeProps } from 'vue'
import { part } from '../shared/primitive'
export const HaloCard = withNativeAttrs(
  'div',
  defineComponent({
    name: 'HaloCard',
    slots: Object as SlotsType<{ default?: Slot }>,
    props: {
      translucent: { type: Boolean, default: true },
      interactive: { type: Boolean, default: true },
      padding: { type: String, default: 'md' },
    },
    setup(p, { slots }) {
      const track = (e: PointerEvent) => {
        if (!p.interactive) return
        const el = e.currentTarget as HTMLElement,
          r = el.getBoundingClientRect()
        el.style.setProperty(
          '--cu-halo-position',
          e.clientX - r.left + 'px ' + (e.clientY - r.top) + 'px',
        )
      }
      return () =>
        h(
          'div',
          {
            class: 'cu-halo-card cu-surface',
            'data-interactive': p.interactive,
            'data-translucent': p.translucent,
            'data-padding': p.padding,
            onPointermove: track,
          },
          slots.default?.(),
        )
    },
  }),
)
export const HaloCardPolished = HaloCard
export const HaloCardHeader = part('HaloCardHeader', 'header', 'cu-card-header')
export const HaloCardTitle = part('HaloCardTitle', 'h3', 'cu-card-title')
export const HaloCardDescription = part('HaloCardDescription', 'p', 'cu-card-description')
export const HaloCardContent = part('HaloCardContent', 'div', 'cu-card-content')
export const HaloCardFooter = part('HaloCardFooter', 'footer', 'cu-card-footer')
export const HaloCardAction = part('HaloCardAction', 'div', 'cu-card-action')
export const HaloCardButton = withNativeAttrs(
  'button',
  defineComponent({
    name: 'HaloCardButton',
    slots: Object as SlotsType<{ default?: Slot }>,
    inheritAttrs: false,
    props: { variant: String, size: String },
    setup(p, { attrs, slots }) {
      return () =>
        h(
          'button',
          mergeProps(
            {
              type: 'button',
              class: [
                'cu-action',
                { 'cu-subtle': p.variant === 'secondary', 'cu-icon-btn': p.size === 'icon' },
              ],
            },
            attrs,
          ),
          slots.default?.(),
        )
    },
  }),
)
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
