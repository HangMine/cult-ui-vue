# Cosmic Button · Cult UI Vue

Toggle between the launch and orbit labels on a space-themed button.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/cosmic-button/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/cosmic-button.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/cosmic-button-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/cosmic-button.json
```

`src/cult-ui/items/cosmic-button.ts`

Vite · `src/App.vue`

```ts
import { CosmicButton } from './cult-ui/items/cosmic-button'
```

Nuxt 4 · `app/app.vue`

```ts
import { CosmicButton } from '~~/src/cult-ui/items/cosmic-button'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/cosmic-button`

### Package archive

Save [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { CosmicButton } from 'cult-ui-vue/cosmic-button'
import 'cult-ui-vue/styles/cosmic-button.css'
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/cosmic-button-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./cosmic-button-demo.json
```

`src/cult-ui/examples/cosmic-button.vue`

## API

### `CosmicButton`
- `as?: "a" | "button"`
- `href?: string`
- `target?: string`
- `rel?: string`
- `@click (event: MouseEvent) => void`
- `#default`

## Example

This example uses package imports. The CLI demo uses relative imports instead.

```vue
<script setup lang="ts">
import { CosmicButton } from 'cult-ui-vue'
import { Orbit } from '@lucide/vue'
import { ref } from 'vue'
const active = ref(false)
</script>
<template>
  <CosmicButton as="button" @click="active = !active"
    ><Orbit :size="17" />{{ active ? 'In orbit' : 'Launch app' }}</CosmicButton
  >
</template>
```

## Component source · `cosmic-button.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
withDefaults(defineProps<{ as?: 'a' | 'button'; href?: string; target?: string; rel?: string }>(), {
  as: 'a',
  rel: 'noopener noreferrer',
})
const emit = defineEmits<{ click: [event: MouseEvent] }>()
</script>
<template>
  <component
    @click="emit('click', $event)"
    :is="as"
    class="cu-press cu-cosmic"
    :href="as === 'a' ? href : undefined"
    :type="as === 'button' ? 'button' : undefined"
    :target="as === 'a' ? target : undefined"
    :rel="as === 'a' ? rel : undefined"
  >
    <span class="cu-cosmic-rim" aria-hidden="true" /><span class="cu-cosmic-label"><slot /></span>
  </component>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
