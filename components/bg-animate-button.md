# Bg Animate Button · Cult UI Vue

Cycle through animated gradient palettes by pressing a single button.

Install bg-animate-button.json to use the component in your own layout. Choose Include demo (bg-animate-button-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/bg-animate-button/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/bg-animate-button.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/bg-animate-button-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-animate-button.json
```

`src/cult-ui/items/bg-animate-button.ts`

Vite · `src/App.vue`

```ts
import { BgAnimateButton } from './cult-ui/items/bg-animate-button'
```

```vue
<script setup lang="ts">
import { BgAnimateButton } from './cult-ui/items/bg-animate-button'
</script>

<template>
  <BgAnimateButton gradient="ocean">Try it</BgAnimateButton>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { BgAnimateButton } from '~~/src/cult-ui/items/bg-animate-button'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/bg-animate-button`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { BgAnimateButton } from 'cult-ui-vue/bg-animate-button'
import 'cult-ui-vue/styles/bg-animate-button.css'
```

```vue
<script setup lang="ts">
import { BgAnimateButton } from 'cult-ui-vue/bg-animate-button'
import 'cult-ui-vue/styles/bg-animate-button.css'
</script>

<template>
  <BgAnimateButton gradient="ocean">Try it</BgAnimateButton>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-animate-button-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./bg-animate-button-demo.json
```

`src/cult-ui/examples/bg-animate-button.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import BgAnimateButtonDemo from './cult-ui/examples/bg-animate-button.vue'
</script>

<template>
  <BgAnimateButtonDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import BgAnimateButtonDemo from '~~/src/cult-ui/examples/bg-animate-button.vue'
</script>

<template>
  <BgAnimateButtonDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `BgAnimateButton`
- `variant?: "ghost" | "destructive" | "success" | "secondary" | "primary"`
- `size?: "default" | "sm" | "lg"`
- `shadow?: "flat" | "soft" | "base" | "deep" | "deeper"`
- `rounded?: "sm" | "base" | "full" | "xl" | "2xl" | "3xl" | "xs"`
- `asChild?: boolean`
- `showBackground?: boolean`
- `animation?: "spin" | "pulse" | "spin-slow" | "spin-fast"`
- `gradient?: "default" | "ocean" | "sunset" | "sunrise" | "candy" | "forest" | "nebula"`
- `@click (event: MouseEvent) => void`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { BgAnimateButton } from './cult-ui/items/bg-animate-button'
import { Sparkles } from '@lucide/vue'
import { ref } from 'vue'
const colors = ['candy', 'ocean', 'forest', 'sunrise', 'sunset', 'nebula'] as const
const current = ref(0)
</script>
<template>
  <BgAnimateButton :gradient="colors[current]" @click="current = (current + 1) % colors.length"
    ><Sparkles :size="16" />Try another</BgAnimateButton
  >
</template>
```

## Component source · `bg-animate-button.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { Primitive as Base } from 'reka-ui'
import { withNativeAttrs } from '../shared/native-attrs'
const Primitive = withNativeAttrs('button', Base)
const radii = {
  full: '999px',
  xl: '12px',
  '2xl': '16px',
  '3xl': '24px',
  sm: '6px',
  xs: '3px',
  base: '8px',
}
withDefaults(
  defineProps<{
    variant?: 'primary' | 'success' | 'secondary' | 'destructive' | 'ghost'
    size?: 'sm' | 'lg' | 'default'
    shadow?: 'flat' | 'soft' | 'base' | 'deep' | 'deeper'
    rounded?: keyof typeof radii
    asChild?: boolean
    showBackground?: boolean
    animation?: 'spin' | 'pulse' | 'spin-slow' | 'spin-fast'
    gradient?: 'sunrise' | 'ocean' | 'candy' | 'default' | 'forest' | 'sunset' | 'nebula'
  }>(),
  { size: 'default', variant: 'primary', shadow: 'soft', rounded: 'full', animation: 'spin' },
)
const emit = defineEmits<{ click: [event: MouseEvent] }>()
</script>
<template>
  <Primitive
    @click="emit('click', $event)"
    as="button"
    :type="asChild ? undefined : 'button'"
    :as-child="asChild"
    class="cu-press cu-bg-btn"
    :data-variant="variant"
    :data-size="size"
    :data-shadow="shadow"
    :data-anim="animation"
    :data-gradient="gradient || (showBackground ? 'forest' : undefined)"
    :style="{ borderRadius: radii[rounded] }"
    ><slot>Button</slot></Primitive
  >
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
