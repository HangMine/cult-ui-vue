# Merging Bubbles · Cult UI Vue

Bring two icons together in merging bubbles and customize the first icon with an SVG slot.

Install merging-bubbles.json to use the component in your own layout. Choose Include demo (merging-bubbles-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/merging-bubbles/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/merging-bubbles.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/merging-bubbles-demo.json)

## Installation and dependencies

For source installs in Vite, add jsx() to the plugins in vite.config.ts. Keep your existing settings.

```sh
npm install -D @vitejs/plugin-vue-jsx
```

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'

export default defineConfig({ plugins: [vue(), jsx()] })
```

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/merging-bubbles.json
```

`src/cult-ui/items/merging-bubbles.ts`

Vite · `src/App.vue`

```ts
import { MergingBubbles } from './cult-ui/items/merging-bubbles'
```

```vue
<script setup lang="ts">
import { MergingBubbles } from './cult-ui/items/merging-bubbles'
</script>
<template>
  <MergingBubbles size="lg">
    <template #start>
      <svg viewBox="0 0 36 36" role="img" aria-label="Mint layers">
        <path fill="#008361" d="M2 24 18 17 34 24 18 32Z" />
        <path fill="#20bb8e" d="M2 18 18 11 34 18 18 26Z" />
        <path fill="#64e6bb" d="M2 12 18 5 34 12 18 20Z" />
      </svg>
    </template>
  </MergingBubbles>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { MergingBubbles } from '~~/src/cult-ui/items/merging-bubbles'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/merging-bubbles`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { MergingBubbles } from 'cult-ui-vue/merging-bubbles'
import 'cult-ui-vue/styles/merging-bubbles.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/merging-bubbles.css'
import { MergingBubbles } from 'cult-ui-vue/merging-bubbles'
</script>
<template>
  <MergingBubbles size="lg">
    <template #start>
      <svg viewBox="0 0 36 36" role="img" aria-label="Mint layers">
        <path fill="#008361" d="M2 24 18 17 34 24 18 32Z" />
        <path fill="#20bb8e" d="M2 18 18 11 34 18 18 26Z" />
        <path fill="#64e6bb" d="M2 12 18 5 34 12 18 20Z" />
      </svg>
    </template>
  </MergingBubbles>
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/merging-bubbles-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./merging-bubbles-demo.json
```

`src/cult-ui/examples/merging-bubbles.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import MergingBubblesDemo from './cult-ui/examples/merging-bubbles.vue'
</script>

<template>
  <MergingBubblesDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import MergingBubblesDemo from '~~/src/cult-ui/examples/merging-bubbles.vue'
</script>

<template>
  <MergingBubblesDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `MergingBubbles`
- `size?: "md" | "sm" | "lg" | "xs"`
- `startIcon?: Component`
- `endIcon?: Component`
- `showPlus?: boolean`
- `#start`
- `#end`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { MergingBubbles } from './cult-ui/items/merging-bubbles'
</script>
<template>
  <MergingBubbles size="lg">
    <template #start>
      <svg viewBox="0 0 36 36" role="img" aria-label="Mint layers">
        <path fill="#008361" d="M2 24 18 17 34 24 18 32Z" />
        <path fill="#20bb8e" d="M2 18 18 11 34 18 18 26Z" />
        <path fill="#64e6bb" d="M2 12 18 5 34 12 18 20Z" />
      </svg>
    </template>
  </MergingBubbles>
</template>
```

## Component source · `merging-bubbles.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export { NextLogo, VercelLogo } from '../shared/bubble-logos'
</script>
<script setup lang="ts">
import { computed, type Component } from 'vue'
import { NextLogo, VercelLogo, contour, sizeConfig } from '../shared/bubble-logos'
const props = withDefaults(
  defineProps<{
    size?: keyof typeof sizeConfig
    startIcon?: Component
    endIcon?: Component
    showPlus?: boolean
  }>(),
  { size: 'md', showPlus: true },
)
const config = computed(() => sizeConfig[props.size])
</script>
<template>
  <div
    class="cu-bubble-join"
    :style="{
      width: config.width + 'px',
      aspectRatio: config.width + '/' + config.height,
      '--icon': (config.iconSize / config.width) * 100 + '%',
    }"
  >
    <svg width="100%" height="100%" viewBox="-24 0 400 176" fill="none" aria-hidden="true">
      <path :d="contour" stroke="currentColor" stroke-opacity=".08" stroke-width="10" />
      <path :d="contour" fill="var(--cu-muted)" stroke="currentColor" stroke-opacity=".2" />
    </svg>
    <span v-if="showPlus" :style="{ fontSize: config.plusSize + 'px' }">+</span>
    <span
      ><slot name="start"><component :is="startIcon || NextLogo" /></slot
    ></span>
    <span
      ><slot name="end"><component :is="endIcon || VercelLogo" /></slot
    ></span>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
