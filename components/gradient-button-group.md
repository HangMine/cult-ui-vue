# Gradient Button Group · Cult UI Vue

Select a navigation button and see the gradient accent follow the active item.

Install gradient-button-group.json to use the component in your own layout. Choose Include demo (gradient-button-group-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/gradient-button-group/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/gradient-button-group.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/gradient-button-group-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/gradient-button-group.json
```

`src/cult-ui/items/gradient-button-group.ts`

Vite · `src/App.vue`

```ts
import { GradientButtonGroup } from './cult-ui/items/gradient-button-group'
```

```vue
<script setup lang="ts">
import { GradientButtonGroup } from './cult-ui/items/gradient-button-group'
import { ref } from 'vue'
const active = ref('analytics')
</script>
<template>
  <GradientButtonGroup v-model="active" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { GradientButtonGroup } from '~~/src/cult-ui/items/gradient-button-group'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/gradient-button-group`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { GradientButtonGroup } from 'cult-ui-vue/gradient-button-group'
import 'cult-ui-vue/styles/gradient-button-group.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/gradient-button-group.css'
import { GradientButtonGroup } from 'cult-ui-vue/gradient-button-group'
import { ref } from 'vue'
const active = ref('analytics')
</script>
<template>
  <GradientButtonGroup v-model="active" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/gradient-button-group-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./gradient-button-group-demo.json
```

`src/cult-ui/examples/gradient-button-group.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import GradientButtonGroupDemo from './cult-ui/examples/gradient-button-group.vue'
</script>

<template>
  <GradientButtonGroupDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import GradientButtonGroupDemo from '~~/src/cult-ui/examples/gradient-button-group.vue'
</script>

<template>
  <GradientButtonGroupDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `GradientButtonGroup`
- `items?: GradientNavigationItem[]`
- `modelValue?: string`
- `defaultValue?: string`
- `label?: string`
- `theme?: "dark" | "light" | "auto"`
- `showThemeToggle?: boolean`
- `@change (id: string) => void`
- `@update:modelValue (id: string) => void`
- `@themeChange (theme: "dark" | "light") => void`
- `@update:theme (theme: "dark" | "light") => void`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { GradientButtonGroup } from './cult-ui/items/gradient-button-group'
import { ref } from 'vue'
const active = ref('analytics')
</script>
<template>
  <GradientButtonGroup v-model="active" />
</template>
```

## Component source · `gradient-button-group.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { ChartNoAxesCombined, PanelsTopLeft, Layers, Database, Moon, Sun } from '@lucide/vue'
import { ref, computed, useTemplateRef, type Component } from 'vue'
import { useEffectTheme } from '../shared/effect-theme'
import { useControllable } from '../shared/model'
export interface GradientNavigationItem {
  id: string
  label: string
  icon: Component
}
const p = withDefaults(
  defineProps<{
    items?: GradientNavigationItem[]
    modelValue?: string
    defaultValue?: string
    label?: string
    theme?: 'auto' | 'light' | 'dark'
    showThemeToggle?: boolean
  }>(),
  {
    label: 'Navigation',
    showThemeToggle: true,
    theme: 'auto',
    items: () => [
      { id: 'dashboard', label: 'Dashboard', icon: PanelsTopLeft },
      { id: 'analytics', label: 'Analytics', icon: ChartNoAxesCombined },
      { id: 'layers', label: 'Layers', icon: Layers },
      { id: 'storage', label: 'Storage', icon: Database },
    ],
  },
)
const emit = defineEmits<{
  'update:modelValue': [id: string]
  change: [id: string]
  themeChange: [theme: 'light' | 'dark']
  'update:theme': [theme: 'light' | 'dark']
}>()
const active = useControllable(
  () => p.modelValue,
  p.defaultValue ?? p.items[0]?.id ?? '',
  (v) => {
    emit('update:modelValue', v)
    emit('change', v)
  },
)
const root = useTemplateRef('root')
const override = ref<'dark' | 'light'>()
const theme = useEffectTheme(root, () => (p.theme === 'auto' ? override.value : p.theme))
const selected = computed(() => p.items.findIndex((item) => item.id === active.value))
const columns = computed(() => Math.max(1, p.items.length) + (p.showThemeToggle ? 1.25 : 0))
function toggleTheme() {
  const value = theme.value === 'dark' ? 'light' : 'dark'
  override.value = value
  emit('update:theme', value)
  emit('themeChange', value)
}
function key(e: KeyboardEvent, i: number) {
  const len = p.items.length
  const rtl = getComputedStyle(e.currentTarget as Element).direction === 'rtl'
  const forward = (i + 1) % len,
    back = (i - 1 + len) % len
  const next = (
    {
      ArrowRight: rtl ? back : forward,
      ArrowLeft: rtl ? forward : back,
      Home: 0,
      End: len - 1,
    } as Record<string, number>
  )[e.key]
  const item = next === undefined ? undefined : p.items[next]
  if (next === undefined || !item) return
  e.preventDefault()
  active.value = item.id
  root.value?.querySelectorAll<HTMLButtonElement>('.cu-gradient-key')[next]?.focus()
}
</script>
<template>
  <div
    ref="root"
    class="cu-gradient-group"
    :data-gradient-theme="theme"
    :style="{ width: 'min(100%, ' + (columns * 76 + 16) + 'px)', '--cu-nav-count': columns }"
  >
    <div class="cu-gradient-tray">
      <div class="cu-gradient-well" role="group" :aria-label="label">
        <span
          v-if="selected >= 0"
          class="cu-gradient-track"
          :style="{ '--cu-nav-position': selected }"
          aria-hidden="true"
        >
          <span class="cu-gradient-gold"><span /></span>
        </span>
        <button
          v-for="(item, i) in items"
          :key="item.id"
          type="button"
          class="cu-gradient-key"
          :title="item.label"
          :aria-label="item.label"
          :aria-pressed="active === item.id"
          :tabindex="i === Math.max(selected, 0) ? 0 : -1"
          @keydown="key($event, i)"
          @click="active = item.id"
        >
          <component :is="item.icon" :stroke-width="1.7" aria-hidden="true" />
        </button>
      </div>
      <button
        v-if="showThemeToggle"
        type="button"
        class="cu-gradient-theme"
        aria-label="Dark theme"
        :aria-pressed="theme === 'dark'"
        @click="toggleTheme"
      >
        <component :is="theme === 'dark' ? Moon : Sun" :stroke-width="1.7" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
