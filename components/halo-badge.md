# Halo Badge · Cult UI Vue

Compare status badges and increase the counter to see how the badge fits extra digits.

Install halo-badge.json to use the component in your own layout. Choose Include demo (halo-badge-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/halo-badge/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/halo-badge.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/halo-badge-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-badge.json
```

`src/cult-ui/items/halo-badge.ts`

Vite · `src/App.vue`

```ts
import { HaloBadge } from './cult-ui/items/halo-badge'
```

```vue
<script setup lang="ts">
import { HaloBadge } from './cult-ui/items/halo-badge'
</script>

<template>
  <HaloBadge live variant="success">Online</HaloBadge>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloBadge } from '~~/src/cult-ui/items/halo-badge'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-badge`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloBadge } from 'cult-ui-vue/halo-badge'
import 'cult-ui-vue/styles/halo-badge.css'
```

```vue
<script setup lang="ts">
import { HaloBadge } from 'cult-ui-vue/halo-badge'
import 'cult-ui-vue/styles/halo-badge.css'
</script>

<template>
  <HaloBadge live variant="success">Online</HaloBadge>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-badge-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./halo-badge-demo.json
```

`src/cult-ui/examples/halo-badge.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloBadgeDemo from './cult-ui/examples/halo-badge.vue'
</script>

<template>
  <HaloBadgeDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloBadgeDemo from '~~/src/cult-ui/examples/halo-badge.vue'
</script>

<template>
  <HaloBadgeDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloBadge`
- `role?: string`
- `variant?: "default" | "ghost" | "outline" | "destructive" | "success" | "secondary" | "link"`
- `live?: boolean`
- `layout?: boolean`
- `tabularNums?: boolean`
- `translucent?: boolean`
- `interactive?: boolean`
- `pressScale?: boolean`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { HaloBadge } from './cult-ui/items/halo-badge'
import { ref } from 'vue'
import { Minus, Plus } from '@lucide/vue'
const count = ref(9)
</script>
<template>
  <div style="display: grid; gap: 18px; justify-items: center">
    <div style="display: flex; flex-wrap: wrap; gap: 12px; justify-content: center">
      <HaloBadge live variant="success">Live</HaloBadge>
      <HaloBadge>Preview</HaloBadge>
      <HaloBadge variant="destructive" tabular-nums role="status">{{ count }}</HaloBadge>
    </div>
    <div class="cu-inline">
      <button
        class="cu-icon-btn"
        type="button"
        aria-label="Decrease count"
        :disabled="count === 0"
        @click="count--"
      >
        <Minus :size="15" />
      </button>
      <button class="cu-action cu-subtle" type="button" @click="count = 9">Reset</button>
      <button class="cu-icon-btn" type="button" aria-label="Increase count" @click="count++">
        <Plus :size="15" />
      </button>
    </div>
  </div>
</template>
```

## Component source · `halo-badge.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import {
  onBeforeUpdate,
  onUpdated,
  onBeforeUnmount,
  Text,
  useSlots,
  useTemplateRef,
  type HTMLAttributes,
} from 'vue'
import { useReducedMotion } from '../shared/motion'

const props = withDefaults(
  defineProps<{
    role?: HTMLAttributes['role']
    variant?: 'default' | 'success' | 'destructive' | 'secondary' | 'outline' | 'ghost' | 'link'
    live?: boolean
    layout?: boolean
    tabularNums?: boolean
    translucent?: boolean
    interactive?: boolean
    pressScale?: boolean
  }>(),
  { variant: 'default', layout: true, translucent: true, interactive: true, pressScale: true },
)
const slots = useSlots()
const root = useTemplateRef('root')
const reduced = useReducedMotion()
let oldWidth = 0
let transition: Animation | undefined
function numberShape() {
  if (!props.tabularNums || props.live) return
  const nodes = slots.default?.()
  if (nodes?.length !== 1 || nodes[0]?.type !== Text) return
  const text = String(nodes[0].children ?? '').trim()
  if (!text) return
  return Array.from(text).length === 1 ? 'single' : 'multi'
}
onBeforeUpdate(() => {
  const node = root.value
  if (!node) return
  oldWidth = transition ? parseFloat(getComputedStyle(node).width) : node.offsetWidth
  transition?.cancel()
  transition = undefined
})
onUpdated(() => {
  const node = root.value
  if (!node || !props.layout || reduced.value || !oldWidth || !node.animate) return
  const width = node.offsetWidth
  if (!width || Math.abs(width - oldWidth) < 1) return
  transition = node.animate([{ width: oldWidth + 'px' }, { width: width + 'px' }], {
    duration: 260,
    easing: 'cubic-bezier(.22,.84,.24,1)',
  })
})
onBeforeUnmount(() => transition?.cancel())
</script>
<template>
  <span
    ref="root"
    :role="role"
    class="cu-halo cu-halo-badge"
    :data-numeric="numberShape()"
    :data-variant="variant"
    :data-solid="!translucent"
    :data-interactive="interactive"
    :data-press="pressScale && interactive"
    :data-layout="layout"
    :style="{ fontVariantNumeric: tabularNums ? 'tabular-nums' : undefined }"
  >
    <i v-if="live" class="cu-live" aria-hidden="true" /><slot />
  </span>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
