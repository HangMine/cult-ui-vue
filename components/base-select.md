# Base Select · Cult UI Vue

Try a theme selector with light, dark and system options and a default selection.

Install base-select.json to use the component in your own layout. Choose Include demo (base-select-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/base-select/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/base-select.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/base-select-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/base-select.json
```

`src/cult-ui/items/base-select.ts`

Vite · `src/App.vue`

```ts
import { BaseSelect } from './cult-ui/items/base-select'
```

```vue
<script setup lang="ts">
import { BaseSelect } from './cult-ui/items/base-select'
</script>
<template>
  <BaseSelect
    default-value="light"
    label="Theme"
    :items="[
      { label: 'Light', value: 'light' },
      { label: 'Dark', value: 'dark' },
      { label: 'System', value: 'system' },
    ]"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { BaseSelect } from '~~/src/cult-ui/items/base-select'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/base-select`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { BaseSelect } from 'cult-ui-vue/base-select'
import 'cult-ui-vue/styles/base-select.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/base-select.css'
import { BaseSelect } from 'cult-ui-vue/base-select'
</script>
<template>
  <BaseSelect
    default-value="light"
    label="Theme"
    :items="[
      { label: 'Light', value: 'light' },
      { label: 'Dark', value: 'dark' },
      { label: 'System', value: 'system' },
    ]"
  />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/base-select-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./base-select-demo.json
```

`src/cult-ui/examples/base-select.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import BaseSelectDemo from './cult-ui/examples/base-select.vue'
</script>

<template>
  <BaseSelectDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import BaseSelectDemo from '~~/src/cult-ui/examples/base-select.vue'
</script>

<template>
  <BaseSelectDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `BaseSelect`
- `modelValue?: string`
- `value?: string`
- `defaultValue?: string`
- `items?: { value: string; label: string; disabled?: boolean; }[]`
- `placeholder?: string`
- `label?: string`
- `disabled?: boolean`
- `name?: string`
- `required?: boolean`
- `@update:modelValue (v: string) => void`
- `@update:value (v: string) => void`
- `@openChange (open: boolean) => void`
- `@valueChange (v: string) => void`
- `#default { value }`
- `#item { item }`

### `Select`
- `open?: boolean`
- `defaultOpen?: boolean`
- `defaultValue?: T | T[]`
- `modelValue?: T | T[]`
- `nullableValue?: string`
- `by?: string | ((a: T, b: T) => boolean)`
- `dir?: Direction`
- `multiple?: boolean`
- `autocomplete?: string`
- `disabled?: boolean`
- `name?: string`
- `required?: boolean`
- `@update:modelValue (value: T) => void`
- `@update:open (value: boolean) => void`

### `SelectGroup`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `SelectSeparator`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `SelectLabel`
- `for?: string`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `SelectItem`
- `value: string` (required)
- `disabled?: boolean`
- `label?: string`
- `index?: number`
- `#default`

### `SelectContent`
- `alignItemWithTrigger?: boolean`
- `side?: "top" | "bottom" | "right" | "left"`
- `sideOffset?: number`
- `align?: "end" | "start" | "center"`
- `alignOffset?: number`
- `position?: "popper" | "item-aligned"`

### `SelectTrigger`
- `size?: string`
- `#default`
- `#trailing`

### `SelectValue`
- `placeholder?: string`

### `SelectScrollDownButton`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `SelectScrollUpButton`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { BaseSelect } from './cult-ui/items/base-select'
</script>
<template>
  <BaseSelect
    default-value="light"
    label="Theme"
    :items="[
      { label: 'Light', value: 'light' },
      { label: 'Dark', value: 'dark' },
      { label: 'System', value: 'system' },
    ]"
  />
</template>
```

## Component source · `base-select.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { SelectRoot } from 'reka-ui'
import { SelectTrigger, SelectContent, SelectItem, SelectValue } from '../shared/select'
import { useControllable } from '../shared/model'
const p = defineProps<{
  modelValue?: string
  value?: string
  defaultValue?: string
  items?: { value: string; label: string; disabled?: boolean }[]
  placeholder?: string
  label?: string
  disabled?: boolean
  name?: string
  required?: boolean
}>()
const emit = defineEmits<{
  'update:modelValue': [v: string]
  'update:value': [v: string]
  valueChange: [v: string]
  openChange: [open: boolean]
}>()
const current = useControllable(
  () => p.modelValue ?? p.value,
  p.defaultValue ?? '',
  (v) => {
    emit('update:modelValue', v)
    emit('update:value', v)
    emit('valueChange', v)
  },
)
</script>
<script lang="ts">
export {
  SelectRoot as Select,
  SelectGroup,
  SelectSeparator,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectLabel,
} from 'reka-ui'
export { SelectTrigger, SelectContent, SelectItem, SelectValue } from '../shared/select'
</script>
<template>
  <SelectRoot
    v-model="current"
    :name="name"
    :disabled="disabled"
    :required="required"
    @update:open="emit('openChange', $event)"
  >
    <slot :value="current">
      <SelectTrigger :aria-label="label || placeholder || 'Choose an option'">
        <SelectValue :placeholder="placeholder || 'Select an option'"
      /></SelectTrigger>
      <SelectContent>
        <SelectItem
          v-for="option in items"
          :key="option.value"
          :value="option.value"
          :disabled="option.disabled"
          ><slot name="item" :item="option">{{ option.label }}</slot></SelectItem
        >
      </SelectContent>
    </slot>
  </SelectRoot>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
