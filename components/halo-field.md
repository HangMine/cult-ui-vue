# Halo Field · Cult UI Vue

Connect a workspace label, input and help text, then try the invalid field state.

Install halo-field.json to use the component in your own layout. Choose Include demo (halo-field-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/halo-field/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/halo-field.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/halo-field-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-field.json
```

`src/cult-ui/items/halo-field.ts`

Vite · `src/App.vue`

```ts
import { HaloField } from './cult-ui/items/halo-field'
```

```vue
<script setup lang="ts">
import { HaloField, HaloFieldLabel, HaloFieldDescription } from './cult-ui/items/halo-field'
</script>

<template>
  <HaloField>
    <HaloFieldLabel for="team">Team</HaloFieldLabel>
    <input id="team" placeholder="Workspace name" />
    <HaloFieldDescription>Visible to your teammates.</HaloFieldDescription>
  </HaloField>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloField } from '~~/src/cult-ui/items/halo-field'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-field`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloField } from 'cult-ui-vue/halo-field'
import 'cult-ui-vue/styles/halo-field.css'
```

```vue
<script setup lang="ts">
import { HaloField, HaloFieldLabel, HaloFieldDescription } from 'cult-ui-vue/halo-field'
import 'cult-ui-vue/styles/halo-field.css'
</script>

<template>
  <HaloField>
    <HaloFieldLabel for="team">Team</HaloFieldLabel>
    <input id="team" placeholder="Workspace name" />
    <HaloFieldDescription>Visible to your teammates.</HaloFieldDescription>
  </HaloField>
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-field-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./halo-field-demo.json
```

`src/cult-ui/examples/halo-field.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloFieldDemo from './cult-ui/examples/halo-field.vue'
</script>

<template>
  <HaloFieldDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloFieldDemo from '~~/src/cult-ui/examples/halo-field.vue'
</script>

<template>
  <HaloFieldDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloField`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloFieldLabel`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloFieldTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloFieldContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloFieldDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HaloFieldError`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { HaloField, HaloFieldLabel, HaloFieldDescription, HaloFieldError } from './cult-ui/items/halo-field'
import { HaloInput } from './cult-ui/items/halo-input'
import { ref, useId, computed } from 'vue'
const id = useId(),
  name = ref('')
const invalid = computed(() => name.value.length > 0 && name.value.trim().length < 3)
</script>
<template>
  <HaloField style="max-width: 280px">
    <HaloFieldLabel :for="id">Workspace</HaloFieldLabel>
    <HaloInput
      :id="id"
      v-model="name"
      placeholder="Studio name"
      :aria-describedby="id + '-help'"
      :invalid="invalid"
    />
    <HaloFieldError v-if="invalid" :id="id + '-help'">Use at least three characters.</HaloFieldError>
    <HaloFieldDescription v-else :id="id + '-help'"
      >Visible to everyone on your team.</HaloFieldDescription
    >
  </HaloField>
</template>
```

## Component source · `halo-field.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { part } from '../shared/primitive'
export const HaloField = part('HaloField', 'div', 'cu-field')
export const HaloFieldContent = part('HaloFieldContent', 'div', 'cu-field-content')
export const HaloFieldTitle = part('HaloFieldTitle', 'div', 'cu-field-title')
export const HaloFieldLabel = part('HaloFieldLabel', 'label', 'cu-field-label')
export const HaloFieldDescription = part('HaloFieldDescription', 'p', 'cu-field-description')
export const HaloFieldError = part('HaloFieldError', 'div', 'cu-field-error', { role: 'alert' })
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
