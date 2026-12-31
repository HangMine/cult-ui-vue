# Distorted Glass · Cult UI Vue

Apply an SVG distortion filter over a sunset landscape to create a rippled glass surface.

Install distorted-glass.json to use the component in your own layout. Choose Include demo (distorted-glass-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/distorted-glass/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/distorted-glass.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/distorted-glass-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/distorted-glass.json
```

`src/cult-ui/items/distorted-glass.ts`

Vite · `src/App.vue`

```ts
import { DistortedGlass } from './cult-ui/items/distorted-glass'
```

```vue
<script setup lang="ts">
import { DistortedGlass } from './cult-ui/items/distorted-glass'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#fee1ba"/><stop offset="1" stop-color="#ffa788"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#ffeed1"/><path fill="#ee8062" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#c15453" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#562c42" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <div style="width: min(100%, 440px); position: relative; overflow: hidden; border-radius: 17px">
    <img :src="art" alt="Hills at sunset" style="width: 100%; display: block" />
    <DistortedGlass style="left: 38%; border-left: 1px solid #fff4" />
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { DistortedGlass } from '~~/src/cult-ui/items/distorted-glass'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/distorted-glass`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { DistortedGlass } from 'cult-ui-vue/distorted-glass'
import 'cult-ui-vue/styles/distorted-glass.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/distorted-glass.css'
import { DistortedGlass } from 'cult-ui-vue/distorted-glass'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#fee1ba"/><stop offset="1" stop-color="#ffa788"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#ffeed1"/><path fill="#ee8062" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#c15453" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#562c42" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <div style="width: min(100%, 440px); position: relative; overflow: hidden; border-radius: 17px">
    <img :src="art" alt="Hills at sunset" style="width: 100%; display: block" />
    <DistortedGlass style="left: 38%; border-left: 1px solid #fff4" />
  </div>
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/distorted-glass-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./distorted-glass-demo.json
```

`src/cult-ui/examples/distorted-glass.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import DistortedGlassDemo from './cult-ui/examples/distorted-glass.vue'
</script>

<template>
  <DistortedGlassDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import DistortedGlassDemo from '~~/src/cult-ui/examples/distorted-glass.vue'
</script>

<template>
  <DistortedGlassDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `DistortedGlass`
- `className?: string`
- `frequency?: number`
- `scale?: number`
- `opacity?: number`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { DistortedGlass } from './cult-ui/items/distorted-glass'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#fee1ba"/><stop offset="1" stop-color="#ffa788"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#ffeed1"/><path fill="#ee8062" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#c15453" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#562c42" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <div style="width: min(100%, 440px); position: relative; overflow: hidden; border-radius: 17px">
    <img :src="art" alt="Hills at sunset" style="width: 100%; display: block" />
    <DistortedGlass style="left: 38%; border-left: 1px solid #fff4" />
  </div>
</template>
```

## Component source · `distorted-glass.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { useId } from 'vue'
withDefaults(
  defineProps<{ className?: string; frequency?: number; scale?: number; opacity?: number }>(),
  { frequency: 0.12, scale: 30, opacity: 1 },
)
const id = 'cu-warp-' + useId()
</script>
<template>
  <div class="cu-overlay cu-distortion" :class="className" :style="{ opacity }" aria-hidden="true">
    <svg width="0" height="0">
      <defs>
        <filter :id="id" color-interpolation-filters="sRGB">
          <feTurbulence
            type="fractalNoise"
            :baseFrequency="frequency + ' ' + frequency"
            :numOctaves="1"
            result="warp"
          />
          <feDisplacementMap
            xChannelSelector="R"
            yChannelSelector="G"
            :scale="scale"
            in="SourceGraphic"
            in2="warp"
          />
        </filter>
      </defs>
    </svg>
    <div class="cu-glass-noise" :style="{ filter: 'url(#' + id + ')' }" />
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
