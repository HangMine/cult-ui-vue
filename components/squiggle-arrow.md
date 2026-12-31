# Squiggle Arrow · Cult UI Vue

Compare three hand-drawn arrow styles and see how to reverse the direction of a curve.

Install squiggle-arrow.json to use the component in your own layout. Choose Include demo (squiggle-arrow-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/squiggle-arrow/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/squiggle-arrow.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/squiggle-arrow-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/squiggle-arrow.json
```

`src/cult-ui/items/squiggle-arrow.ts`

Vite · `src/App.vue`

```ts
import { SquigglyArrow } from './cult-ui/items/squiggle-arrow'
```

```vue
<script setup lang="ts">
import { SquigglyArrow } from './cult-ui/items/squiggle-arrow'
</script>
<template>
  <div style="display: grid; justify-items: center">
    <SquigglyArrow variant="smooth" :height="65" /><SquigglyArrow
      variant="bouncy"
      :height="65"
      direction="left"
      style="color: #08a479"
    /><SquigglyArrow variant="wavy" :height="65" />
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { SquigglyArrow } from '~~/src/cult-ui/items/squiggle-arrow'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/squiggle-arrow`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { SquigglyArrow } from 'cult-ui-vue/squiggle-arrow'
import 'cult-ui-vue/styles/squiggle-arrow.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/squiggle-arrow.css'
import { SquigglyArrow } from 'cult-ui-vue/squiggle-arrow'
</script>
<template>
  <div style="display: grid; justify-items: center">
    <SquigglyArrow variant="smooth" :height="65" /><SquigglyArrow
      variant="bouncy"
      :height="65"
      direction="left"
      style="color: #08a479"
    /><SquigglyArrow variant="wavy" :height="65" />
  </div>
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/squiggle-arrow-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./squiggle-arrow-demo.json
```

`src/cult-ui/examples/squiggle-arrow.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import SquigglyArrowDemo from './cult-ui/examples/squiggle-arrow.vue'
</script>

<template>
  <SquigglyArrowDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import SquigglyArrowDemo from '~~/src/cult-ui/examples/squiggle-arrow.vue'
</script>

<template>
  <SquigglyArrowDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `SquigglyArrow`
- `width?: number`
- `height?: number`
- `strokeWidth?: number`
- `className?: string`
- `direction?: "right" | "left" | "down" | "up"`
- `variant?: "wavy" | "bouncy" | "smooth"`

### `SquiggleArrow`
- `width?: number`
- `height?: number`
- `strokeWidth?: number`
- `className?: string`
- `direction?: "right" | "left" | "down" | "up"`
- `variant?: "wavy" | "bouncy" | "smooth"`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { SquigglyArrow } from './cult-ui/items/squiggle-arrow'
</script>
<template>
  <div style="display: grid; justify-items: center">
    <SquigglyArrow variant="smooth" :height="65" /><SquigglyArrow
      variant="bouncy"
      :height="65"
      direction="left"
      style="color: #08a479"
    /><SquigglyArrow variant="wavy" :height="65" />
  </div>
</template>
```

## Component source · `squiggle-arrow.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { paths, rotations } from '../shared/arrow'
withDefaults(
  defineProps<{
    width?: number
    height?: number
    strokeWidth?: number
    className?: string
    direction?: keyof typeof rotations
    variant?: keyof typeof paths
  }>(),
  { width: 200, height: 100, strokeWidth: 2.5, direction: 'right', variant: 'wavy' },
)
</script>
<template>
  <svg
    :width="width"
    :height="height"
    :viewBox="direction === 'up' || direction === 'down' ? '40 -45 120 220' : '-10 -10 220 120'"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    :class="className"
    role="img"
    aria-label="Squiggly arrow"
  >
    <g
      :transform="rotations[direction]"
      stroke="currentColor"
      :stroke-width="strokeWidth"
      stroke-linecap="round"
    >
      <path :d="paths[variant].body" />
      <path :d="paths[variant].head" />
    </g>
  </svg>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
