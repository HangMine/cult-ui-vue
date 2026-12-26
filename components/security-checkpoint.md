# Security Checkpoint · Cult UI Vue

Watch an animated checkpoint separate unusual signals from the rest of the stream.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/security-checkpoint/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/security-checkpoint.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/security-checkpoint-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/security-checkpoint.json
```

`src/cult-ui/items/security-checkpoint.ts`

Vite · `src/App.vue`

```ts
import { SecurityCheckpoint } from './cult-ui/items/security-checkpoint'
```

Nuxt 4 · `app/app.vue`

```ts
import { SecurityCheckpoint } from '~~/src/cult-ui/items/security-checkpoint'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/security-checkpoint`

### Package archive

Save [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { SecurityCheckpoint } from 'cult-ui-vue/security-checkpoint'
import 'cult-ui-vue/styles/security-checkpoint.css'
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

Enable Vue JSX support for the source files.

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

This example uses package imports. The CLI demo uses relative imports instead.

```vue
<script setup lang="ts">
import { SecurityCheckpoint } from 'cult-ui-vue'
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
