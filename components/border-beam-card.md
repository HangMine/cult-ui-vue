# Border Beam Card · Cult UI Vue

Pause and resume simulated cloud sync to see the light around the card turn on and off.

Install border-beam-card.json to use the component in your own layout. Choose Include demo (border-beam-card-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/border-beam-card/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/border-beam-card.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/border-beam-card-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/border-beam-card.json
```

`src/cult-ui/items/border-beam-card.ts`

Vite · `src/App.vue`

```ts
import { BorderBeamCard } from './cult-ui/items/border-beam-card'
```

```vue
<script setup lang="ts">
import { BorderBeamCard, BorderBeamCardHeader, BorderBeamCardTitle } from './cult-ui/items/border-beam-card'
</script>

<template>
  <BorderBeamCard active color-variant="ocean">
    <BorderBeamCardHeader>
      <BorderBeamCardTitle>Background sync</BorderBeamCardTitle>
    </BorderBeamCardHeader>
  </BorderBeamCard>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { BorderBeamCard } from '~~/src/cult-ui/items/border-beam-card'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/border-beam-card`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { BorderBeamCard } from 'cult-ui-vue/border-beam-card'
import 'cult-ui-vue/styles/border-beam-card.css'
```

```vue
<script setup lang="ts">
import { BorderBeamCard, BorderBeamCardHeader, BorderBeamCardTitle } from 'cult-ui-vue/border-beam-card'
import 'cult-ui-vue/styles/border-beam-card.css'
</script>

<template>
  <BorderBeamCard active color-variant="ocean">
    <BorderBeamCardHeader>
      <BorderBeamCardTitle>Background sync</BorderBeamCardTitle>
    </BorderBeamCardHeader>
  </BorderBeamCard>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/border-beam-card-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./border-beam-card-demo.json
```

`src/cult-ui/examples/border-beam-card.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import BorderBeamCardDemo from './cult-ui/examples/border-beam-card.vue'
</script>

<template>
  <BorderBeamCardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import BorderBeamCardDemo from '~~/src/cult-ui/examples/border-beam-card.vue'
</script>

<template>
  <BorderBeamCardDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `BorderBeamCard`
- `active?: boolean`
- `colorVariant?: "colorful" | "mono" | "ocean" | "sunset"`
- `theme?: BorderBeamTheme`
- `size?: string`
- `beamSize?: "md" | "line" | "sm" | "lg"`
- `staticColors?: boolean | string[]`
- `duration?: number`
- `borderRadius?: string | number`
- `brightness?: number`
- `saturation?: number`
- `hueRange?: number | number[]`
- `strength?: number`
- `borderBeamStyle?: CSSProperties`
- `borderBeamClassName?: string`
- `contentClassName?: string`
- `cardClassName?: string`
- `@activate (...args: any[]) => void`
- `@deactivate (...args: any[]) => void`
- `#default`

### `BorderBeamCardHeader`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `BorderBeamCardTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `BorderBeamCardDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `BorderBeamCardAction`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `BorderBeamCardContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `BorderBeamCardFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { BorderBeamCard, BorderBeamCardHeader, BorderBeamCardTitle, BorderBeamCardDescription, BorderBeamCardAction, BorderBeamCardFooter } from './cult-ui/items/border-beam-card'
import { Cloud } from '@lucide/vue'
import { ref } from 'vue'
const active = ref(true)
</script>
<template>
  <BorderBeamCard style="width: min(100%, 310px)" :active="active" color-variant="ocean"
    ><BorderBeamCardHeader
      ><BorderBeamCardTitle>Background sync</BorderBeamCardTitle
      ><BorderBeamCardAction><Cloud :size="19" /></BorderBeamCardAction
      ><BorderBeamCardDescription>{{
        active ? 'Connected to the cloud' : 'Sync is paused'
      }}</BorderBeamCardDescription></BorderBeamCardHeader
    ><BorderBeamCardFooter
      ><button class="cu-action cu-subtle" @click="active = !active">
        {{ active ? 'Pause' : 'Resume' }}
      </button></BorderBeamCardFooter
    ></BorderBeamCard
  >
</template>
```

## Component source · `border-beam-card.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { type Slot, type SlotsType, defineComponent, h } from 'vue'
import { beamProps, useBeam } from '../shared/beam'
import { part } from '../shared/primitive'
export const BorderBeamCard = defineComponent({
  name: 'BorderBeamCard',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { ...beamProps, size: String, cardClassName: String, contentClassName: String },
  emits: ['activate', 'deactivate'],
  setup(p, { emit, slots }) {
    const beam = useBeam(p, emit, 'md')
    return () =>
      h(
        'div',
        {
          ...beam.host(),
          'data-size': p.size,
          class: ['cu-beam cu-beam-card cu-surface', p.cardClassName, p.borderBeamClassName],
        },
        [h('div', { class: ['cu-beam-body', p.contentClassName] }, slots.default?.()), beam.overlay()],
      )
  },
})
export const BorderBeamCardHeader = part('BorderBeamCardHeader', 'header', 'cu-card-header')
export const BorderBeamCardTitle = part('BorderBeamCardTitle', 'h3', 'cu-card-title')
export const BorderBeamCardAction = part('BorderBeamCardAction', 'div', 'cu-card-action')
export const BorderBeamCardDescription = part('BorderBeamCardDescription', 'p', 'cu-card-description')
export const BorderBeamCardContent = part('BorderBeamCardContent', 'div', 'cu-card-content')
export const BorderBeamCardFooter = part('BorderBeamCardFooter', 'footer', 'cu-card-footer')
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
