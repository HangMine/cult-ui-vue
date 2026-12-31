# AI Blob Warp · Cult UI Vue

Switch color palettes on a fluid shader avatar and see how the colors blend as it moves.

Install ai-blob-warp.json to use the component in your own layout. Choose Include demo (ai-blob-warp-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/ai-blob-warp/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/ai-blob-warp.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/ai-blob-warp-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/ai-blob-warp.json
```

`src/cult-ui/items/ai-blob-warp.ts`

Vite · `src/App.vue`

```ts
import { AiBlobWarpAvatar } from './cult-ui/items/ai-blob-warp'
```

```vue
<script setup lang="ts">
import { AiBlobWarpAvatar } from './cult-ui/items/ai-blob-warp'
</script>

<template>
  <AiBlobWarpAvatar :size="120" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { AiBlobWarpAvatar } from '~~/src/cult-ui/items/ai-blob-warp'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/ai-blob-warp`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { AiBlobWarpAvatar } from 'cult-ui-vue/ai-blob-warp'
import 'cult-ui-vue/styles/ai-blob-warp.css'
```

```vue
<script setup lang="ts">
import { AiBlobWarpAvatar } from 'cult-ui-vue/ai-blob-warp'
import 'cult-ui-vue/styles/ai-blob-warp.css'
</script>

<template>
  <AiBlobWarpAvatar :size="120" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@paper-design/shaders@0.0.84`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/ai-blob-warp-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./ai-blob-warp-demo.json
```

`src/cult-ui/examples/ai-blob-warp.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import AiBlobWarpAvatarDemo from './cult-ui/examples/ai-blob-warp.vue'
</script>

<template>
  <AiBlobWarpAvatarDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import AiBlobWarpAvatarDemo from '~~/src/cult-ui/examples/ai-blob-warp.vue'
</script>

<template>
  <AiBlobWarpAvatarDemo />
</template>
```

These demos provide UI and local interactions. Connect your own services in the host app.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `AiBlobWarpAvatar`
- `warpProps?: (WarpParams & { width?: number; height?: number; className?: string; })`
- `pulseDurationSec?: number`
- `size?: string | number`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { AiBlobWarpAvatar } from './cult-ui/items/ai-blob-warp'
import { ref } from 'vue'
const colors = [
  ['#ff0080', '#7928ca', '#00d4ff', '#0070f3'],
  ['#ffb35b', '#f22468', '#b215ce'],
  ['#76ff92', '#037f65', '#00f7fe', '#0f93fa'],
]
const current = ref(0)
</script>
<template>
  <div style="display: grid; place-items: center; gap: 20px">
    <AiBlobWarpAvatar :size="120" :warp-props="{ colors: colors[current], speed: 1.4 }" />
    <div class="cu-inline">
      <button
        v-for="(palette, i) in colors"
        :key="i"
        type="button"
        :aria-label="'Palette ' + (i + 1)"
        :aria-pressed="current === i"
        @click="current = i"
        :style="{
          width: '27px',
          height: '27px',
          borderRadius: '50%',
          border: '2px solid white',
          background: 'linear-gradient(140deg,' + palette.join(',') + ')',
          boxShadow: current === i ? '0 0 0 1.5px currentColor' : '0 1px 4px #0002',
          cursor: 'pointer',
        }"
      />
    </div>
  </div>
</template>
```

## Component source · `ai-blob-warp.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { computed } from 'vue'
import { warpFragmentShader, WarpPatterns, type WarpParams } from '@paper-design/shaders'
import ShaderLayer from '../shared/ShaderLayer.vue'
import { sizing, colorList } from '../shared/shader'
const p = withDefaults(
  defineProps<{
    warpProps?: WarpParams & { width?: number; height?: number; className?: string }
    pulseDurationSec?: number
    size?: number | string
  }>(),
  { pulseDurationSec: 5.2, size: 48 },
)
const size = computed(() => (typeof p.size === 'number' ? p.size + 'px' : p.size))
const config = computed(() => ({
  colors: ['#ff0080', '#7928ca', '#00d4ff', '#0070f3'],
  distortion: 0.25,
  proportion: 0.54,
  scale: 0.2,
  shape: 'checks' as const,
  shapeScale: 1,
  softness: 1,
  speed: 1,
  swirl: 0.8,
  swirlIterations: 10,
  ...p.warpProps,
}))
const uniforms = computed(() => {
  const w = config.value
  return {
    ...sizing(w),
    ...colorList(w.colors, 10),
    u_distortion: w.distortion,
    u_proportion: w.proportion,
    u_shape: WarpPatterns[w.shape],
    u_shapeScale: w.shapeScale,
    u_softness: w.softness,
    u_swirl: w.swirl,
    u_swirlIterations: w.swirlIterations,
  }
})
</script>
<template>
  <div
    class="cu-blob"
    :style="{ width: size, height: size, '--cu-blob-pulse': pulseDurationSec + 's' }"
  >
    <div class="cu-blob-lens">
      <ShaderLayer
        :class="warpProps?.className"
        :fragment="warpFragmentShader"
        :uniforms="uniforms"
        :speed="config.speed"
        :frame="config.frame"
        :fallback="
          'conic-gradient(from 50deg,' + config.colors.join(',') + ',' + config.colors[0] + ')'
        "
      />
    </div>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
