# Mac Screen · Cult UI Vue

Place pixel art inside a classic CRT monitor frame and see how the image fits the screen.

Install mac-screen.json to use the component in your own layout. Choose Include demo (mac-screen-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/mac-screen/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/mac-screen.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/mac-screen-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/mac-screen.json
```

`src/cult-ui/items/mac-screen.ts`

Vite · `src/App.vue`

```ts
import { MacScreen } from './cult-ui/items/mac-screen'
```

```vue
<script setup lang="ts">
import { MacScreen } from './cult-ui/items/mac-screen'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
</script>

<template>
  <MacScreen :gif-url="image" alt="Mint circle" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { MacScreen } from '~~/src/cult-ui/items/mac-screen'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/mac-screen`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { MacScreen } from 'cult-ui-vue/mac-screen'
import 'cult-ui-vue/styles/mac-screen.css'
```

```vue
<script setup lang="ts">
import { MacScreen } from 'cult-ui-vue/mac-screen'
import 'cult-ui-vue/styles/mac-screen.css'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
</script>

<template>
  <MacScreen :gif-url="image" alt="Mint circle" />
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/mac-screen-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./mac-screen-demo.json
```

`src/cult-ui/examples/mac-screen.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import MacScreenDemo from './cult-ui/examples/mac-screen.vue'
</script>

<template>
  <MacScreenDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import MacScreenDemo from '~~/src/cult-ui/examples/mac-screen.vue'
</script>

<template>
  <MacScreenDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `MacScreen`
- `gifUrl?: string`
- `alt?: string`
- `frameSrc?: string`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { MacScreen } from './cult-ui/items/mac-screen'

// Draw one column per pixel so the illustration scales with the curved glass.
function ridge(color: string, heights: number[]) {
  const points = heights.flatMap((h, i) =>
    i === 0
      ? []
      : Array.from({ length: 8 }, (_, n) =>
          Math.round(heights[i - 1]! + ((h - heights[i - 1]!) * n) / 8),
        ),
  )
  return `<path fill="${color}" d="M0 64${points.map((h) => 'V' + h + 'h1').join('')}V64Z"/>`
}
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 64" shape-rendering="crispEdges">
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop stop-color="#ef967c"/><stop offset=".58" stop-color="#ffd39d"/>
    </linearGradient>
  </defs>
  <rect width="96" height="64" fill="url(#sky)"/>
  <circle cx="49" cy="33" r="20" fill="#fff3ba"/>
  ${ridge('#91d4a1', [43, 41, 39, 38, 40, 38, 35, 32, 28, 32, 38, 36, 39])}
  ${ridge('#47b596', [39, 36, 32, 34, 38, 41, 44, 43, 40, 36, 32, 36, 38])}
  ${ridge('#1d8e79', [45, 42, 44, 46, 49, 47, 44, 42, 37, 34, 38, 41, 43])}
  ${ridge('#09665c', [50, 48, 46, 47, 51, 53, 55, 54, 52, 50, 48, 51, 52])}
  ${ridge('#03413e', [47, 43, 46, 49, 51, 55, 57, 60, 58, 56, 54, 52, 49])}
</svg>`)
</script>
<template>
  <MacScreen :gif-url="art" alt="Pixel mountains" />
</template>
```

## Component source · `mac-screen.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import frame from '../assets/retro-terminal.webp'
withDefaults(defineProps<{ gifUrl?: string; alt?: string; frameSrc?: string }>(), {
  alt: 'Screen content',
})
</script>
<template>
  <div class="cu-retro-mac" :data-frame="frameSrc ? 'custom' : 'terminal'">
    <img :src="frameSrc || frame" alt="Retro desktop display" decoding="async" />
    <div class="cu-retro-monitor">
      <slot><img v-if="gifUrl" :src="gifUrl" :alt="alt" /><em v-else>hello.</em></slot>
    </div>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
