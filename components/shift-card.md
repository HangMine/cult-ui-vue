# Shift Card · Cult UI Vue

Reveal a subscription plan and its features as the card slides, then select the plan.

Install shift-card.json to use the component in your own layout. Choose Include demo (shift-card-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/shift-card/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/shift-card.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/shift-card-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/shift-card.json
```

`src/cult-ui/items/shift-card.ts`

Vite · `src/App.vue`

```ts
import { ShiftCard } from './cult-ui/items/shift-card'
```

```vue
<script setup lang="ts">
import { ShiftCard } from './cult-ui/items/shift-card'
</script>

<template>
  <ShiftCard>
    <template #topContent>Subscription</template>
    <template #middleContent>Studio</template>
    <template #topAnimateContent>Unlimited projects</template>
    <template #bottomContent>Manage plan</template>
  </ShiftCard>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { ShiftCard } from '~~/src/cult-ui/items/shift-card'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/shift-card`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { ShiftCard } from 'cult-ui-vue/shift-card'
import 'cult-ui-vue/styles/shift-card.css'
```

```vue
<script setup lang="ts">
import { ShiftCard } from 'cult-ui-vue/shift-card'
import 'cult-ui-vue/styles/shift-card.css'
</script>

<template>
  <ShiftCard>
    <template #topContent>Subscription</template>
    <template #middleContent>Studio</template>
    <template #topAnimateContent>Unlimited projects</template>
    <template #bottomContent>Manage plan</template>
  </ShiftCard>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/shift-card-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./shift-card-demo.json
```

`src/cult-ui/examples/shift-card.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import ShiftCardDemo from './cult-ui/examples/shift-card.vue'
</script>

<template>
  <ShiftCardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import ShiftCardDemo from '~~/src/cult-ui/examples/shift-card.vue'
</script>

<template>
  <ShiftCardDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `ShiftCard`
- `topContent?: string`
- `middleContent?: string`
- `topAnimateContent?: string`
- `bottomContent?: string`
- `#topContent`
- `#middleContent`
- `#default`
- `#topAnimateContent`
- `#bottomContent`

### `ShiftCardHeader`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `ShiftCardContent`
- `isHovered?: boolean`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { ShiftCard } from './cult-ui/items/shift-card'
import { Layers, Check } from '@lucide/vue'
import { ref } from 'vue'
const selected = ref(false)
</script>
<template>
  <ShiftCard>
    <template #topContent
      ><span style="font-size: 14px; font-weight: 600">Your subscription</span></template
    >
    <template #middleContent
      ><div style="display: grid; place-items: center; gap: 12px">
        <Layers :size="56" color="#6b68e5" /><strong style="font-size: 26px">Studio</strong>
      </div></template
    >
    <template #topAnimateContent
      ><div style="display: grid; gap: 12px; font-size: 14px">
        <b>Studio includes</b
        ><span
          v-for="x in ['Unlimited projects', 'More storage', 'Shared team library']"
          :key="x"
          class="cu-inline"
          ><Check :size="16" color="#0f9f73" />{{ x }}</span
        >
      </div></template
    >
    <template #bottomContent
      ><button class="cu-action" style="width: 100%" @click="selected = !selected">
        {{ selected ? 'Selected' : 'Choose Studio' }}
      </button></template
    >
  </ShiftCard>
</template>
```

## Component source · `shift-card.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
import { part } from '../shared/primitive'
import { defineComponent, h } from 'vue'
export const ShiftCardHeader = part('ShiftCardHeader', 'header', 'cu-shift-header')
export const ShiftCardContent = defineComponent({
  name: 'ShiftCardContent',
  props: { isHovered: Boolean },
  setup(p, { slots }) {
    return () => h('div', { class: 'cu-shift-content', 'data-hovered': p.isHovered }, slots.default?.())
  },
})
</script>
<script setup lang="ts">
import { ref } from 'vue'
defineProps<{
  topContent?: string
  middleContent?: string
  topAnimateContent?: string
  bottomContent?: string
}>()
const pointer = ref(false),
  focus = ref(false),
  locked = ref(false)
</script>
<template>
  <section
    class="cu-shift cu-surface"
    :data-active="pointer || focus || locked"
    tabindex="0"
    @pointerenter="pointer = $event.pointerType !== 'touch'"
    @pointerleave="pointer = false"
    @focusin="focus = true"
    @focusout="focus = false"
    @keydown.esc="locked = focus = pointer = false"
    @click.self="locked = !locked"
  >
    <div class="cu-shift-header">
      <slot name="topContent">{{ topContent }}</slot>
    </div>
    <div class="cu-shift-space">
      <div class="cu-shift-front" :inert="pointer || focus || locked">
        <slot name="middleContent"
          ><slot>{{ middleContent }}</slot></slot
        >
      </div>
      <div class="cu-shift-back" :inert="!(pointer || focus || locked)">
        <slot name="topAnimateContent">{{ topAnimateContent }}</slot>
      </div>
    </div>
    <footer>
      <slot name="bottomContent">{{ bottomContent }}</slot>
    </footer>
  </section>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
