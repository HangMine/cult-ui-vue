# Neumorph Eyebrow · Cult UI Vue

Compare soft, raised labels in default, primary and secondary styles.

Install neumorph-eyebrow.json to use the component in your own layout. Choose Include demo (neumorph-eyebrow-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/neumorph-eyebrow/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/neumorph-eyebrow.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/neumorph-eyebrow-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/neumorph-eyebrow.json
```

`src/cult-ui/items/neumorph-eyebrow.ts`

Vite · `src/App.vue`

```ts
import { NeumorphEyebrow } from './cult-ui/items/neumorph-eyebrow'
```

```vue
<script setup lang="ts">
import { NeumorphEyebrow } from './cult-ui/items/neumorph-eyebrow'
</script>
<template>
  <div class="cu-inline" style="justify-content: center">
    <NeumorphEyebrow>Design</NeumorphEyebrow
    ><NeumorphEyebrow intent="primary">Templates</NeumorphEyebrow
    ><NeumorphEyebrow intent="secondary">Available</NeumorphEyebrow>
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { NeumorphEyebrow } from '~~/src/cult-ui/items/neumorph-eyebrow'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/neumorph-eyebrow`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { NeumorphEyebrow } from 'cult-ui-vue/neumorph-eyebrow'
import 'cult-ui-vue/styles/neumorph-eyebrow.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/neumorph-eyebrow.css'
import { NeumorphEyebrow } from 'cult-ui-vue/neumorph-eyebrow'
</script>
<template>
  <div class="cu-inline" style="justify-content: center">
    <NeumorphEyebrow>Design</NeumorphEyebrow
    ><NeumorphEyebrow intent="primary">Templates</NeumorphEyebrow
    ><NeumorphEyebrow intent="secondary">Available</NeumorphEyebrow>
  </div>
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/neumorph-eyebrow-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./neumorph-eyebrow-demo.json
```

`src/cult-ui/examples/neumorph-eyebrow.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import NeumorphEyebrowDemo from './cult-ui/examples/neumorph-eyebrow.vue'
</script>

<template>
  <NeumorphEyebrowDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import NeumorphEyebrowDemo from '~~/src/cult-ui/examples/neumorph-eyebrow.vue'
</script>

<template>
  <NeumorphEyebrowDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `NeumorphEyebrow`
- `intent?: "default" | "secondary" | "primary"`
- `className?: string`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { NeumorphEyebrow } from './cult-ui/items/neumorph-eyebrow'
</script>
<template>
  <div class="cu-inline" style="justify-content: center">
    <NeumorphEyebrow>Design</NeumorphEyebrow
    ><NeumorphEyebrow intent="primary">Templates</NeumorphEyebrow
    ><NeumorphEyebrow intent="secondary">Available</NeumorphEyebrow>
  </div>
</template>
```

## Component source · `neumorph-eyebrow.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
withDefaults(defineProps<{ intent?: 'default' | 'primary' | 'secondary'; className?: string }>(), {
  intent: 'default',
})
</script>
<template>
  <div class="cu-eyebrow" :data-intent="intent" :class="className"><slot /></div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
