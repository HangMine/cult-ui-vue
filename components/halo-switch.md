# Halo Switch · Cult UI Vue

Toggle live updates with a labeled switch and bind the on or off state to a boolean.

Install halo-switch.json to use the component in your own layout. Choose Include demo (halo-switch-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/halo-switch/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/halo-switch.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/halo-switch-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-switch.json
```

`src/cult-ui/items/halo-switch.ts`

Vite · `src/App.vue`

```ts
import { HaloSwitch } from './cult-ui/items/halo-switch'
```

```vue
<script setup lang="ts">
import { HaloSwitch } from './cult-ui/items/halo-switch'
import { ref } from 'vue'
const enabled = ref(true)
</script>
<template>
  <label style="display: flex; align-items: center; gap: 14px; font-size: 14px; font-weight: 500">
    <HaloSwitch v-model="enabled" aria-label="Live updates" />Live updates
  </label>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloSwitch } from '~~/src/cult-ui/items/halo-switch'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-switch`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloSwitch } from 'cult-ui-vue/halo-switch'
import 'cult-ui-vue/styles/halo-switch.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/halo-switch.css'
import { HaloSwitch } from 'cult-ui-vue/halo-switch'
import { ref } from 'vue'
const enabled = ref(true)
</script>
<template>
  <label style="display: flex; align-items: center; gap: 14px; font-size: 14px; font-weight: 500">
    <HaloSwitch v-model="enabled" aria-label="Live updates" />Live updates
  </label>
</template>
```

### Source with demo

`Vue ^3.5.22` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-switch-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./halo-switch-demo.json
```

`src/cult-ui/examples/halo-switch.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloSwitchDemo from './cult-ui/examples/halo-switch.vue'
</script>

<template>
  <HaloSwitchDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloSwitchDemo from '~~/src/cult-ui/examples/halo-switch.vue'
</script>

<template>
  <HaloSwitchDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloSwitch`
- `modelValue?: boolean`
- `checked?: boolean`
- `defaultChecked?: boolean`
- `size?: "default" | "sm"`
- `translucent?: boolean`
- `disabled?: boolean`
- `required?: boolean`
- `name?: string`
- `value?: string`
- `@update:modelValue (v: boolean) => void`
- `@update:checked (v: boolean) => void`
- `@checkedChange (v: boolean) => void`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { HaloSwitch } from './cult-ui/items/halo-switch'
import { ref } from 'vue'
const enabled = ref(true)
</script>
<template>
  <label style="display: flex; align-items: center; gap: 14px; font-size: 14px; font-weight: 500">
    <HaloSwitch v-model="enabled" aria-label="Live updates" />Live updates
  </label>
</template>
```

## Component source · `halo-switch.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { SwitchRoot, SwitchThumb } from 'reka-ui'
import { useControllable } from '../shared/model'
const p = withDefaults(
  defineProps<{
    modelValue?: boolean
    checked?: boolean
    defaultChecked?: boolean
    size?: 'sm' | 'default'
    translucent?: boolean
    disabled?: boolean
    required?: boolean
    name?: string
    value?: string
  }>(),
  { checked: undefined, modelValue: undefined, size: 'default', translucent: true },
)
const emit = defineEmits<{
  'update:modelValue': [v: boolean]
  'update:checked': [v: boolean]
  checkedChange: [v: boolean]
}>()
const on = useControllable(
  () => p.modelValue ?? p.checked,
  !!p.defaultChecked,
  (v) => {
    emit('update:modelValue', v)
    emit('update:checked', v)
    emit('checkedChange', v)
  },
)
</script>
<template>
  <SwitchRoot
    v-model="on"
    :required="required"
    :disabled="disabled"
    :name="name"
    :value="value"
    class="cu-halo cu-switch"
    :data-solid="!translucent"
    :data-size="size"
  >
    <SwitchThumb class="cu-switch-thumb" />
  </SwitchRoot>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
