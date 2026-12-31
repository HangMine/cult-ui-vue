# Shader Lens Blur · Cult UI Vue

Drag a slider to compare four variations of a blurred lens shader.

Install shader-lens-blur.json to use the component in your own layout. Choose Include demo (shader-lens-blur-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/shader-lens-blur/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/shader-lens-blur.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/shader-lens-blur-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/shader-lens-blur.json
```

`src/cult-ui/items/shader-lens-blur.ts`

Vite · `src/App.vue`

```ts
import { ShaderLensBlur } from './cult-ui/items/shader-lens-blur'
```

```vue
<script setup lang="ts">
import { ShaderLensBlur } from './cult-ui/items/shader-lens-blur'
import { ref } from 'vue'
const variation = ref(3)
</script>
<template>
  <div style="display: grid; width: min(100%, 540px); justify-items: center; gap: 16px">
    <ShaderLensBlur :config="{ variation, height: '305px' }" style="border-radius: 15px" />
    <input
      v-model.number="variation"
      min="0"
      max="3"
      step="1"
      type="range"
      aria-label="Variation"
      style="accent-color: currentColor"
    />
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { ShaderLensBlur } from '~~/src/cult-ui/items/shader-lens-blur'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/shader-lens-blur`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { ShaderLensBlur } from 'cult-ui-vue/shader-lens-blur'
import 'cult-ui-vue/styles/shader-lens-blur.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/shader-lens-blur.css'
import { ShaderLensBlur } from 'cult-ui-vue/shader-lens-blur'
import { ref } from 'vue'
const variation = ref(3)
</script>
<template>
  <div style="display: grid; width: min(100%, 540px); justify-items: center; gap: 16px">
    <ShaderLensBlur :config="{ variation, height: '305px' }" style="border-radius: 15px" />
    <input
      v-model.number="variation"
      min="0"
      max="3"
      step="1"
      type="range"
      aria-label="Variation"
      style="accent-color: currentColor"
    />
  </div>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@paper-design/shaders@0.0.84`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/shader-lens-blur-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./shader-lens-blur-demo.json
```

`src/cult-ui/examples/shader-lens-blur.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import ShaderLensBlurDemo from './cult-ui/examples/shader-lens-blur.vue'
</script>

<template>
  <ShaderLensBlurDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import ShaderLensBlurDemo from '~~/src/cult-ui/examples/shader-lens-blur.vue'
</script>

<template>
  <ShaderLensBlurDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `ShaderLensBlur`
- `config?: Partial<ShaderConfig>`
- `className?: string`
- `darkMode?: boolean`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { ShaderLensBlur } from './cult-ui/items/shader-lens-blur'
import { ref } from 'vue'
const variation = ref(3)
</script>
<template>
  <div style="display: grid; width: min(100%, 540px); justify-items: center; gap: 16px">
    <ShaderLensBlur :config="{ variation, height: '305px' }" style="border-radius: 15px" />
    <input
      v-model.number="variation"
      min="0"
      max="3"
      step="1"
      type="range"
      aria-label="Variation"
      style="accent-color: currentColor"
    />
  </div>
</template>
```

## Component source · `shader-lens-blur.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export { configAtom } from '../shared/lens'
</script>
<script setup lang="ts">
import LensSurface from '../shared/LensSurface.vue'
import { configAtom, type ShaderConfig } from '../shared/lens'
withDefaults(
  defineProps<{ config?: Partial<ShaderConfig>; className?: string; darkMode?: boolean }>(),
  { darkMode: undefined },
)
</script>
<template>
  <LensSurface
    :config="{ ...configAtom, ...config }"
    :class="className"
    :dark-mode="darkMode"
    mode="theme"
  />
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
