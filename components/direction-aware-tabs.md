# Direction Aware Tabs · Cult UI Vue

Move between tabs and see the content slide in from the direction of travel.

Install direction-aware-tabs.json to use the component in your own layout. Choose Include demo (direction-aware-tabs-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/direction-aware-tabs/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/direction-aware-tabs.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/direction-aware-tabs-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/direction-aware-tabs.json
```

`src/cult-ui/items/direction-aware-tabs.ts`

Vite · `src/App.vue`

```ts
import { DirectionAwareTabs } from './cult-ui/items/direction-aware-tabs'
```

```vue
<script setup lang="ts">
import { DirectionAwareTabs } from './cult-ui/items/direction-aware-tabs'
const tabs = [
  { id: 1, label: 'Today', content: '1,248 visits' },
  { id: 2, label: 'Week', content: '8,302 visits' },
  { id: 3, label: 'Month', content: '31,568 visits' },
]
</script>
<template>
  <DirectionAwareTabs :tabs="tabs">
    <template #default="{ tab }"
      ><strong>{{ tab.content }}</strong></template
    >
  </DirectionAwareTabs>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { DirectionAwareTabs } from '~~/src/cult-ui/items/direction-aware-tabs'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/direction-aware-tabs`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { DirectionAwareTabs } from 'cult-ui-vue/direction-aware-tabs'
import 'cult-ui-vue/styles/direction-aware-tabs.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/direction-aware-tabs.css'
import { DirectionAwareTabs } from 'cult-ui-vue/direction-aware-tabs'
const tabs = [
  { id: 1, label: 'Today', content: '1,248 visits' },
  { id: 2, label: 'Week', content: '8,302 visits' },
  { id: 3, label: 'Month', content: '31,568 visits' },
]
</script>
<template>
  <DirectionAwareTabs :tabs="tabs">
    <template #default="{ tab }"
      ><strong>{{ tab.content }}</strong></template
    >
  </DirectionAwareTabs>
</template>
```

### Source with demo

`Vue ^3.5.22` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/direction-aware-tabs-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./direction-aware-tabs-demo.json
```

`src/cult-ui/examples/direction-aware-tabs.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import DirectionAwareTabsDemo from './cult-ui/examples/direction-aware-tabs.vue'
</script>

<template>
  <DirectionAwareTabsDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import DirectionAwareTabsDemo from '~~/src/cult-ui/examples/direction-aware-tabs.vue'
</script>

<template>
  <DirectionAwareTabsDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `DirectionAwareTabs`
- `tabs: { id: Id; label: string; content?: string; disabled?: boolean; }[]` (required)
- `rounded?: string`
- `roundedInner?: string`
- `modelValue?: Id`
- `defaultValue?: Id`
- `@change (id: Id) => void`
- `@update:modelValue (id: Id) => void`
- `#default { tab }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { DirectionAwareTabs } from './cult-ui/items/direction-aware-tabs'
const tabs = [
  { id: 1, label: 'Today', content: '1,248 visits' },
  { id: 2, label: 'Week', content: '8,302 visits' },
  { id: 3, label: 'Month', content: '31,568 visits' },
]
</script>
<template>
  <DirectionAwareTabs :tabs="tabs">
    <template #default="{ tab }"
      ><strong>{{ tab.content }}</strong></template
    >
  </DirectionAwareTabs>
</template>
```

## Component source · `direction-aware-tabs.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { ref, watch } from 'vue'
import { TabsRoot, TabsList, TabsTrigger, TabsContent, TabsIndicator } from 'reka-ui'
import { useControllable } from '../shared/model'
type Id = number | string
const p = defineProps<{
  tabs: { id: Id; label: string; content?: string; disabled?: boolean }[]
  rounded?: string
  roundedInner?: string
  modelValue?: Id
  defaultValue?: Id
}>()
const emit = defineEmits<{ 'update:modelValue': [id: Id]; change: [id: Id] }>()
const current = useControllable(
  () => p.modelValue,
  p.defaultValue ?? p.tabs[0]?.id ?? '',
  (v) => {
    emit('update:modelValue', v)
    emit('change', v)
  },
)
const direction = ref(1)
const index = (id: Id) => p.tabs.findIndex((t) => t.id === id)
watch(current, (v, old) => {
  direction.value = index(v) >= index(old) ? 1 : -1
})
watch(
  () => p.tabs.map((t) => t.id),
  (ids) => {
    if (!ids.includes(current.value) && ids.length) current.value = ids[0]!
  },
)
</script>
<template>
  <TabsRoot
    v-model="current"
    class="cu-dir-tabs"
    :class="rounded"
    :style="{ '--cu-direction': direction }"
  >
    <TabsList class="cu-tab-list" data-variant="pill" aria-label="Sections">
      <TabsIndicator class="cu-tab-indicator" />
      <TabsTrigger
        v-for="t of tabs"
        :key="t.id"
        :value="t.id"
        class="cu-tab-trigger"
        :disabled="t.disabled"
        >{{ t.label }}</TabsTrigger
      >
    </TabsList>
    <div class="cu-dir-clip">
      <TabsContent
        v-for="t of tabs"
        :key="t.id"
        :value="t.id"
        class="cu-dir-content"
        :class="roundedInner"
        ><slot :name="String(t.id)" :tab="t"
          ><slot :tab="t">{{ t.content }}</slot></slot
        ></TabsContent
      >
    </div></TabsRoot
  >
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
