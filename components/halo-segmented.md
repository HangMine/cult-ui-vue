# Halo Segmented · Cult UI Vue

Switch between day, week and month views with a sliding selection indicator.

Install halo-segmented.json to use the component in your own layout. Choose Include demo (halo-segmented-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/halo-segmented/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/halo-segmented.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/halo-segmented-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-segmented.json
```

`src/cult-ui/items/halo-segmented.ts`

Vite · `src/App.vue`

```ts
import { HaloSegmented } from './cult-ui/items/halo-segmented'
```

```vue
<script setup lang="ts">
import { HaloSegmented } from './cult-ui/items/halo-segmented'
import { ref } from 'vue'
const period = ref('week')
const periods = ['Day', 'Week', 'Month'].map((label) => ({ label, value: label.toLowerCase() }))
</script>
<template>
  <HaloSegmented v-model="period" aria-label="Period" :items="periods" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloSegmented } from '~~/src/cult-ui/items/halo-segmented'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-segmented`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloSegmented } from 'cult-ui-vue/halo-segmented'
import 'cult-ui-vue/styles/halo-segmented.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/halo-segmented.css'
import { HaloSegmented } from 'cult-ui-vue/halo-segmented'
import { ref } from 'vue'
const period = ref('week')
const periods = ['Day', 'Week', 'Month'].map((label) => ({ label, value: label.toLowerCase() }))
</script>
<template>
  <HaloSegmented v-model="period" aria-label="Period" :items="periods" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-segmented-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./halo-segmented-demo.json
```

`src/cult-ui/examples/halo-segmented.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloSegmentedDemo from './cult-ui/examples/halo-segmented.vue'
</script>

<template>
  <HaloSegmentedDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloSegmentedDemo from '~~/src/cult-ui/examples/halo-segmented.vue'
</script>

<template>
  <HaloSegmentedDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloSegmented`
- `items: { value: string; label: string; disabled?: boolean; icon?: Component; }[]` (required)
- `modelValue?: string`
- `value?: string`
- `defaultValue?: string`
- `translucent?: boolean`
- `disabled?: boolean`
- `@update:modelValue (v: string) => void`
- `@update:value (v: string) => void`
- `@valueChange (v: string) => void`
- `#item { item, active }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { HaloSegmented } from './cult-ui/items/halo-segmented'
import { ref } from 'vue'
const period = ref('week')
const periods = ['Day', 'Week', 'Month'].map((label) => ({ label, value: label.toLowerCase() }))
</script>
<template>
  <HaloSegmented v-model="period" aria-label="Period" :items="periods" />
</template>
```

## Component source · `halo-segmented.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { ToggleGroupRoot, ToggleGroupItem } from 'reka-ui'
import { useControllable } from '../shared/model'
import type { Component } from 'vue'
const props = withDefaults(
  defineProps<{
    items: { value: string; label: string; disabled?: boolean; icon?: Component }[]
    modelValue?: string
    value?: string
    defaultValue?: string
    translucent?: boolean
    disabled?: boolean
  }>(),
  { translucent: true },
)
const emit = defineEmits<{
  'update:modelValue': [v: string]
  'update:value': [v: string]
  valueChange: [v: string]
}>()
const current = useControllable(
  () => props.modelValue ?? props.value,
  props.defaultValue ?? props.items.find((t) => !t.disabled)?.value ?? '',
  (v) => {
    emit('update:modelValue', v)
    emit('update:value', v)
    emit('valueChange', v)
  },
)
</script>
<template>
  <ToggleGroupRoot
    class="cu-halo cu-segmented"
    :data-solid="!translucent"
    type="single"
    :disabled="disabled"
    :model-value="current"
    @update:model-value="
      (v) => {
        if (typeof v === 'string' && v) current = v
      }
    "
  >
    <ToggleGroupItem
      v-for="item in items"
      :key="item.value"
      :value="item.value"
      :disabled="disabled || item.disabled"
      :aria-label="item.label"
    >
      <slot name="item" :item="item" :active="current === item.value"
        ><component v-if="item.icon" :is="item.icon" :size="15" />{{ item.label }}</slot
      >
    </ToggleGroupItem>
  </ToggleGroupRoot>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
