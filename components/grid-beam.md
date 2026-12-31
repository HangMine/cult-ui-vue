# Grid Beam · Cult UI Vue

Switch the light on and off and try different palettes on a four-by-five grid.

Install grid-beam.json to use the component in your own layout. Choose Include demo (grid-beam-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/grid-beam/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/grid-beam.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/grid-beam-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/grid-beam.json
```

`src/cult-ui/items/grid-beam.ts`

Vite · `src/App.vue`

```ts
import { GridBeam } from './cult-ui/items/grid-beam'
```

```vue
<script setup lang="ts">
import { GridBeam } from './cult-ui/items/grid-beam'
</script>

<template>
  <GridBeam active color-variant="ocean" :rows="4" :cols="5"
    style="width: min(100%, 480px); background: #0b0c10; color: white">
    <div style="padding: 72px; text-align: center">Grid beam</div>
  </GridBeam>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { GridBeam } from '~~/src/cult-ui/items/grid-beam'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/grid-beam`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { GridBeam } from 'cult-ui-vue/grid-beam'
import 'cult-ui-vue/styles/grid-beam.css'
```

```vue
<script setup lang="ts">
import { GridBeam } from 'cult-ui-vue/grid-beam'
import 'cult-ui-vue/styles/grid-beam.css'
</script>

<template>
  <GridBeam active color-variant="ocean" :rows="4" :cols="5"
    style="width: min(100%, 480px); background: #0b0c10; color: white">
    <div style="padding: 72px; text-align: center">Grid beam</div>
  </GridBeam>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/grid-beam-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./grid-beam-demo.json
```

`src/cult-ui/examples/grid-beam.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import GridBeamDemo from './cult-ui/examples/grid-beam.vue'
</script>

<template>
  <GridBeamDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import GridBeamDemo from '~~/src/cult-ui/examples/grid-beam.vue'
</script>

<template>
  <GridBeamDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `GridBeam`
- `rows?: number`
- `cols?: number`
- `colorVariant?: "colorful" | "mono" | "ocean" | "sunset"`
- `theme?: GridBeamThemeProp`
- `active?: boolean`
- `duration?: number`
- `strength?: number`
- `breathe?: boolean`
- `borderRadius?: number`
- `className?: string`
- `dividerStroke?: string`
- `#default`

### `GridBeamCanvas`
- `borderRadius?: number`
- `canvasRef?: ((el: HTMLCanvasElement | null) => void)`

### `GridBeamDividers`
- `cols?: number`
- `rows?: number`
- `dividerStroke?: string`

### `GridBeamContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { GridBeam } from './cult-ui/items/grid-beam'
import { ref } from 'vue'
const palettes = ['colorful', 'mono', 'ocean', 'sunset'] as const
const palette = ref<(typeof palettes)[number]>('colorful'),
  active = ref(true)
</script>
<template>
  <div style="width: min(100%, 660px); display: grid; gap: 14px; justify-items: center">
    <GridBeam
      :border-radius="18"
      :strength="1.6"
      :active="active"
      :color-variant="palette"
      :rows="4"
      :cols="5"
      divider-stroke="#292d34"
      style="width: 100%; background: #0b0c10; color: white"
    >
      <div style="height: 290px; display: grid; place-items: center">
        <button
          class="cu-action"
          style="
            background: #111118;
            border: 1px solid #ffffff47;
            color: white;
            box-shadow: 0 0 27px #0009;
          "
          @click="active = !active"
        >
          {{ active ? 'Turn off' : 'Turn on' }}
        </button>
      </div>
    </GridBeam>
    <select class="cu-action cu-subtle" v-model="palette" aria-label="Palette">
      <option v-for="name in palettes" :key="name">{{ name }}</option>
    </select>
  </div>
</template>
```

## Component source · `grid-beam.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export { GridBeamCanvas, GridBeamDividers, GridBeamContent, useGridBeam } from '../shared/gridBeam'
export { PALETTES, resolveGridBeamPalette } from '../shared/beams'
</script>
<script setup lang="ts">
import { GridBeamDividers, GridBeamContent, useGridBeam } from '../shared/gridBeam'
import type { UseGridBeamOptions } from '../shared/beams'
const p = withDefaults(
  defineProps<
    UseGridBeamOptions & { borderRadius?: number; className?: string; dividerStroke?: string }
  >(),
  { active: true, breathe: true, theme: 'dark', duration: 3, colorVariant: 'colorful', strength: 1 },
)
const { rows: r, cols: c, canvasRef } = useGridBeam(p)
</script>
<template>
  <div
    class="cu-grid-beam"
    :class="className"
    :style="{ borderRadius: borderRadius + 'px' }"
    data-slot="grid-beam"
  >
    <GridBeamDividers :divider-stroke="dividerStroke" :rows="r" :cols="c" />
    <canvas ref="canvasRef" class="cu-artboard" aria-hidden="true" />
    <GridBeamContent><slot /></GridBeamContent>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
