# Fractal Grid · Cult UI Vue

Watch blue dots and mint highlights form ripples behind a heading.

Install bg-animated-fractal-dot-grid.json to use the component in your own layout. Choose Include demo (bg-animated-fractal-dot-grid-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/bg-animated-fractal-dot-grid/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/bg-animated-fractal-dot-grid.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/bg-animated-fractal-dot-grid-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-animated-fractal-dot-grid.json
```

`src/cult-ui/items/bg-animated-fractal-dot-grid.ts`

Vite · `src/App.vue`

```ts
import { FractalDotGrid } from './cult-ui/items/bg-animated-fractal-dot-grid'
```

```vue
<script setup lang="ts">
import { FractalDotGrid } from './cult-ui/items/bg-animated-fractal-dot-grid'
</script>
<template>
  <div class="cu-fx-scene" style="background: #111626">
    <FractalDotGrid
      dot-color="#96b8ff"
      glow-color="#2ae9be"
      :wave-intensity="46"
      :dot-spacing="15"
      :dot-opacity="0.62"
    /><strong style="color: white">Ripple</strong>
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { FractalDotGrid } from '~~/src/cult-ui/items/bg-animated-fractal-dot-grid'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/bg-animated-fractal-dot-grid`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { FractalDotGrid } from 'cult-ui-vue/bg-animated-fractal-dot-grid'
import 'cult-ui-vue/styles/bg-animated-fractal-dot-grid.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/bg-animated-fractal-dot-grid.css'
import { FractalDotGrid } from 'cult-ui-vue/bg-animated-fractal-dot-grid'
</script>
<template>
  <div class="cu-fx-scene" style="background: #111626">
    <FractalDotGrid
      dot-color="#96b8ff"
      glow-color="#2ae9be"
      :wave-intensity="46"
      :dot-spacing="15"
      :dot-opacity="0.62"
    /><strong style="color: white">Ripple</strong>
  </div>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-animated-fractal-dot-grid-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./bg-animated-fractal-dot-grid-demo.json
```

`src/cult-ui/examples/bg-animated-fractal-dot-grid.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import FractalDotGridDemo from './cult-ui/examples/bg-animated-fractal-dot-grid.vue'
</script>

<template>
  <FractalDotGridDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import FractalDotGridDemo from '~~/src/cult-ui/examples/bg-animated-fractal-dot-grid.vue'
</script>

<template>
  <FractalDotGridDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `FractalDotGrid`
- `dotSize?: number`
- `dotSpacing?: number`
- `dotOpacity?: number`
- `gradientAnimationDuration?: number`
- `mouseTrackingStiffness?: number`
- `mouseTrackingDamping?: number`
- `waveIntensity?: number`
- `waveRadius?: number`
- `gradients?: GradientType[]`
- `dotColor?: string`
- `glowColor?: string`
- `enableNoise?: boolean`
- `noiseOpacity?: number`
- `enableMouseGlow?: boolean`
- `initialPerformance?: "medium" | "low" | "high"`
- `enableGradient?: boolean`
- `className?: string`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { FractalDotGrid } from './cult-ui/items/bg-animated-fractal-dot-grid'
</script>
<template>
  <div class="cu-fx-scene" style="background: #111626">
    <FractalDotGrid
      dot-color="#96b8ff"
      glow-color="#2ae9be"
      :wave-intensity="46"
      :dot-spacing="15"
      :dot-opacity="0.62"
    /><strong style="color: white">Ripple</strong>
  </div>
</template>
```

## Component source · `bg-animated-fractal-dot-grid.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import CanvasFractalGrid from './canvas-fractal-grid.vue'
import type { FractalGridProps } from '../shared/fractal'
const props = withDefaults(defineProps<FractalGridProps>(), {
  enableNoise: true,
  enableMouseGlow: true,
})
</script>
<template><CanvasFractalGrid v-bind="props" :enable-gradient="false" /></template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
