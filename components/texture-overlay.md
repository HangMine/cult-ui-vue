# Texture Overlay · Cult UI Vue

Compare CSS patterns on the same background by selecting a texture from the menu.

Install texture-overlay.json to use the component in your own layout. Choose Include demo (texture-overlay-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/texture-overlay/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/texture-overlay.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/texture-overlay-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/texture-overlay.json
```

`src/cult-ui/items/texture-overlay.ts`

Vite · `src/App.vue`

```ts
import { TextureOverlay } from './cult-ui/items/texture-overlay'
```

```vue
<script setup lang="ts">
import { TextureOverlay } from './cult-ui/items/texture-overlay'
</script>

<template>
  <div style="position: relative; padding: 80px; background: #92e5c8">
    <TextureOverlay texture="grid" />
    Grid texture
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { TextureOverlay } from '~~/src/cult-ui/items/texture-overlay'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/texture-overlay`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { TextureOverlay } from 'cult-ui-vue/texture-overlay'
import 'cult-ui-vue/styles/texture-overlay.css'
```

```vue
<script setup lang="ts">
import { TextureOverlay } from 'cult-ui-vue/texture-overlay'
import 'cult-ui-vue/styles/texture-overlay.css'
</script>

<template>
  <div style="position: relative; padding: 80px; background: #92e5c8">
    <TextureOverlay texture="grid" />
    Grid texture
  </div>
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/texture-overlay-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./texture-overlay-demo.json
```

`src/cult-ui/examples/texture-overlay.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import TextureOverlayDemo from './cult-ui/examples/texture-overlay.vue'
</script>

<template>
  <TextureOverlayDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import TextureOverlayDemo from '~~/src/cult-ui/examples/texture-overlay.vue'
</script>

<template>
  <TextureOverlayDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `TextureOverlay`
- `texture: TextureType` (required)
- `opacity?: number`
- `className?: string`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { TextureOverlay } from './cult-ui/items/texture-overlay'
import { ref } from 'vue'
const names = [
  'dots',
  'grid',
  'noise',
  'crosshatch',
  'diagonal',
  'scatteredDots',
  'halftone',
  'triangular',
  'chevron',
  'paperGrain',
  'horizontalLines',
  'verticalLines',
  'none',
] as const
const type = ref<(typeof names)[number]>('dots')
</script>
<template>
  <div class="wrap">
    <div class="sample"><TextureOverlay :texture="type" /><span>Patterns</span></div>
    <select v-model="type" class="cu-action cu-subtle" aria-label="Texture">
      <option v-for="name in names" :key="name">{{ name }}</option>
    </select>
  </div>
</template>
<style scoped>
.wrap {
  width: min(100%, 420px);
  display: grid;
  gap: 14px;
  justify-items: center;
}
.sample {
  width: 100%;
  min-height: 210px;
  position: relative;
  background: linear-gradient(125deg, #8df2ca, #74bcdb);
  display: grid;
  place-items: center;
  border-radius: 16px;
  overflow: hidden;
}
.sample span {
  font-size: 42px;
  letter-spacing: -0.055em;
  font-weight: 720;
  color: #0c3340;
  position: relative;
}
</style>
```

## Component source · `texture-overlay.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { textureStyles, type TextureType } from '../shared/texture'
withDefaults(defineProps<{ texture: TextureType; opacity?: number; className?: string }>(), {
  opacity: 1,
})
</script>
<template>
  <div
    v-if="texture !== 'none'"
    aria-hidden="true"
    class="cu-overlay"
    :class="className"
    :style="{ ...textureStyles[texture], opacity }"
  />
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
