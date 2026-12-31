# Collab Avatar · Cult UI Vue

Render names as color-coded initials for collaborators who have no profile image.

Install collab-avatar.json to use the component in your own layout. Choose Include demo (collab-avatar-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/collab-avatar/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/collab-avatar.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/collab-avatar-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/collab-avatar.json
```

`src/cult-ui/items/collab-avatar.ts`

Vite · `src/App.vue`

```ts
import { CollabAvatar } from './cult-ui/items/collab-avatar'
```

```vue
<script setup lang="ts">
import { CollabAvatar } from './cult-ui/items/collab-avatar'
</script>
<template>
  <div class="cu-inline">
    <CollabAvatar
      v-for="(name, i) in ['Daniel Lo', 'Mei Wong', 'Lee', 'Taylor Jensen']"
      :key="name"
      :name="name"
      :size="48"
      :color="['#8461da', '#dc3b6e', '#22946e', '#327bdb'][i]"
    />
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { CollabAvatar } from '~~/src/cult-ui/items/collab-avatar'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/collab-avatar`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { CollabAvatar } from 'cult-ui-vue/collab-avatar'
import 'cult-ui-vue/styles/collab-avatar.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/collab-avatar.css'
import { CollabAvatar } from 'cult-ui-vue/collab-avatar'
</script>
<template>
  <div class="cu-inline">
    <CollabAvatar
      v-for="(name, i) in ['Daniel Lo', 'Mei Wong', 'Lee', 'Taylor Jensen']"
      :key="name"
      :name="name"
      :size="48"
      :color="['#8461da', '#dc3b6e', '#22946e', '#327bdb'][i]"
    />
  </div>
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/collab-avatar-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./collab-avatar-demo.json
```

`src/cult-ui/examples/collab-avatar.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import CollabAvatarDemo from './cult-ui/examples/collab-avatar.vue'
</script>

<template>
  <CollabAvatarDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import CollabAvatarDemo from '~~/src/cult-ui/examples/collab-avatar.vue'
</script>

<template>
  <CollabAvatarDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `CollabAvatar`
- `name: string` (required)
- `color?: string`
- `size?: number`
- `className?: string`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { CollabAvatar } from './cult-ui/items/collab-avatar'
</script>
<template>
  <div class="cu-inline">
    <CollabAvatar
      v-for="(name, i) in ['Daniel Lo', 'Mei Wong', 'Lee', 'Taylor Jensen']"
      :key="name"
      :name="name"
      :size="48"
      :color="['#8461da', '#dc3b6e', '#22946e', '#327bdb'][i]"
    />
  </div>
</template>
```

## Component source · `collab-avatar.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { computed } from 'vue'
const p = withDefaults(
  defineProps<{ name: string; color?: string; size?: number; className?: string }>(),
  { color: '#4f46e5', size: 24 },
)
const initials = computed(() => {
  const words = p.name.trim().split(/\s+/)
  return (
    words.length > 1
      ? words
          .slice(0, 2)
          .map((w) => [...w][0])
          .join('')
      : Array.from(words[0] ?? '')
          .slice(0, 2)
          .join('')
  ).toUpperCase()
})
</script>
<template>
  <span
    data-slot="collab-avatar"
    class="cu-collab-avatar"
    :class="className"
    :title="name"
    role="img"
    :aria-label="name"
    :style="{
      '--person': color,
      width: size + 'px',
      height: size + 'px',
      fontSize: size * 0.38 + 'px',
    }"
    ><span aria-hidden="true">{{ initials }}</span></span
  >
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
