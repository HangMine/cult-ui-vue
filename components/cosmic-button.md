# Cosmic Button · Cult UI Vue

Toggle between the launch and orbit labels on a space-themed button.

Install cosmic-button.json to use the component in your own layout. Choose Include demo (cosmic-button-demo.json) to get the Vue example and its dependencies too.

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

```vue
<script setup lang="ts">
import { CosmicButton } from './cult-ui/items/cosmic-button'
</script>

<template>
  <CosmicButton as="button">Launch app</CosmicButton>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { CosmicButton } from '~~/src/cult-ui/items/cosmic-button'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/cosmic-button`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { CosmicButton } from 'cult-ui-vue/cosmic-button'
import 'cult-ui-vue/styles/cosmic-button.css'
```

```vue
<script setup lang="ts">
import { CosmicButton } from 'cult-ui-vue/cosmic-button'
import 'cult-ui-vue/styles/cosmic-button.css'
</script>

<template>
  <CosmicButton as="button">Launch app</CosmicButton>
</template>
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

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import CosmicButtonDemo from './cult-ui/examples/cosmic-button.vue'
</script>

<template>
  <CosmicButtonDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import CosmicButtonDemo from '~~/src/cult-ui/examples/cosmic-button.vue'
</script>

<template>
  <CosmicButtonDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `CosmicButton`
- `as?: "a" | "button"`
- `href?: string`
- `target?: string`
- `rel?: string`
- `@click (event: MouseEvent) => void`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { CosmicButton } from './cult-ui/items/cosmic-button'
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
