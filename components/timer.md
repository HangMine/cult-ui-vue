# Timer · Cult UI Vue

Start the timer, pause without losing elapsed time and reset it from a parent component.

Install timer.json to use the component in your own layout. Choose Include demo (timer-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/timer/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/timer.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/timer-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/timer.json
```

`src/cult-ui/items/timer.ts`

Vite · `src/App.vue`

```ts
import { Timer } from './cult-ui/items/timer'
```

```vue
<script setup lang="ts">
import { Timer } from './cult-ui/items/timer'
</script>

<template>
  <Timer size="lg" :loading="true" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { Timer } from '~~/src/cult-ui/items/timer'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/timer`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { Timer } from 'cult-ui-vue/timer'
import 'cult-ui-vue/styles/timer.css'
```

```vue
<script setup lang="ts">
import { Timer } from 'cult-ui-vue/timer'
import 'cult-ui-vue/styles/timer.css'
</script>

<template>
  <Timer size="lg" :loading="true" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/timer-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./timer-demo.json
```

`src/cult-ui/examples/timer.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import TimerDemo from './cult-ui/examples/timer.vue'
</script>

<template>
  <TimerDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import TimerDemo from '~~/src/cult-ui/examples/timer.vue'
</script>

<template>
  <TimerDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `Timer`
- `loading?: boolean`
- `resetOnLoadingChange?: boolean`
- `format?: TimerFormat`
- `variant?: "default" | "ghost" | "outline" | "destructive"`
- `size?: "md" | "sm" | "lg"`
- `label?: string`
- `@tick (seconds: number, milliseconds: number) => void`
- `#default { elapsedTime, milliseconds, formattedTime, isRunning, reset, start, stop }`
- `#icon`

### `TimerRoot`
- `loading?: boolean`
- `size?: string`
- `variant?: string`
- `#default`

### `TimerDisplay`
- `time: string` (required)
- `label?: string`
- `size?: string`

### `TimerIcon`
- `loading?: boolean`
- `size?: string`
- `icon?: Component`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { Timer } from './cult-ui/items/timer'
import { ref, useTemplateRef } from 'vue'
import { RotateCcw } from '@lucide/vue'
const running = ref(false),
  timer = useTemplateRef('timer')
</script>
<template>
  <div class="cu-inline">
    <Timer ref="timer" size="lg" :loading="running" :reset-on-loading-change="false" /><button
      class="cu-action"
      @click="running = !running"
    >
      {{ running ? 'Pause' : 'Start' }}</button
    ><button class="cu-icon-btn" aria-label="Reset" @click="timer?.reset()">
      <RotateCcw :size="16" />
    </button>
  </div>
</template>
```

## Component source · `timer.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export * from '../shared/timer'
</script>
<script setup lang="ts">
import { TimerRoot, TimerDisplay, TimerIcon, useTimer, type TimerFormat } from '../shared/timer'
const props = withDefaults(
  defineProps<{
    loading?: boolean
    resetOnLoadingChange?: boolean
    format?: TimerFormat
    variant?: 'default' | 'ghost' | 'outline' | 'destructive'
    size?: 'sm' | 'md' | 'lg'
    label?: string
  }>(),
  { loading: false, resetOnLoadingChange: true },
)
const emit = defineEmits<{ tick: [seconds: number, milliseconds: number] }>()
const api = useTimer({
  loading: () => props.loading,
  format: () => props.format,
  resetOnLoadingChange: () => props.resetOnLoadingChange,
  onTick: (s, m) => emit('tick', s, m),
})
const { formattedTime, isRunning } = api
defineExpose(api)
</script>
<template>
  <TimerRoot :variant="variant" :size="size" :loading="isRunning">
    <slot v-bind="api">
      <slot name="icon"><TimerIcon :loading="isRunning" :size="size" /></slot>
      <TimerDisplay :label="label" :time="formattedTime.display" :size="size" />
    </slot>
  </TimerRoot>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
