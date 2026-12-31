# Type Animate · Cult UI Vue

Cycle through short project ideas inside an animated typing prompt.

Install type-animate.json to use the component in your own layout. Choose Include demo (type-animate-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/type-animate/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/type-animate.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/type-animate-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/type-animate.json
```

`src/cult-ui/items/type-animate.ts`

Vite · `src/App.vue`

```ts
import { AnimatedContainer } from './cult-ui/items/type-animate'
```

```vue
<script setup lang="ts">
import { AnimatedContainer } from './cult-ui/items/type-animate'
</script>
<template>
  <AnimatedContainer
    :delay="0.25"
    :texts="['launch page for my app', 'new Vue dashboard', 'custom color palette']"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { AnimatedContainer } from '~~/src/cult-ui/items/type-animate'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/type-animate`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { AnimatedContainer } from 'cult-ui-vue/type-animate'
import 'cult-ui-vue/styles/type-animate.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/type-animate.css'
import { AnimatedContainer } from 'cult-ui-vue/type-animate'
</script>
<template>
  <AnimatedContainer
    :delay="0.25"
    :texts="['launch page for my app', 'new Vue dashboard', 'custom color palette']"
  />
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/type-animate-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./type-animate-demo.json
```

`src/cult-ui/examples/type-animate.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import AnimatedContainerDemo from './cult-ui/examples/type-animate.vue'
</script>

<template>
  <AnimatedContainerDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import AnimatedContainerDemo from '~~/src/cult-ui/examples/type-animate.vue'
</script>

<template>
  <AnimatedContainerDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `AnimatedContainer`
- `texts?: string[]`
- `baseText?: string`
- `delay?: number`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { AnimatedContainer } from './cult-ui/items/type-animate'
</script>
<template>
  <AnimatedContainer
    :delay="0.25"
    :texts="['launch page for my app', 'new Vue dashboard', 'custom color palette']"
  />
</template>
```

## Component source · `type-animate.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import Typewriter from './typewriter.vue'
import { prompts } from '../shared/type-prompts'
withDefaults(defineProps<{ texts?: string[]; baseText?: string; delay?: number }>(), {
  texts: () => prompts,
  baseText: 'Create a ',
  delay: 1,
})
</script>
<template>
  <div class="cu-animated-container">
    <slot><Typewriter :texts="texts" :base-text="baseText" :delay="delay" /></slot>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
