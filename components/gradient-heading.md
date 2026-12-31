# Gradient Heading · Cult UI Vue

Compare two bold headline gradients at the same size and weight.

Install gradient-heading.json to use the component in your own layout. Choose Include demo (gradient-heading-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/gradient-heading/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/gradient-heading.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/gradient-heading-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/gradient-heading.json
```

`src/cult-ui/items/gradient-heading.ts`

Vite · `src/App.vue`

```ts
import { GradientHeading } from './cult-ui/items/gradient-heading'
```

```vue
<script setup lang="ts">
import { GradientHeading } from './cult-ui/items/gradient-heading'
</script>
<template>
  <div style="text-align: center; display: grid; gap: 6px">
    <GradientHeading size="xl" weight="bold">Dream big.</GradientHeading
    ><GradientHeading size="xl" weight="bold" variant="pink">Ship small.</GradientHeading>
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { GradientHeading } from '~~/src/cult-ui/items/gradient-heading'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/gradient-heading`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { GradientHeading } from 'cult-ui-vue/gradient-heading'
import 'cult-ui-vue/styles/gradient-heading.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/gradient-heading.css'
import { GradientHeading } from 'cult-ui-vue/gradient-heading'
</script>
<template>
  <div style="text-align: center; display: grid; gap: 6px">
    <GradientHeading size="xl" weight="bold">Dream big.</GradientHeading
    ><GradientHeading size="xl" weight="bold" variant="pink">Ship small.</GradientHeading>
  </div>
</template>
```

### Source with demo

`Vue ^3.5.22` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/gradient-heading-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./gradient-heading-demo.json
```

`src/cult-ui/examples/gradient-heading.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import GradientHeadingDemo from './cult-ui/examples/gradient-heading.vue'
</script>

<template>
  <GradientHeadingDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import GradientHeadingDemo from '~~/src/cult-ui/examples/gradient-heading.vue'
</script>

<template>
  <GradientHeadingDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `GradientHeading`
- `size?: Size`
- `weight?: Weight`
- `variant?: Variant`
- `as?: string`
- `asChild?: boolean`
- `className?: string`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { GradientHeading } from './cult-ui/items/gradient-heading'
</script>
<template>
  <div style="text-align: center; display: grid; gap: 6px">
    <GradientHeading size="xl" weight="bold">Dream big.</GradientHeading
    ><GradientHeading size="xl" weight="bold" variant="pink">Ship small.</GradientHeading>
  </div>
</template>
```

## Component source · `gradient-heading.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export { headingVariants } from '../shared/headings'
</script>
<script setup lang="ts">
import { Primitive } from 'reka-ui'
import { headingVariants, type HeadingOptions } from '../shared/headings'
withDefaults(defineProps<HeadingOptions & { as?: string; asChild?: boolean; className?: string }>(), {
  as: 'h3',
})
</script>
<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :class="[headingVariants({ size, weight, variant }), className]"
    ><slot
  /></Primitive>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
