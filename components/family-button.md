# Family Button · Cult UI Vue

Expand a button into a compact action menu and show the chosen action when it closes.

Install family-button.json to use the component in your own layout. Choose Include demo (family-button-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/family-button/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/family-button.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/family-button-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/family-button.json
```

`src/cult-ui/items/family-button.ts`

Vite · `src/App.vue`

```ts
import { FamilyButton } from './cult-ui/items/family-button'
```

```vue
<script setup lang="ts">
import { FamilyButton } from './cult-ui/items/family-button'
</script>

<template>
  <FamilyButton v-slot="{ close }">
    <button @click="close">Save changes</button>
  </FamilyButton>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { FamilyButton } from '~~/src/cult-ui/items/family-button'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/family-button`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { FamilyButton } from 'cult-ui-vue/family-button'
import 'cult-ui-vue/styles/family-button.css'
```

```vue
<script setup lang="ts">
import { FamilyButton } from 'cult-ui-vue/family-button'
import 'cult-ui-vue/styles/family-button.css'
</script>

<template>
  <FamilyButton v-slot="{ close }">
    <button @click="close">Save changes</button>
  </FamilyButton>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/family-button-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./family-button-demo.json
```

`src/cult-ui/examples/family-button.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import FamilyButtonDemo from './cult-ui/examples/family-button.vue'
</script>

<template>
  <FamilyButtonDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import FamilyButtonDemo from '~~/src/cult-ui/examples/family-button.vue'
</script>

<template>
  <FamilyButtonDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `FamilyButton`
- `expanded?: boolean`
- `defaultExpanded?: boolean`
- `size?: number`
- `label?: string`
- `@update:expanded (value: boolean) => void`
- `@expandedChange (value: boolean) => void`
- `#default { close, expanded }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { FamilyButton } from './cult-ui/items/family-button'
import { ref } from 'vue'
import { Bookmark, Heart, Star } from '@lucide/vue'
const actions = { Bookmark, Favorite: Heart, Star }
const selected = ref(''),
  open = ref(false)
function select(item: string, close: () => void) {
  selected.value = item
  close()
}
</script>
<template>
  <FamilyButton v-slot="{ close }" @expanded-change="open = $event">
    <div style="display: grid; gap: 5px; padding: 10px">
      <button
        v-for="(icon, item) in actions"
        type="button"
        :key="item"
        class="cu-action cu-subtle"
        @click="select(item, close)"
      >
        <component :is="icon" :size="15" />{{ item }}
      </button>
    </div>
  </FamilyButton>
  <div v-if="selected && !open" role="status" style="font-size: 13px; margin-left: 12px">
    {{ selected }}
  </div>
</template>
```

## Component source · `family-button.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { useControllable } from '../shared/model'
import { useId, useTemplateRef } from 'vue'
const p = withDefaults(
  defineProps<{ expanded?: boolean; defaultExpanded?: boolean; size?: number; label?: string }>(),
  { expanded: undefined, defaultExpanded: false, size: 200, label: 'Actions' },
)
const emit = defineEmits<{ 'update:expanded': [value: boolean]; expandedChange: [value: boolean] }>()
const open = useControllable(
  () => p.expanded,
  p.defaultExpanded,
  (v) => {
    emit('update:expanded', v)
    emit('expandedChange', v)
  },
)
const trigger = useTemplateRef('trigger')
const id = useId()
function close() {
  open.value = false
  trigger.value?.focus()
}
</script>
<template>
  <div
    class="cu-family-btn"
    :style="{ '--family-size': Math.max(size, 52) + 'px' }"
    :data-open="open"
    @keydown.esc.stop="close"
  >
    <button
      type="button"
      :aria-label="label"
      :aria-expanded="open"
      :aria-controls="id"
      class="cu-family-plus"
      ref="trigger"
      @click="open = !open"
    >
      <Plus :size="26" />
    </button>
    <div class="cu-family-body" :id="id" :inert="!open" :aria-hidden="!open">
      <slot :close="close" :expanded="open" />
    </div>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
