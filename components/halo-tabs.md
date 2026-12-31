# Halo Tabs · Cult UI Vue

Navigate settings panels with pill-shaped tabs and a moving selection indicator.

Install halo-tabs.json to use the component in your own layout. Choose Include demo (halo-tabs-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/halo-tabs/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/halo-tabs.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/halo-tabs-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-tabs.json
```

`src/cult-ui/items/halo-tabs.ts`

Vite · `src/App.vue`

```ts
import { HaloTabs } from './cult-ui/items/halo-tabs'
```

```vue
<script setup lang="ts">
import { HaloTabs, HaloTabsContent, HaloTabsIndicator, HaloTabsList, HaloTabsTrigger } from './cult-ui/items/halo-tabs'
const tabs = [
  { id: 'profile', label: 'Profile', text: 'Manage your public information.' },
  { id: 'security', label: 'Security', text: 'Control access to your account.' },
  { id: 'billing', label: 'Billing', text: 'Review invoices and payments.' },
]
</script>
<template>
  <HaloTabs default-value="profile" style="min-width: 220px">
    <HaloTabsList aria-label="Settings" variant="pill">
      <HaloTabsIndicator variant="pill" />
      <HaloTabsTrigger v-for="t in tabs" :key="t.id" :value="t.id">{{ t.label }}</HaloTabsTrigger>
    </HaloTabsList>
    <HaloTabsContent v-for="t in tabs" :key="t.id" :value="t.id">{{ t.text }}</HaloTabsContent>
  </HaloTabs>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloTabs } from '~~/src/cult-ui/items/halo-tabs'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-tabs`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloTabs } from 'cult-ui-vue/halo-tabs'
import 'cult-ui-vue/styles/halo-tabs.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/halo-tabs.css'
import { HaloTabs, HaloTabsContent, HaloTabsIndicator, HaloTabsList, HaloTabsTrigger } from 'cult-ui-vue/halo-tabs'
const tabs = [
  { id: 'profile', label: 'Profile', text: 'Manage your public information.' },
  { id: 'security', label: 'Security', text: 'Control access to your account.' },
  { id: 'billing', label: 'Billing', text: 'Review invoices and payments.' },
]
</script>
<template>
  <HaloTabs default-value="profile" style="min-width: 220px">
    <HaloTabsList aria-label="Settings" variant="pill">
      <HaloTabsIndicator variant="pill" />
      <HaloTabsTrigger v-for="t in tabs" :key="t.id" :value="t.id">{{ t.label }}</HaloTabsTrigger>
    </HaloTabsList>
    <HaloTabsContent v-for="t in tabs" :key="t.id" :value="t.id">{{ t.text }}</HaloTabsContent>
  </HaloTabs>
</template>
```

### Source with demo

`Vue ^3.5.22` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-tabs-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./halo-tabs-demo.json
```

`src/cult-ui/examples/halo-tabs.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloTabsDemo from './cult-ui/examples/halo-tabs.vue'
</script>

<template>
  <HaloTabsDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloTabsDemo from '~~/src/cult-ui/examples/halo-tabs.vue'
</script>

<template>
  <HaloTabsDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloTabs`
- `defaultValue?: T`
- `orientation?: DataOrientation`
- `dir?: Direction`
- `activationMode?: "automatic" | "manual"`
- `modelValue?: T`
- `unmountOnHide?: boolean`
- `asChild?: boolean`
- `as?: Component<any, any, any, ComputedOptions, MethodOptions, {}, any> | AsTag`
- `@update:modelValue (payload: T) => void`

### `HaloTabsList`
- `variant?: string`

### `HaloTabsIndicator`
- `variant?: string`

### `HaloTabsTrigger`
- `value: string | number` (required)

### `HaloTabsContent`
- `value: string | number` (required)

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { HaloTabs, HaloTabsContent, HaloTabsIndicator, HaloTabsList, HaloTabsTrigger } from './cult-ui/items/halo-tabs'
const tabs = [
  { id: 'profile', label: 'Profile', text: 'Manage your public information.' },
  { id: 'security', label: 'Security', text: 'Control access to your account.' },
  { id: 'billing', label: 'Billing', text: 'Review invoices and payments.' },
]
</script>
<template>
  <HaloTabs default-value="profile" style="min-width: 220px">
    <HaloTabsList aria-label="Settings" variant="pill">
      <HaloTabsIndicator variant="pill" />
      <HaloTabsTrigger v-for="t in tabs" :key="t.id" :value="t.id">{{ t.label }}</HaloTabsTrigger>
    </HaloTabsList>
    <HaloTabsContent v-for="t in tabs" :key="t.id" :value="t.id">{{ t.text }}</HaloTabsContent>
  </HaloTabs>
</template>
```

## Component source · `halo-tabs.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { defineComponent, h, mergeProps } from 'vue'
import { TabsRoot, TabsList, TabsIndicator, TabsTrigger, TabsContent } from 'reka-ui'
export const HaloTabs = TabsRoot
export const HaloTabsList = defineComponent({
  name: 'HaloTabsList',
  inheritAttrs: false,
  props: { variant: { type: String, default: 'underline' } },
  setup(p, { slots, attrs }) {
    return () =>
      h(TabsList, mergeProps({ class: 'cu-tab-list', 'data-variant': p.variant }, attrs), slots)
  },
})
export const HaloTabsIndicator = defineComponent({
  name: 'HaloTabsIndicator',
  inheritAttrs: false,
  props: { variant: String },
  setup(_, { attrs }) {
    return () => h(TabsIndicator, mergeProps({ class: 'cu-tab-indicator' }, attrs))
  },
})
export const HaloTabsTrigger = defineComponent({
  name: 'HaloTabsTrigger',
  inheritAttrs: false,
  props: { value: { type: [String, Number], required: true } },
  setup(p, { attrs, slots }) {
    return () =>
      h(TabsTrigger, { ...attrs, class: ['cu-tab-trigger', attrs.class], value: p.value }, slots)
  },
})
export const HaloTabsContent = defineComponent({
  name: 'HaloTabsContent',
  inheritAttrs: false,
  props: { value: { type: [String, Number], required: true } },
  setup(p, { attrs, slots }) {
    return () =>
      h(TabsContent, { ...attrs, class: ['cu-tab-content', attrs.class], value: p.value }, slots)
  },
})
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
