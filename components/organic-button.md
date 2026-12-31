# Organic Button · Cult UI Vue

Simulate saving an item to a library and see the icon and textured fill change.

Install organic-button.json to use the component in your own layout. Choose Include demo (organic-button-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/organic-button/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/organic-button.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/organic-button-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/organic-button.json
```

`src/cult-ui/items/organic-button.ts`

Vite · `src/App.vue`

```ts
import { OrganicButton } from './cult-ui/items/organic-button'
```

```vue
<script setup lang="ts">
import { OrganicButton } from './cult-ui/items/organic-button'
</script>

<template>
  <OrganicButton label="Add to library" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { OrganicButton } from '~~/src/cult-ui/items/organic-button'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/organic-button`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { OrganicButton } from 'cult-ui-vue/organic-button'
import 'cult-ui-vue/styles/organic-button.css'
```

```vue
<script setup lang="ts">
import { OrganicButton } from 'cult-ui-vue/organic-button'
import 'cult-ui-vue/styles/organic-button.css'
</script>

<template>
  <OrganicButton label="Add to library" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/organic-button-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./organic-button-demo.json
```

`src/cult-ui/examples/organic-button.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import OrganicButtonDemo from './cult-ui/examples/organic-button.vue'
</script>

<template>
  <OrganicButtonDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import OrganicButtonDemo from '~~/src/cult-ui/examples/organic-button.vue'
</script>

<template>
  <OrganicButtonDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `OrganicButton`
- `asChild?: boolean`
- `label?: string`
- `href?: string`
- `icon?: Component`
- `variantColor?: "secondary" | "primary" | "dither" | "toggleOff"`
- `animationSpeed?: "slow" | "normal" | "fast"`
- `size?: "md" | "sm" | "lg"`
- `@click (event: MouseEvent) => void`
- `#default`
- `#icon`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { OrganicButton } from './cult-ui/items/organic-button'
import { Plus, Check } from '@lucide/vue'
import { ref } from 'vue'
const added = ref(false)
</script>
<template>
  <OrganicButton
    :label="added ? 'Added to library' : 'Add to library'"
    :variant-color="added ? 'dither' : 'primary'"
    :icon="added ? Check : Plus"
    @click="added = !added"
  />
</template>
```

## Component source · `organic-button.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { Primitive as Base } from 'reka-ui'
import { withNativeAttrs } from '../shared/native-attrs'
const Primitive = withNativeAttrs('a', Base)
import type { Component } from 'vue'
withDefaults(
  defineProps<{
    asChild?: boolean
    label?: string
    href?: string
    icon?: Component
    variantColor?: 'primary' | 'secondary' | 'dither' | 'toggleOff'
    animationSpeed?: 'slow' | 'normal' | 'fast'
    size?: 'sm' | 'md' | 'lg'
  }>(),
  { variantColor: 'primary', animationSpeed: 'normal', size: 'md' },
)
const emit = defineEmits<{ click: [event: MouseEvent] }>()
</script>
<template>
  <Primitive
    @click="emit('click', $event)"
    :as="href ? 'a' : 'button'"
    :as-child="asChild"
    :type="href || asChild ? undefined : 'button'"
    :href="href"
    class="cu-organic-btn"
    :data-size="size"
    :data-speed="animationSpeed"
    :data-color="variantColor"
  >
    <slot v-if="asChild" />
    <template v-else>
      <span class="cu-organic-base"
        ><slot>{{ label }}</slot></span
      >
      <svg class="cu-organic-end" aria-hidden="true" viewBox="0 0 18 40">
        <path
          d="M10.899 0H0V40H2C4.40603 40 6.55968 38.5075 7.4045 36.2547L17.4533 9.45786C19.1694 4.88161 15.7864 0 10.899 0Z"
        />
      </svg>
      <span class="cu-organic-arrow">
        <svg class="cu-organic-start" aria-hidden="true" viewBox="0 0 18 40">
          <path
            d="M7.101 40H18V0H16C13.594 0 11.4403 1.49249 10.5955 3.74532L0.546698 30.5421C-1.1694 35.1184 2.21356 40 7.101 40Z"
          />
        </svg>
        <span
          ><slot name="icon"><component :is="icon || ArrowUpRight" size="1.12em" /></slot
        ></span>
      </span>
    </template>
  </Primitive>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
