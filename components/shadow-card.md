# Shadow Card · Cult UI Vue

Layer a pixel gradient, soft glow and vertical type on an archive cover.

Install shadow-card.json to use the component in your own layout. Choose Include demo (shadow-card-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/shadow-card/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/shadow-card.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/shadow-card-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/shadow-card.json
```

`src/cult-ui/items/shadow-card.ts`

Vite · `src/App.vue`

```ts
import { ShadowCard } from './cult-ui/items/shadow-card'
```

```vue
<script setup lang="ts">
import { ShadowCard, ShadowCardBackdrop, ShadowCardGlow, ShadowCardPixelGradient, ShadowCardVerticalText, ShadowCardFooter, ShadowCardBevel } from './cult-ui/items/shadow-card'
</script>
<template>
  <ShadowCard style="width: 224px; height: 288px">
    <ShadowCardBackdrop><ShadowCardPixelGradient /></ShadowCardBackdrop>
    <ShadowCardGlow />
    <ShadowCardVerticalText>Gradient studies</ShadowCardVerticalText>
    <div
      style="
        position: relative;
        padding: 20px;
        font-size: 62px;
        letter-spacing: -0.09em;
        font-weight: 600;
        line-height: 1;
      "
    >
      06
    </div>
    <ShadowCardFooter>DESIGN ARCHIVE · 24</ShadowCardFooter><ShadowCardBevel />
  </ShadowCard>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { ShadowCard } from '~~/src/cult-ui/items/shadow-card'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/shadow-card`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { ShadowCard } from 'cult-ui-vue/shadow-card'
import 'cult-ui-vue/styles/shadow-card.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/shadow-card.css'
import { ShadowCard, ShadowCardBackdrop, ShadowCardGlow, ShadowCardPixelGradient, ShadowCardVerticalText, ShadowCardFooter, ShadowCardBevel } from 'cult-ui-vue/shadow-card'
</script>
<template>
  <ShadowCard style="width: 224px; height: 288px">
    <ShadowCardBackdrop><ShadowCardPixelGradient /></ShadowCardBackdrop>
    <ShadowCardGlow />
    <ShadowCardVerticalText>Gradient studies</ShadowCardVerticalText>
    <div
      style="
        position: relative;
        padding: 20px;
        font-size: 62px;
        letter-spacing: -0.09em;
        font-weight: 600;
        line-height: 1;
      "
    >
      06
    </div>
    <ShadowCardFooter>DESIGN ARCHIVE · 24</ShadowCardFooter><ShadowCardBevel />
  </ShadowCard>
</template>
```

### Source with demo

`Vue ^3.5.22` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/shadow-card-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./shadow-card-demo.json
```

`src/cult-ui/examples/shadow-card.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import ShadowCardDemo from './cult-ui/examples/shadow-card.vue'
</script>

<template>
  <ShadowCardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import ShadowCardDemo from '~~/src/cult-ui/examples/shadow-card.vue'
</script>

<template>
  <ShadowCardDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `ShadowCard`
- `asChild?: boolean`

### `ShadowCardBackdrop`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `ShadowCardBevel`
- `barClassName?: string`

### `ShadowCardFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `ShadowCardGlow`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `ShadowCardPixelGradient`
- `colors?: string[][]`

### `ShadowCardVerticalText`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { ShadowCard, ShadowCardBackdrop, ShadowCardGlow, ShadowCardPixelGradient, ShadowCardVerticalText, ShadowCardFooter, ShadowCardBevel } from './cult-ui/items/shadow-card'
</script>
<template>
  <ShadowCard style="width: 224px; height: 288px">
    <ShadowCardBackdrop><ShadowCardPixelGradient /></ShadowCardBackdrop>
    <ShadowCardGlow />
    <ShadowCardVerticalText>Gradient studies</ShadowCardVerticalText>
    <div
      style="
        position: relative;
        padding: 20px;
        font-size: 62px;
        letter-spacing: -0.09em;
        font-weight: 600;
        line-height: 1;
      "
    >
      06
    </div>
    <ShadowCardFooter>DESIGN ARCHIVE · 24</ShadowCardFooter><ShadowCardBevel />
  </ShadowCard>
</template>
```

## Component source · `shadow-card.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { defineComponent, h, type PropType } from 'vue'
import { Primitive } from 'reka-ui'
import { part } from '../shared/primitive'
import { DEFAULT_SHADOW_CARD_PIXEL_COLORS } from '../shared/shadow-colors'
export const ShadowCard = defineComponent({
  name: 'ShadowCard',
  props: { asChild: Boolean },
  setup(p, { slots }) {
    return () => h(Primitive, { asChild: p.asChild, as: 'div', class: 'cu-shadow-card' }, slots)
  },
})
export const ShadowCardBackdrop = part('ShadowCardBackdrop', 'div', 'cu-shadow-backdrop')
export const ShadowCardGlow = part('ShadowCardGlow', 'div', 'cu-shadow-glow')
export const ShadowCardVerticalText = part('ShadowCardVerticalText', 'div', 'cu-shadow-text')
export const ShadowCardFooter = part('ShadowCardFooter', 'div', 'cu-shadow-footer')
export const ShadowCardBevel = defineComponent({
  name: 'ShadowCardBevel',
  props: { barClassName: String },
  setup(p) {
    return () =>
      h('div', { class: 'cu-shadow-bevel', 'aria-hidden': true }, [
        h('div', { class: p.barClassName }),
        h('div', { class: p.barClassName }),
      ])
  },
})
export const ShadowCardPixelGradient = defineComponent({
  name: 'ShadowCardPixelGradient',
  props: { colors: Array as PropType<string[][]> },
  setup(p) {
    return () =>
      h(
        'div',
        { class: 'cu-shadow-pixels', 'aria-hidden': true },
        (p.colors ?? DEFAULT_SHADOW_CARD_PIXEL_COLORS).map((row) =>
          h(
            'div',
            row.map((color) => h('span', { style: { backgroundColor: color } })),
          ),
        ),
      )
  },
})
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
