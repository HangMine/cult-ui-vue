# Halo Progress · Cult UI Vue

Drag a slider to simulate upload progress and update the percentage beside the bar.

Install halo-progress.json to use the component in your own layout. Choose Include demo (halo-progress-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/halo-progress/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/halo-progress.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/halo-progress-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-progress.json
```

`src/cult-ui/items/halo-progress.ts`

Vite · `src/App.vue`

```ts
import { HaloProgress } from './cult-ui/items/halo-progress'
```

```vue
<script setup lang="ts">
import { HaloProgress } from './cult-ui/items/halo-progress'
</script>

<template>
  <HaloProgress label="Uploading" :value="68" show-value />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloProgress } from '~~/src/cult-ui/items/halo-progress'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-progress`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloProgress } from 'cult-ui-vue/halo-progress'
import 'cult-ui-vue/styles/halo-progress.css'
```

```vue
<script setup lang="ts">
import { HaloProgress } from 'cult-ui-vue/halo-progress'
import 'cult-ui-vue/styles/halo-progress.css'
</script>

<template>
  <HaloProgress label="Uploading" :value="68" show-value />
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-progress-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./halo-progress-demo.json
```

`src/cult-ui/examples/halo-progress.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloProgressDemo from './cult-ui/examples/halo-progress.vue'
</script>

<template>
  <HaloProgressDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloProgressDemo from '~~/src/cult-ui/examples/halo-progress.vue'
</script>

<template>
  <HaloProgressDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloProgress`
- `value?: number | null`
- `min?: number`
- `max?: number`
- `label?: string`
- `showValue?: boolean`
- `translucent?: boolean`
- `trackClassName?: string`
- `indicatorClassName?: string`
- `#label`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { HaloProgress } from './cult-ui/items/halo-progress'
import { ref } from 'vue'
const value = ref(67)
</script>
<template>
  <div style="width: min(290px, 100%); display: grid; gap: 18px">
    <HaloProgress label="Uploading assets" :value="value" show-value />
    <input type="range" aria-label="Upload progress" v-model.number="value" min="0" max="100" />
  </div>
</template>
```

## Component source · `halo-progress.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { computed, useId } from 'vue'
import { clamp } from '../shared/model'
const p = withDefaults(
  defineProps<{
    value?: number | null
    min?: number
    max?: number
    label?: string
    showValue?: boolean
    translucent?: boolean
    trackClassName?: string
    indicatorClassName?: string
  }>(),
  { min: 0, max: 100, translucent: true },
)
const id = useId()
const ratio = computed(() =>
  p.value == null ? null : clamp((p.value - p.min) / Math.max(0.00001, p.max - p.min), 0, 1),
)
</script>
<template>
  <div class="cu-progress">
    <div v-if="label || showValue || $slots.label" class="cu-progress-meta">
      <span :id="id"
        ><slot name="label">{{ label }}</slot></span
      >
      <span v-if="showValue && ratio !== null">{{ Math.round(ratio * 100) }}%</span>
    </div>
    <div
      class="cu-halo cu-progress-track"
      :data-solid="!translucent"
      :class="trackClassName"
      role="progressbar"
      :aria-valuemin="min"
      :aria-valuemax="max"
      :aria-valuenow="ratio !== null ? min + ratio * (max - min) : undefined"
      :aria-labelledby="label || $slots.label ? id : undefined"
      :aria-label="!label && !$slots.label ? 'Progress' : undefined"
    >
      <span
        class="cu-progress-meter"
        :class="indicatorClassName"
        :style="{ width: ratio === null ? '40%' : ratio * 100 + '%' }"
        :data-busy="ratio === null"
      />
    </div>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
