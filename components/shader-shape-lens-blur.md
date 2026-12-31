# Shader Shape Lens Blur · Cult UI Vue

Edit the lens dimensions and shader controls while watching the preview update.

Install shader-shape-lens-blur.json to use the component in your own layout. Choose Include demo (shader-shape-lens-blur-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/shader-shape-lens-blur/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/shader-shape-lens-blur.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/shader-shape-lens-blur-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/shader-shape-lens-blur.json
```

`src/cult-ui/items/shader-shape-lens-blur.ts`

Vite · `src/App.vue`

```ts
import { ImprovedShaderAnimation } from './cult-ui/items/shader-shape-lens-blur'
```

```vue
<script setup lang="ts">
import { ImprovedShaderAnimation } from './cult-ui/items/shader-shape-lens-blur'
</script>
<template>
  <ImprovedShaderAnimation />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { ImprovedShaderAnimation } from '~~/src/cult-ui/items/shader-shape-lens-blur'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/shader-shape-lens-blur`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { ImprovedShaderAnimation } from 'cult-ui-vue/shader-shape-lens-blur'
import 'cult-ui-vue/styles/shader-shape-lens-blur.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/shader-shape-lens-blur.css'
import { ImprovedShaderAnimation } from 'cult-ui-vue/shader-shape-lens-blur'
</script>
<template>
  <ImprovedShaderAnimation />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@paper-design/shaders@0.0.84`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/shader-shape-lens-blur-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./shader-shape-lens-blur-demo.json
```

`src/cult-ui/examples/shader-shape-lens-blur.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import ImprovedShaderAnimationDemo from './cult-ui/examples/shader-shape-lens-blur.vue'
</script>

<template>
  <ImprovedShaderAnimationDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import ImprovedShaderAnimationDemo from '~~/src/cult-ui/examples/shader-shape-lens-blur.vue'
</script>

<template>
  <ImprovedShaderAnimationDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `ImprovedShaderAnimation`
- `initialConfig?: Partial<ShaderConfig>`

### `ShaderAnimation`
- `config: ShaderConfig` (required)
- `mode?: "theme" | "plain"`
- `darkMode?: boolean`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { ImprovedShaderAnimation } from './cult-ui/items/shader-shape-lens-blur'
</script>
<template>
  <ImprovedShaderAnimation />
</template>
```

## Component source · `shader-shape-lens-blur.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export { default as ShaderAnimation } from '../shared/LensSurface.vue'
</script>
<script setup lang="ts">
import { reactive } from 'vue'
import LensSurface from '../shared/LensSurface.vue'
import type { ShaderConfig } from '../shared/lens'
const p = defineProps<{ initialConfig?: Partial<ShaderConfig> }>()
const config = reactive<ShaderConfig>({
  variation: 0,
  color1: '#ff0000',
  color2: '#00ff00',
  color3: '#0000ff',
  color4: '#ffff00',
  enableHover: true,
  invertMouse: true,
  width: '100%',
  height: '300px',
  ...p.initialConfig,
})
const keys = ['color1', 'color2', 'color3', 'color4'] as const
defineExpose({ config })
</script>
<template>
  <div class="cu-lens-editor">
    <div class="cu-lens-stage"><LensSurface :config="config" /></div>
    <div class="cu-lens-controls">
      <label
        >Variation
        <select v-model.number="config.variation" class="cu-action cu-subtle">
          <option v-for="i in 4" :key="i" :value="i - 1">{{ i - 1 }}</option>
        </select></label
      >
      <div class="cu-inline">
        <input
          v-for="name in keys"
          :key="name"
          v-model="config[name]"
          type="color"
          :aria-label="name"
        />
      </div>
      <label>Width <input class="cu-flow-input" v-model="config.width" /></label>
      <label>Height <input class="cu-flow-input" v-model="config.height" /></label>
      <label>Enable hover <input type="checkbox" v-model="config.enableHover" /></label>
      <label>Invert pointer <input type="checkbox" v-model="config.invertMouse" /></label>
    </div>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
