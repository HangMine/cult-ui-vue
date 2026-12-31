# Collab Toolbar · Cult UI Vue

Group device controls, team avatars and actions in a toolbar that reports the selected tool.

Install collab-toolbar.json to use the component in your own layout. Choose Include demo (collab-toolbar-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/collab-toolbar/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/collab-toolbar.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/collab-toolbar-demo.json)

## Installation and dependencies

For source installs in Vite, add jsx() to the plugins in vite.config.ts. Keep your existing settings.

```sh
npm install -D @vitejs/plugin-vue-jsx
```

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'

export default defineConfig({ plugins: [vue(), jsx()] })
```

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/collab-toolbar.json
```

`src/cult-ui/items/collab-toolbar.ts`

Vite · `src/App.vue`

```ts
import { CollabToolbar } from './cult-ui/items/collab-toolbar'
```

```vue
<script setup lang="ts">
import { CollabToolbar } from './cult-ui/items/collab-toolbar'
</script>

<template>
  <CollabToolbar
    :groups="[['desktop', 'phone'], 'avatars', ['chat', 'layers']]"
    :avatars="[{ name: 'Alex', color: '#25826f' }]"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { CollabToolbar } from '~~/src/cult-ui/items/collab-toolbar'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/collab-toolbar`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { CollabToolbar } from 'cult-ui-vue/collab-toolbar'
import 'cult-ui-vue/styles/collab-toolbar.css'
```

```vue
<script setup lang="ts">
import { CollabToolbar } from 'cult-ui-vue/collab-toolbar'
import 'cult-ui-vue/styles/collab-toolbar.css'
</script>

<template>
  <CollabToolbar
    :groups="[['desktop', 'phone'], 'avatars', ['chat', 'layers']]"
    :avatars="[{ name: 'Alex', color: '#25826f' }]"
  />
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/collab-toolbar-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./collab-toolbar-demo.json
```

`src/cult-ui/examples/collab-toolbar.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import CollabToolbarDemo from './cult-ui/examples/collab-toolbar.vue'
</script>

<template>
  <CollabToolbarDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import CollabToolbarDemo from '~~/src/cult-ui/examples/collab-toolbar.vue'
</script>

<template>
  <CollabToolbarDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `CollabToolbar`
- `groups: ToolbarGroup[]` (required)
- `avatars?: Collaborator[]`
- `modelValue?: IconKey`
- `@select (key: IconKey) => void`
- `@update:modelValue (key: IconKey) => void`
- `#avatar { person }`
- `#default`

### `CollabToolbarIcon`
- `icon: IconKey` (required)

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { CollabToolbar } from './cult-ui/items/collab-toolbar'
import { ref } from 'vue'
const active = ref<
  | 'desktop'
  | 'phone'
  | 'compass'
  | 'chat'
  | 'layers'
  | 'upload'
  | 'chrome'
  | 'inbox'
  | 'toggle'
  | 'menu'
>('desktop')
</script>
<template>
  <div style="display: grid; justify-items: center; gap: 16px">
    <CollabToolbar
      v-model="active"
      :groups="[['desktop', 'phone', 'compass'], 'avatars', ['chat', 'layers', 'upload']]"
      :avatars="[
        { name: 'Jason Kim', color: '#3882bb' },
        { name: 'Nikki Li', color: '#df7142' },
        { name: 'Hiba', color: '#21a597' },
      ]"
    />
    <small role="status">Selected · {{ active }}</small>
  </div>
</template>
```

## Component source · `collab-toolbar.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export { icons, CollabToolbarIcon, CollabToolbarDivider } from '../shared/collab'
</script>
<script setup lang="ts">
import {
  CollabToolbarIcon,
  CollabToolbarDivider,
  type Collaborator,
  type IconKey,
  type ToolbarGroup,
} from '../shared/collab'
import CollabAvatar from './collab-avatar.vue'
defineProps<{ groups: ToolbarGroup[]; avatars?: Collaborator[]; modelValue?: IconKey }>()
const emit = defineEmits<{ 'update:modelValue': [key: IconKey]; select: [key: IconKey] }>()
function select(key: IconKey) {
  emit('update:modelValue', key)
  emit('select', key)
}
</script>
<template>
  <div class="cu-collab-toolbar" data-slot="collab-toolbar" role="group" aria-label="Collaboration">
    <template v-for="(group, i) in groups" :key="i">
      <CollabToolbarDivider v-if="i" />
      <div v-if="Array.isArray(group)" class="cu-tool-icons">
        <CollabToolbarIcon
          v-for="icon in group"
          :key="icon"
          :icon="icon"
          :aria-pressed="modelValue === icon"
          @click="select(icon)"
        />
      </div>
      <div v-else class="cu-tool-avatars">
        <template v-for="person in avatars" :key="person.name">
          <slot name="avatar" :person="person">
            <img
              v-if="person.imageUrl"
              width="24"
              height="24"
              :alt="person.name"
              :src="person.imageUrl"
              :title="person.name"
            />
            <CollabAvatar v-else :name="person.name" :color="person.color" />
          </slot>
        </template>
      </div>
    </template>
    <slot />
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
