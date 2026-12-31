# Neumorph Button · Cult UI Vue

Try soft-shadow confirm and cancel buttons and inspect the loading state after a click.

Install neumorph-button.json to use the component in your own layout. Choose Include demo (neumorph-button-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/neumorph-button/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/neumorph-button.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/neumorph-button-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/neumorph-button.json
```

`src/cult-ui/items/neumorph-button.ts`

Vite · `src/App.vue`

```ts
import { NeumorphButton } from './cult-ui/items/neumorph-button'
```

```vue
<script setup lang="ts">
import { NeumorphButton } from './cult-ui/items/neumorph-button'
</script>

<template>
  <NeumorphButton intent="primary">Continue</NeumorphButton>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { NeumorphButton } from '~~/src/cult-ui/items/neumorph-button'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/neumorph-button`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { NeumorphButton } from 'cult-ui-vue/neumorph-button'
import 'cult-ui-vue/styles/neumorph-button.css'
```

```vue
<script setup lang="ts">
import { NeumorphButton } from 'cult-ui-vue/neumorph-button'
import 'cult-ui-vue/styles/neumorph-button.css'
</script>

<template>
  <NeumorphButton intent="primary">Continue</NeumorphButton>
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/neumorph-button-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./neumorph-button-demo.json
```

`src/cult-ui/examples/neumorph-button.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import NeumorphButtonDemo from './cult-ui/examples/neumorph-button.vue'
</script>

<template>
  <NeumorphButtonDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import NeumorphButtonDemo from '~~/src/cult-ui/examples/neumorph-button.vue'
</script>

<template>
  <NeumorphButtonDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `NeumorphButton`
- `intent?: "default" | "secondary" | "primary" | "danger"`
- `size?: "large" | "medium" | "small"`
- `loading?: boolean`
- `disabled?: boolean`
- `fullWidth?: boolean`
- `type?: "reset" | "button" | "submit"`
- `@click (event: MouseEvent) => void`
- `#loading`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { NeumorphButton } from './cult-ui/items/neumorph-button'
import { ref, onBeforeUnmount } from 'vue'
const loading = ref(false)
let timer: ReturnType<typeof setTimeout>
function submit() {
  clearTimeout(timer)
  loading.value = true
  timer = setTimeout(() => (loading.value = false), 1400)
}
onBeforeUnmount(() => clearTimeout(timer))
</script>
<template>
  <div class="cu-inline">
    <NeumorphButton size="small" @click="loading = false">Cancel</NeumorphButton
    ><NeumorphButton size="small" intent="primary" :loading="loading" @click="submit"
      >Confirm</NeumorphButton
    >
  </div>
</template>
```

## Component source · `neumorph-button.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
withDefaults(
  defineProps<{
    intent?: 'default' | 'primary' | 'secondary' | 'danger'
    size?: 'small' | 'medium' | 'large'
    loading?: boolean
    disabled?: boolean
    fullWidth?: boolean
    type?: 'button' | 'submit' | 'reset'
  }>(),
  { intent: 'default', size: 'medium', type: 'button' },
)
const emit = defineEmits<{ click: [event: MouseEvent] }>()
</script>
<template>
  <button
    @click="emit('click', $event)"
    class="cu-press cu-neumorph"
    :type="type"
    :data-size="size"
    :data-intent="intent"
    :style="{ width: fullWidth ? '100%' : undefined }"
    :disabled="disabled || loading"
    :aria-busy="loading"
  >
    <span v-if="loading" class="cu-spinner" aria-hidden="true" /><slot v-if="loading" name="loading"
      >Loading</slot
    ><slot v-else />
  </button>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
