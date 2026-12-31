# Halo Select · Cult UI Vue

Choose a city with the keyboard or pointer and try the animated menu and focus ring.

Install halo-select.json to use the component in your own layout. Choose Include demo (halo-select-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/halo-select/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/halo-select.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/halo-select-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-select.json
```

`src/cult-ui/items/halo-select.ts`

Vite · `src/App.vue`

```ts
import { HaloSelect } from './cult-ui/items/halo-select'
```

```vue
<script setup lang="ts">
import { HaloSelect } from './cult-ui/items/halo-select'
import { ref } from 'vue'
const region = ref('fra')
const regions = [
  { value: 'sfo', label: 'San Francisco' },
  { value: 'fra', label: 'Frankfurt' },
  { value: 'hkg', label: 'Hong Kong' },
  { value: 'syd', label: 'Sydney', disabled: true },
]
</script>
<template>
  <HaloSelect v-model="region" :items="regions" label="Region" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloSelect } from '~~/src/cult-ui/items/halo-select'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-select`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloSelect } from 'cult-ui-vue/halo-select'
import 'cult-ui-vue/styles/halo-select.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/halo-select.css'
import { HaloSelect } from 'cult-ui-vue/halo-select'
import { ref } from 'vue'
const region = ref('fra')
const regions = [
  { value: 'sfo', label: 'San Francisco' },
  { value: 'fra', label: 'Frankfurt' },
  { value: 'hkg', label: 'Hong Kong' },
  { value: 'syd', label: 'Sydney', disabled: true },
]
</script>
<template>
  <HaloSelect v-model="region" :items="regions" label="Region" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-select-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./halo-select-demo.json
```

`src/cult-ui/examples/halo-select.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloSelectDemo from './cult-ui/examples/halo-select.vue'
</script>

<template>
  <HaloSelectDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloSelectDemo from '~~/src/cult-ui/examples/halo-select.vue'
</script>

<template>
  <HaloSelectDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloSelect`
- `modelValue?: string`
- `value?: string`
- `defaultValue?: string`
- `name?: string`
- `required?: boolean`
- `items?: { value: string; label: string; disabled?: boolean; }[]`
- `label?: string`
- `placeholder?: string`
- `translucent?: boolean`
- `isLoading?: boolean`
- `showSelectionFlash?: boolean`
- `disabled?: boolean`
- `@update:modelValue (v: string) => void`
- `@update:value (v: string) => void`
- `@openChange (open: boolean) => void`
- `@valueChange (v: string) => void`
- `#default { value }`
- `#item { item }`

### `HaloSelectTrigger`
- `size?: string`
- `#default`
- `#trailing`

### `HaloSelectValue`
- `placeholder?: string`

### `HaloSelectContent`
- `alignItemWithTrigger?: boolean`
- `side?: "top" | "bottom" | "right" | "left"`
- `sideOffset?: number`
- `align?: "end" | "start" | "center"`
- `alignOffset?: number`
- `position?: "popper" | "item-aligned"`

### `HaloSelectItem`
- `value: string` (required)
- `disabled?: boolean`
- `label?: string`
- `index?: number`
- `#default`

### `HaloSelectLabel`
- `for?: string`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `HaloSelectGroup`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `HaloSelectSeparator`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `HaloSelectScrollUpButton`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `HaloSelectScrollDownButton`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { HaloSelect } from './cult-ui/items/halo-select'
import { ref } from 'vue'
const region = ref('fra')
const regions = [
  { value: 'sfo', label: 'San Francisco' },
  { value: 'fra', label: 'Frankfurt' },
  { value: 'hkg', label: 'Hong Kong' },
  { value: 'syd', label: 'Sydney', disabled: true },
]
</script>
<template>
  <HaloSelect v-model="region" :items="regions" label="Region" />
</template>
```

## Component source · `halo-select.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export {
  SelectGroup as HaloSelectGroup,
  SelectSeparator as HaloSelectSeparator,
  SelectLabel as HaloSelectLabel,
  SelectScrollUpButton as HaloSelectScrollUpButton,
  SelectScrollDownButton as HaloSelectScrollDownButton,
} from 'reka-ui'
export {
  SelectTrigger as HaloSelectTrigger,
  SelectContent as HaloSelectContent,
  SelectItem as HaloSelectItem,
  SelectValue as HaloSelectValue,
  HaloSelectTrailingIndicator,
} from '../shared/select'
</script>
<script setup lang="ts">
import { provide, ref, onBeforeUnmount } from 'vue'
import { useReducedMotion } from '../shared/motion'
import BaseSelect from './base-select.vue'
import { haloKey } from '../shared/select'
const props = withDefaults(
  defineProps<{
    modelValue?: string
    value?: string
    defaultValue?: string
    name?: string
    required?: boolean
    items?: { value: string; label: string; disabled?: boolean }[]
    label?: string
    placeholder?: string
    translucent?: boolean
    isLoading?: boolean
    showSelectionFlash?: boolean
    disabled?: boolean
  }>(),
  { showSelectionFlash: true },
)
const emit = defineEmits<{
  'update:modelValue': [v: string]
  'update:value': [v: string]
  valueChange: [v: string]
  openChange: [open: boolean]
}>()
const reduced = useReducedMotion()
const confirmed = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
function confirmSelection(value: string) {
  emit('valueChange', value)
  clearTimeout(timer)
  confirmed.value = props.showSelectionFlash && !reduced.value
  if (confirmed.value)
    timer = setTimeout(() => {
      confirmed.value = false
    }, 560)
}
onBeforeUnmount(() => clearTimeout(timer))
provide(haloKey, {
  get translucent() {
    return props.translucent
  },
  get placeholder() {
    return props.placeholder
  },
  get isLoading() {
    return props.isLoading
  },
  get confirmed() {
    return confirmed.value && props.showSelectionFlash && !reduced.value
  },
})
</script>
<template>
  <BaseSelect
    :model-value="modelValue"
    :value="value"
    :default-value="defaultValue"
    :name="name"
    :required="required"
    @update:model-value="emit('update:modelValue', $event)"
    @update:value="emit('update:value', $event)"
    @value-change="confirmSelection"
    @open-change="emit('openChange', $event)"
    :items="items"
    :label="label"
    :placeholder="placeholder"
    :disabled="disabled || isLoading"
  >
    <template v-if="$slots.default" #default="props"><slot v-bind="props" /></template>
    <template v-if="$slots.item" #item="props"><slot name="item" v-bind="props" /></template>
  </BaseSelect>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
