# Background Texture · Cult UI Vue

Switch between image textures under a paper sample to compare the surface grain.

Install bg-image-texture.json to use the component in your own layout. Choose Include demo (bg-image-texture-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/bg-image-texture/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/bg-image-texture.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/bg-image-texture-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-image-texture.json
```

`src/cult-ui/items/bg-image-texture.ts`

Vite · `src/App.vue`

```ts
import { BackgroundImageTexture } from './cult-ui/items/bg-image-texture'
```

```vue
<script setup lang="ts">
import { BackgroundImageTexture } from './cult-ui/items/bg-image-texture'
</script>

<template>
  <BackgroundImageTexture variant="grid-noise" :opacity="1">
    <div style="padding: 64px">Paper study</div>
  </BackgroundImageTexture>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { BackgroundImageTexture } from '~~/src/cult-ui/items/bg-image-texture'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/bg-image-texture`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { BackgroundImageTexture } from 'cult-ui-vue/bg-image-texture'
import 'cult-ui-vue/styles/bg-image-texture.css'
```

```vue
<script setup lang="ts">
import { BackgroundImageTexture } from 'cult-ui-vue/bg-image-texture'
import 'cult-ui-vue/styles/bg-image-texture.css'
</script>

<template>
  <BackgroundImageTexture variant="grid-noise" :opacity="1">
    <div style="padding: 64px">Paper study</div>
  </BackgroundImageTexture>
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-image-texture-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./bg-image-texture-demo.json
```

`src/cult-ui/examples/bg-image-texture.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import BackgroundImageTextureDemo from './cult-ui/examples/bg-image-texture.vue'
</script>

<template>
  <BackgroundImageTextureDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import BackgroundImageTextureDemo from '~~/src/cult-ui/examples/bg-image-texture.vue'
</script>

<template>
  <BackgroundImageTextureDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `BackgroundImageTexture`
- `variant?: TextureVariant`
- `opacity?: number`
- `className?: string`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { BackgroundImageTexture } from './cult-ui/items/bg-image-texture'
import { ref } from 'vue'
const variants = [
  'fabric-of-squares',
  'grid-noise',
  'inflicted',
  'debut-light',
  'groovepaper',
  'none',
] as const
const value = ref<(typeof variants)[number]>('fabric-of-squares')
</script>
<template>
  <div style="display: grid; justify-items: center; gap: 14px; width: min(100%, 480px)">
    <BackgroundImageTexture
      :variant="value"
      :opacity="1"
      style="overflow: hidden; width: 100%; background: var(--cu-bg); border-radius: 12px"
    >
      <div
        style="min-height: 205px; display: grid; place-items: center; font: italic 40px Georgia"
        :style="{
          color: value === 'inflicted' ? 'white' : value === 'none' ? 'var(--cu-ink)' : '#243933',
        }"
      >
        Paper study
      </div>
    </BackgroundImageTexture>
    <div class="cu-inline" role="group" aria-label="Texture samples">
      <button
        v-for="texture in variants.slice(0, 5)"
        :key="texture"
        type="button"
        :aria-label="texture"
        :aria-pressed="texture === value"
        @click="value = texture"
        style="
          cursor: pointer;
          width: 42px;
          height: 42px;
          border: 1px solid var(--cu-line);
          border-radius: 12px;
          padding: 0;
          background: transparent;
          outline-offset: 2px;
        "
        :style="{ outline: texture === value ? '2px solid var(--cu-ink)' : undefined }"
      >
        <BackgroundImageTexture
          :variant="texture"
          :opacity="1"
          style="height: 100%; border-radius: inherit; overflow: hidden"
        />
      </button>
    </div>
    <select class="cu-action cu-subtle" v-model="value" aria-label="Paper texture">
      <option v-for="name in variants" :key="name">{{ name }}</option>
    </select>
  </div>
</template>
```

## Component source · `bg-image-texture.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export type TextureVariant =
  'fabric-of-squares' | 'grid-noise' | 'inflicted' | 'debut-light' | 'groovepaper' | 'none'
</script>
<script setup lang="ts">
// The public keys also accept configurations saved before the artwork refresh.
const weave =
  'linear-gradient(30deg,#ffffff49 12%,transparent 12% 88%,#ffffff49 88%),linear-gradient(150deg,#ffffff49 12%,transparent 12% 88%,#ffffff49 88%)'
const variants = {
  'fabric-of-squares': {
    backgroundColor: '#f5e7cf',
    backgroundImage:
      'repeating-linear-gradient(0deg,#ba955d18 0 1px,transparent 1px 4px),repeating-linear-gradient(90deg,#b18e5619 0 1px,transparent 1px 4px),repeating-linear-gradient(35deg,#fff3 0 1px,transparent 1px 3px)',
  },
  'grid-noise': {
    backgroundColor: '#c1e5d3',
    backgroundImage: 'radial-gradient(#397d6359 1px,transparent 1.25px)',
    backgroundSize: '6px 6px',
  },
  inflicted: {
    backgroundColor: '#223031',
    backgroundImage: 'repeating-linear-gradient(-45deg,#b8eaca1e 0 1px,transparent 1px 5px)',
  },
  'debut-light': {
    backgroundColor: '#eed4c8',
    backgroundImage:
      'repeating-radial-gradient(ellipse 110% 135% at 35% 130%,transparent 0 6px,#90514124 6px 7px)',
  },
  groovepaper: {
    backgroundColor: '#c4ccdf',
    backgroundImage: weave + ',' + weave,
    backgroundSize: '12px 21px',
    backgroundPosition: '0 0,0 0,6px 10.5px,6px 10.5px',
  },
}
withDefaults(defineProps<{ variant?: TextureVariant; opacity?: number; className?: string }>(), {
  variant: 'fabric-of-squares',
  opacity: 0.5,
})
</script>
<template>
  <div class="cu-image-texture" :class="className">
    <div
      v-if="variant !== 'none'"
      class="cu-overlay"
      aria-hidden="true"
      :style="{ ...variants[variant], opacity }"
    />
    <div v-if="$slots.default" style="position: relative"><slot /></div>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
