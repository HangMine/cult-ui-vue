# Security Checkpoint · Cult UI Vue

Watch an animated checkpoint separate unusual signals from the rest of the stream.

Install security-checkpoint.json to use the component in your own layout. Choose Include demo (security-checkpoint-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/security-checkpoint/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/security-checkpoint.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/security-checkpoint-demo.json)

## Installation and dependencies

For source installs in Vite, add jsx() to the plugins in vite.config.ts. Keep your existing settings.

```sh
npm install -D @vitejs/plugin-vue-jsx
```

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'

export default defineConfig({ plugins: [vue(), jsx()] })
```

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/security-checkpoint.json
```

`src/cult-ui/items/security-checkpoint.ts`

Vite · `src/App.vue`

```ts
import { SecurityCheckpoint } from './cult-ui/items/security-checkpoint'
```

```vue
<script setup lang="ts">
import { SecurityCheckpoint } from './cult-ui/items/security-checkpoint'
</script>
<template>
  <SecurityCheckpoint />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { SecurityCheckpoint } from '~~/src/cult-ui/items/security-checkpoint'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/security-checkpoint`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { SecurityCheckpoint } from 'cult-ui-vue/security-checkpoint'
import 'cult-ui-vue/styles/security-checkpoint.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/security-checkpoint.css'
import { SecurityCheckpoint } from 'cult-ui-vue/security-checkpoint'
</script>
<template>
  <SecurityCheckpoint />
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/security-checkpoint-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./security-checkpoint-demo.json
```

`src/cult-ui/examples/security-checkpoint.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import SecurityCheckpointDemo from './cult-ui/examples/security-checkpoint.vue'
</script>

<template>
  <SecurityCheckpointDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import SecurityCheckpointDemo from '~~/src/cult-ui/examples/security-checkpoint.vue'
</script>

<template>
  <SecurityCheckpointDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `SecurityCheckpoint`
- `title?: string`
- `subtitle?: string`
- `message?: string`
- `lines?: CheckpointLine[]`
- `#default`

### `SecurityCheckpointBlueLines`
- `lines: CheckpointLine[]` (required)
- `mounted: boolean` (required)
- `cardLeft?: number`

### `SecurityCheckpointRedLines`
- `lines: CheckpointLine[]` (required)
- `mounted: boolean` (required)
- `cardLeft?: number`

### `SecurityCheckpointCard`
- `title: string` (required)
- `subtitle: string` (required)
- `message: string` (required)
- `mounted: boolean` (required)
- `#default`

### `SecurityCheckpointDemo`
- `title?: string`
- `subtitle?: string`
- `message?: string`
- `lines?: CheckpointLine[]`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { SecurityCheckpoint } from './cult-ui/items/security-checkpoint'
</script>
<template>
  <SecurityCheckpoint />
</template>
```

## Component source · `security-checkpoint.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export {
  SecurityCheckpointBlueLines,
  SecurityCheckpointRedLines,
  SecurityCheckpointCard,
  CHECKPOINT_LINES,
} from '../shared/checkpoint'
</script>
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import {
  SecurityCheckpointBlueLines,
  SecurityCheckpointRedLines,
  SecurityCheckpointCard,
  CHECKPOINT_LINES,
  type CheckpointLine,
} from '../shared/checkpoint'
const {
  title = 'Studio',
  subtitle = 'Security Checkpoint',
  message = 'Preview of a browser check. This demo runs locally.',
  lines = CHECKPOINT_LINES,
} = defineProps<{
  title?: string
  subtitle?: string
  message?: string
  lines?: CheckpointLine[]
}>()
const mounted = ref(false)
onMounted(() => (mounted.value = true))
</script>
<template>
  <div class="cu-checkpoint" data-slot="security-checkpoint">
    <SecurityCheckpointBlueLines :lines="lines" :mounted="mounted" />
    <SecurityCheckpointRedLines :lines="lines" :mounted="mounted" />
    <SecurityCheckpointCard :title="title" :subtitle="subtitle" :message="message" :mounted="mounted"
      ><slot>{{ message }}</slot></SecurityCheckpointCard
    >
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
