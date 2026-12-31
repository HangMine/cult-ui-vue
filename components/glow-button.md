# Glowing Button · Cult UI Vue

Move the pointer over the button to guide the glow, then click to change its color.

Install glow-button.json to use the component in your own layout. Choose Include demo (glow-button-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/glow-button/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/glow-button.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/glow-button-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/glow-button.json
```

`src/cult-ui/items/glow-button.ts`

Vite · `src/App.vue`

```ts
import { EnhancedGlowingButton } from './cult-ui/items/glow-button'
```

```vue
<script setup lang="ts">
import { EnhancedGlowingButton } from './cult-ui/items/glow-button'
import { ref } from 'vue'
const color = ref('#ffaa81')
</script>
<template>
  <EnhancedGlowingButton
    text="Explore collection"
    :glow-color="color"
    background-color="#171719"
    text-color="white"
    @click="color = color === '#ffaa81' ? '#56f9cc' : '#ffaa81'"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { EnhancedGlowingButton } from '~~/src/cult-ui/items/glow-button'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/glow-button`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { EnhancedGlowingButton } from 'cult-ui-vue/glow-button'
import 'cult-ui-vue/styles/glow-button.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/glow-button.css'
import { EnhancedGlowingButton } from 'cult-ui-vue/glow-button'
import { ref } from 'vue'
const color = ref('#ffaa81')
</script>
<template>
  <EnhancedGlowingButton
    text="Explore collection"
    :glow-color="color"
    background-color="#171719"
    text-color="white"
    @click="color = color === '#ffaa81' ? '#56f9cc' : '#ffaa81'"
  />
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/glow-button-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./glow-button-demo.json
```

`src/cult-ui/examples/glow-button.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import EnhancedGlowingButtonDemo from './cult-ui/examples/glow-button.vue'
</script>

<template>
  <EnhancedGlowingButtonDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import EnhancedGlowingButtonDemo from '~~/src/cult-ui/examples/glow-button.vue'
</script>

<template>
  <EnhancedGlowingButtonDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `EnhancedGlowingButton`
- `href?: string`
- `text?: string`
- `glowColor?: string`
- `textColor?: string`
- `backgroundColor?: string`
- `@click (event: MouseEvent) => void`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { EnhancedGlowingButton } from './cult-ui/items/glow-button'
import { ref } from 'vue'
const color = ref('#ffaa81')
</script>
<template>
  <EnhancedGlowingButton
    text="Explore collection"
    :glow-color="color"
    background-color="#171719"
    text-color="white"
    @click="color = color === '#ffaa81' ? '#56f9cc' : '#ffaa81'"
  />
</template>
```

## Component source · `glow-button.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { ref } from 'vue'
withDefaults(
  defineProps<{
    href?: string
    text?: string
    glowColor?: string
    textColor?: string
    backgroundColor?: string
  }>(),
  { glowColor: '#ffaa81', textColor: 'black', backgroundColor: '#d1d1d1' },
)
const x = ref(50),
  y = ref(100)
function move(e: PointerEvent) {
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
  x.value = ((e.clientX - r.left) * 100) / r.width
  y.value = ((e.clientY - r.top) * 100) / r.height
}
const emit = defineEmits<{ click: [event: MouseEvent] }>()
function resetLight() {
  x.value = 50
  y.value = 100
}
</script>
<template>
  <component
    @click="emit('click', $event)"
    :is="href ? 'a' : 'button'"
    :type="href ? undefined : 'button'"
    :href="href"
    class="cu-press cu-glow-btn"
    :style="{
      '--glow': glowColor,
      '--surface-color': backgroundColor,
      color: textColor,
      '--x': x + '%',
      '--y': y + '%',
    }"
    @pointermove="move"
    @pointerleave="resetLight"
  >
    <slot>{{ text }}</slot>
  </component>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
