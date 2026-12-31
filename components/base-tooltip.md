# Base Tooltip · Cult UI Vue

Hover over a star or focus it with the keyboard to reveal a hint before toggling a favorite.

Install base-tooltip.json to use the component in your own layout. Choose Include demo (base-tooltip-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/base-tooltip/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/base-tooltip.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/base-tooltip-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/base-tooltip.json
```

`src/cult-ui/items/base-tooltip.ts`

Vite · `src/App.vue`

```ts
import { BaseTooltip } from './cult-ui/items/base-tooltip'
```

```vue
<script setup lang="ts">
import { BaseTooltip } from './cult-ui/items/base-tooltip'
</script>

<template>
  <BaseTooltip text="Add to favorites"><button>Save</button></BaseTooltip>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { BaseTooltip } from '~~/src/cult-ui/items/base-tooltip'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/base-tooltip`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { BaseTooltip } from 'cult-ui-vue/base-tooltip'
import 'cult-ui-vue/styles/base-tooltip.css'
```

```vue
<script setup lang="ts">
import { BaseTooltip } from 'cult-ui-vue/base-tooltip'
import 'cult-ui-vue/styles/base-tooltip.css'
</script>

<template>
  <BaseTooltip text="Add to favorites"><button>Save</button></BaseTooltip>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/base-tooltip-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./base-tooltip-demo.json
```

`src/cult-ui/examples/base-tooltip.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import BaseTooltipDemo from './cult-ui/examples/base-tooltip.vue'
</script>

<template>
  <BaseTooltipDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import BaseTooltipDemo from '~~/src/cult-ui/examples/base-tooltip.vue'
</script>

<template>
  <BaseTooltipDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `BaseTooltip`
- `text?: string`
- `delayDuration?: number`
- `side?: "top" | "bottom" | "right" | "left"`
- `sideOffset?: number`
- `align?: "end" | "start" | "center"`
- `alignOffset?: number`
- `#default`
- `#content`

### `TooltipProvider`
- `delayDuration?: number`
- `skipDelayDuration?: number`
- `disableHoverableContent?: boolean`
- `disableClosingTrigger?: boolean`
- `disabled?: boolean`
- `ignoreNonKeyboardFocus?: boolean`
- `content?: TooltipContentProps`
- `#default`

### `Tooltip`
- `defaultOpen?: boolean`
- `open?: boolean`
- `delayDuration?: number`
- `disableHoverableContent?: boolean`
- `disableClosingTrigger?: boolean`
- `disabled?: boolean`
- `ignoreNonKeyboardFocus?: boolean`
- `@update:open (value: boolean) => void`
- `#default { open }`

### `TooltipTrigger`
- `reference?: ReferenceElement`
- `asChild?: boolean`
- `as?: Component | AsTag`
- `#default`

### `TooltipContent`
- `side?: "top" | "bottom" | "right" | "left"`
- `sideOffset?: number`
- `align?: "end" | "start" | "center"`
- `alignOffset?: number`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { BaseTooltip } from './cult-ui/items/base-tooltip'
import { ref } from 'vue'
import { Star } from '@lucide/vue'
const favorite = ref(false)
</script>
<template>
  <BaseTooltip text="Add to favorites"
    ><button
      type="button"
      class="cu-action"
      aria-label="Favorite"
      :aria-pressed="favorite"
      @click="favorite = !favorite"
    >
      <Star :size="17" :fill="favorite ? 'currentColor' : 'transparent'" /></button
  ></BaseTooltip>
</template>
```

## Component source · `base-tooltip.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export { TooltipProvider, TooltipRoot as Tooltip, TooltipTrigger } from 'reka-ui'
export { default as TooltipContent } from '../shared/TooltipContent.vue'
</script>
<script setup lang="ts">
import { TooltipRoot, TooltipTrigger, TooltipProvider } from 'reka-ui'
import Content from '../shared/TooltipContent.vue'
withDefaults(
  defineProps<{
    text?: string
    delayDuration?: number
    side?: 'top' | 'bottom' | 'left' | 'right'
    sideOffset?: number
    align?: 'start' | 'center' | 'end'
    alignOffset?: number
  }>(),
  { delayDuration: 200, side: 'top', sideOffset: 6 },
)
</script>
<template>
  <TooltipProvider :delay-duration="delayDuration">
    <TooltipRoot
      ><TooltipTrigger as-child><slot /></TooltipTrigger
      ><Content :side="side" :side-offset="sideOffset" :align="align" :align-offset="alignOffset"
        ><slot name="content">{{ text }}</slot></Content
      ></TooltipRoot
    >
  </TooltipProvider>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
