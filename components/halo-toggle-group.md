# Halo Toggle Group · Cult UI Vue

Pick a text alignment with an icon group that keeps one option selected at a time.

Install halo-toggle-group.json to use the component in your own layout. Choose Include demo (halo-toggle-group-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/halo-toggle-group/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/halo-toggle-group.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/halo-toggle-group-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-toggle-group.json
```

`src/cult-ui/items/halo-toggle-group.ts`

Vite · `src/App.vue`

```ts
import { HaloToggleGroup } from './cult-ui/items/halo-toggle-group'
```

```vue
<script setup lang="ts">
import { HaloToggleGroup } from './cult-ui/items/halo-toggle-group'
</script>

<template>
  <HaloToggleGroup
    aria-label="Text alignment"
    default-value="left"
    :items="[{ value: 'left', label: 'Left' }, { value: 'right', label: 'Right' }]"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloToggleGroup } from '~~/src/cult-ui/items/halo-toggle-group'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-toggle-group`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloToggleGroup } from 'cult-ui-vue/halo-toggle-group'
import 'cult-ui-vue/styles/halo-toggle-group.css'
```

```vue
<script setup lang="ts">
import { HaloToggleGroup } from 'cult-ui-vue/halo-toggle-group'
import 'cult-ui-vue/styles/halo-toggle-group.css'
</script>

<template>
  <HaloToggleGroup
    aria-label="Text alignment"
    default-value="left"
    :items="[{ value: 'left', label: 'Left' }, { value: 'right', label: 'Right' }]"
  />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-toggle-group-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./halo-toggle-group-demo.json
```

`src/cult-ui/examples/halo-toggle-group.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloToggleGroupDemo from './cult-ui/examples/halo-toggle-group.vue'
</script>

<template>
  <HaloToggleGroupDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloToggleGroupDemo from '~~/src/cult-ui/examples/halo-toggle-group.vue'
</script>

<template>
  <HaloToggleGroupDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloToggleGroup`
- `items: { value: string; label: string; icon?: Component; disabled?: boolean; }[]` (required)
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
import { HaloToggleGroup } from './cult-ui/items/halo-toggle-group'
import { TextAlignStart, TextAlignCenter, TextAlignEnd } from '@lucide/vue'
const items = [
  { value: 'start', label: 'Align left', icon: TextAlignStart },
  { value: 'center', label: 'Center', icon: TextAlignCenter },
  { value: 'end', label: 'Align right', icon: TextAlignEnd },
]
</script>
<template>
  <HaloToggleGroup aria-label="Text alignment" :items="items" default-value="center" />
</template>
```

## Component source · `halo-toggle-group.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import HaloSegmented from './halo-segmented.vue'
import type { Component } from 'vue'
withDefaults(
  defineProps<{
    items: { value: string; label: string; icon?: Component; disabled?: boolean }[]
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
</script>
<template>
  <HaloSegmented
    class="cu-toggle-group"
    v-bind="$props"
    @update:model-value="emit('update:modelValue', $event)"
    @update:value="emit('update:value', $event)"
    @value-change="emit('valueChange', $event)"
  >
    <template #item="{ item, active }"
      ><slot name="item" :item="item" :active="active"
        ><component v-if="item.icon" :is="item.icon" :size="16" /><template v-else>{{
          item.label
        }}</template></slot
      ></template
    >
  </HaloSegmented>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
