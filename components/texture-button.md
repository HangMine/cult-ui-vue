# Texture Button · Cult UI Vue

Save a preset and compare the textured button styles and icons before and after saving.

Install texture-button.json to use the component in your own layout. Choose Include demo (texture-button-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/texture-button/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/texture-button.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/texture-button-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/texture-button.json
```

`src/cult-ui/items/texture-button.ts`

Vite · `src/App.vue`

```ts
import { TextureButton } from './cult-ui/items/texture-button'
```

```vue
<script setup lang="ts">
import { TextureButton } from './cult-ui/items/texture-button'
</script>

<template>
  <TextureButton>Save</TextureButton>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { TextureButton } from '~~/src/cult-ui/items/texture-button'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/texture-button`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { TextureButton } from 'cult-ui-vue/texture-button'
import 'cult-ui-vue/styles/texture-button.css'
```

```vue
<script setup lang="ts">
import { TextureButton } from 'cult-ui-vue/texture-button'
import 'cult-ui-vue/styles/texture-button.css'
</script>

<template>
  <TextureButton>Save</TextureButton>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/texture-button-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./texture-button-demo.json
```

`src/cult-ui/examples/texture-button.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import TextureButtonDemo from './cult-ui/examples/texture-button.vue'
</script>

<template>
  <TextureButtonDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import TextureButtonDemo from '~~/src/cult-ui/examples/texture-button.vue'
</script>

<template>
  <TextureButtonDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `TextureButton`
- `variant?: "destructive" | "icon" | "secondary" | "primary" | "accent" | "minimal"`
- `size?: "default" | "sm" | "lg" | "icon"`
- `asChild?: boolean`
- `@click (event: MouseEvent) => void`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { TextureButton } from './cult-ui/items/texture-button'
import { Check, Bookmark, Heart } from '@lucide/vue'
import { ref } from 'vue'
const saved = ref(false),
  liked = ref(true)
</script>
<template>
  <div class="cu-inline">
    <TextureButton :variant="saved ? 'secondary' : 'primary'" @click="saved = !saved"
      ><Check v-if="saved" :size="16" /><Bookmark v-else :size="16" />{{
        saved ? 'Saved' : 'Save preset'
      }}</TextureButton
    ><TextureButton
      variant="icon"
      size="icon"
      aria-label="Favorite"
      :aria-pressed="liked"
      @click="liked = !liked"
      ><Heart :fill="liked ? '#ff4d63' : 'none'" :size="17"
    /></TextureButton>
  </div>
</template>
```

## Component source · `texture-button.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { Primitive as Base } from 'reka-ui'
import { withNativeAttrs } from '../shared/native-attrs'
const Primitive = withNativeAttrs('button', Base)
withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'accent' | 'destructive' | 'minimal' | 'icon'
    size?: 'default' | 'sm' | 'lg' | 'icon'
    asChild?: boolean
  }>(),
  { variant: 'primary', size: 'default' },
)
const emit = defineEmits<{ click: [event: MouseEvent] }>()
</script>
<template>
  <Primitive
    @click="emit('click', $event)"
    class="cu-press cu-texture-btn"
    :type="asChild ? undefined : 'button'"
    :as-child="asChild"
    as="button"
    :data-variant="variant"
    :data-size="size"
    ><slot
  /></Primitive>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
