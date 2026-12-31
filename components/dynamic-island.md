# Dynamic Island · Cult UI Vue

Expand a flight card, switch sizes and watch the layout animate between states.

Install dynamic-island.json to use the component in your own layout. Choose Include demo (dynamic-island-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/dynamic-island/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/dynamic-island.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/dynamic-island-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/dynamic-island.json
```

`src/cult-ui/items/dynamic-island.ts`

Vite · `src/App.vue`

```ts
import { DynamicIsland } from './cult-ui/items/dynamic-island'
```

```vue
<script setup lang="ts">
import { DynamicIslandProvider, DynamicIsland } from './cult-ui/items/dynamic-island'
</script>

<template>
  <DynamicIslandProvider v-slot="{ state, setSize }" initial-size="large">
    <DynamicIsland id="flight">
      <button @click="setSize(state.size === 'large' ? 'medium' : 'large')">
        {{ state.size === 'large' ? 'Flight details' : 'SFO → JFK' }}
      </button>
    </DynamicIsland>
  </DynamicIslandProvider>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { DynamicIsland } from '~~/src/cult-ui/items/dynamic-island'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/dynamic-island`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { DynamicIsland } from 'cult-ui-vue/dynamic-island'
import 'cult-ui-vue/styles/dynamic-island.css'
```

```vue
<script setup lang="ts">
import { DynamicIslandProvider, DynamicIsland } from 'cult-ui-vue/dynamic-island'
import 'cult-ui-vue/styles/dynamic-island.css'
</script>

<template>
  <DynamicIslandProvider v-slot="{ state, setSize }" initial-size="large">
    <DynamicIsland id="flight">
      <button @click="setSize(state.size === 'large' ? 'medium' : 'large')">
        {{ state.size === 'large' ? 'Flight details' : 'SFO → JFK' }}
      </button>
    </DynamicIsland>
  </DynamicIslandProvider>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/dynamic-island-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./dynamic-island-demo.json
```

`src/cult-ui/examples/dynamic-island.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import DynamicIslandDemo from './cult-ui/examples/dynamic-island.vue'
</script>

<template>
  <DynamicIslandDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import DynamicIslandDemo from '~~/src/cult-ui/examples/dynamic-island.vue'
</script>

<template>
  <DynamicIslandDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `DynamicIsland`
- `id?: string`
- `size?: SizePresets`
- `#default { size, setSize, previousSize }`

### `DynamicIslandProvider`
- `initialSize?: SizePresets`
- `modelValue?: SizePresets`
- `initialAnimation?: IslandStep[]`
- `@change (...args: any[]) => void`
- `@update:modelValue (...args: any[]) => void`
- `@animationEnd (...args: any[]) => void`
- `#default { state, presets, setSize, scheduleAnimation, cancel }`

### `DynamicTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `DynamicDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `DynamicDiv`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `DynamicContainer`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { DynamicIslandProvider, DynamicIsland } from './cult-ui/items/dynamic-island'
import { Plane } from '@lucide/vue'
const sizes = ['default', 'large', 'medium'] as const
</script>
<template>
  <DynamicIslandProvider v-slot="{ state, setSize }" initial-size="large">
    <div
      style="
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        justify-items: center;
        gap: 18px;
        width: 100%;
        max-width: 380px;
      "
    >
      <DynamicIsland id="flight" aria-live="polite">
        <button
          class="flight"
          type="button"
          @click="setSize(state.size === 'medium' ? 'large' : 'medium')"
          :aria-expanded="state.size === 'medium'"
        >
          <span style="display: flex; align-items: center; gap: 10px; width: 100%"
            ><span class="jet"><Plane :size="20" /></span>
            <span style="flex: auto"
              ><b>CX 830</b><small v-if="state.size !== 'default'">In flight · On time</small></span
            >
            <strong v-if="state.size !== 'default'">2h 14m</strong>
          </span>
          <template v-if="state.size === 'medium'">
            <span style="display: flex; align-items: center; width: 100%; gap: 14px; font-size: 24px"
              >HKG<span class="path"><Plane :size="19" /></span>JFK</span
            >
            <span
              style="
                display: flex;
                justify-content: space-between;
                width: 100%;
                font-size: 13px;
                color: #b1b1b5;
              "
              ><span>Hong Kong</span><span>New York</span></span
            >
          </template>
        </button>
      </DynamicIsland>
      <div class="cu-inline">
        <button
          v-for="size in sizes"
          :key="size"
          class="cu-action cu-subtle"
          :aria-pressed="size === state.size"
          @click="setSize(size)"
        >
          {{ size }}
        </button>
      </div>
    </div>
  </DynamicIslandProvider>
</template>
<style scoped>
.flight {
  display: flex;
  width: 100%;
  height: 100%;
  padding: 0 20px;
  flex-direction: column;
  justify-content: center;
  gap: 18px;
  color: white;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.25;
}
.flight .jet {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #fc7226;
  color: white;
}
.flight small {
  display: block;
  margin-top: 3px;
  color: #aeafb3;
  font: 12px/1.3 sans-serif;
}
.flight strong {
  color: #75e093;
  font: 550 15px var(--cu-mono);
}
.flight .path {
  flex: 1;
  display: flex;
  align-items: center;
  color: #ff8837;
}
.path:before,
.path:after {
  content: '';
  flex: 2;
  border-top: 1px solid currentColor;
}
.path:after {
  flex: 1;
  border-top: 1px dashed #777;
}
.path svg {
  transform: rotate(45deg);
}
.cu-action[aria-pressed='true'] {
  box-shadow: inset 0 0 0 1px var(--cu-ink);
}
</style>
```

## Component source · `dynamic-island.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export * from '../shared/island'
</script>
<script setup lang="ts">
import { computed, inject } from 'vue'
import { BlobContext, DynamicIslandSizePresets, type SizePresets } from '../shared/island'
const props = defineProps<{ id?: string; size?: SizePresets }>()
const context = inject(BlobContext, null)
const current = computed(() => props.size ?? context?.state.size ?? 'default')
const style = computed(() => {
  const s = DynamicIslandSizePresets[current.value] ?? DynamicIslandSizePresets.default
  const width = Math.min(s.width, 691)
  return {
    '--island-w': width + 'px',
    '--island-h': s.aspectRatio * width + 'px',
    borderRadius: s.borderRadius + 'px',
  }
})
</script>
<template>
  <div
    :id="id"
    class="cu-island"
    :style="style"
    :data-size="current"
    :aria-hidden="current === 'empty' || undefined"
    :inert="current === 'empty'"
  >
    <Transition name="cu-island-swap">
      <div :key="current" class="cu-island-pane">
        <slot
          :size="current"
          :set-size="context?.setSize"
          :previous-size="context?.state.previousSize"
        />
      </div>
    </Transition>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
