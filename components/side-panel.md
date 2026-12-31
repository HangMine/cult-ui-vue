# Side Panel · Cult UI Vue

Slide open a side panel and switch between project collections with a checkmark.

Install side-panel.json to use the component in your own layout. Choose Include demo (side-panel-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/side-panel/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/side-panel.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/side-panel-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/side-panel.json
```

`src/cult-ui/items/side-panel.ts`

Vite · `src/App.vue`

```ts
import { SidePanel } from './cult-ui/items/side-panel'
```

```vue
<script setup lang="ts">
import { SidePanel } from './cult-ui/items/side-panel'
</script>

<template>
  <SidePanel>
    <template #renderButton="{ toggle }">
      <button class="cu-side-toggle" @click="toggle">Workspace</button>
    </template>
    Recent projects
  </SidePanel>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { SidePanel } from '~~/src/cult-ui/items/side-panel'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/side-panel`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { SidePanel } from 'cult-ui-vue/side-panel'
import 'cult-ui-vue/styles/side-panel.css'
```

```vue
<script setup lang="ts">
import { SidePanel } from 'cult-ui-vue/side-panel'
import 'cult-ui-vue/styles/side-panel.css'
</script>

<template>
  <SidePanel>
    <template #renderButton="{ toggle }">
      <button class="cu-side-toggle" @click="toggle">Workspace</button>
    </template>
    Recent projects
  </SidePanel>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/side-panel-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./side-panel-demo.json
```

`src/cult-ui/examples/side-panel.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import SidePanelDemo from './cult-ui/examples/side-panel.vue'
</script>

<template>
  <SidePanelDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import SidePanelDemo from '~~/src/cult-ui/examples/side-panel.vue'
</script>

<template>
  <SidePanelDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `SidePanel`
- `panelOpen?: boolean`
- `defaultOpen?: boolean`
- `handlePanelOpen?: (() => void)`
- `videoUrl?: string`
- `@openChange (v: boolean) => void`
- `@update:panelOpen (v: boolean) => void`
- `#renderButton { toggle, open, panelId }`
- `#default { toggle, open }`

### `ResizablePanel`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { SidePanel } from './cult-ui/items/side-panel'
import { ref } from 'vue'
import { ChevronRight, PanelsTopLeft, Check } from '@lucide/vue'
const open = ref(false),
  active = ref('App icons')
</script>
<template>
  <SidePanel v-model:panel-open="open">
    <template #renderButton="{ toggle, panelId }"
      ><button
        type="button"
        class="cu-side-toggle"
        :aria-expanded="open"
        :aria-controls="panelId"
        @click="toggle"
      >
        <PanelsTopLeft :size="17" />Workspace <ChevronRight :size="15" /></button
    ></template>
    <div style="display: grid; gap: 10px; padding-block: 10px">
      <b>Recently opened</b>
      <button
        class="cu-action cu-subtle"
        v-for="name in ['App icons', 'Mobile flows', 'Research notes']"
        :key="name"
        :aria-pressed="active === name"
        @click="active = name"
      >
        <Check v-if="active === name" :size="15" />{{ name }}
      </button>
    </div>
  </SidePanel>
</template>
```

## Component source · `side-panel.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
import { part } from '../shared/primitive'
export const ResizablePanel = part('ResizablePanel', 'div', 'cu-side-frame')
</script>
<script setup lang="ts">
import { PanelLeft } from '@lucide/vue'
import { useId, useTemplateRef, watch } from 'vue'
import { useControllable } from '../shared/model'
const p = withDefaults(
  defineProps<{
    panelOpen?: boolean
    defaultOpen?: boolean
    handlePanelOpen?: () => void
    videoUrl?: string
  }>(),
  { panelOpen: undefined, defaultOpen: false },
)
const emit = defineEmits<{ 'update:panelOpen': [v: boolean]; openChange: [v: boolean] }>()
const open = useControllable(
  () => p.panelOpen,
  p.defaultOpen,
  (v) => {
    p.handlePanelOpen?.()
    emit('update:panelOpen', v)
    emit('openChange', v)
  },
)
const id = useId()
const panel = useTemplateRef('panel')
const drawer = useTemplateRef('drawer')
let trigger: HTMLElement | undefined
function toggle(event?: Event) {
  if (!open.value && event?.currentTarget instanceof HTMLElement) trigger = event.currentTarget
  open.value = !open.value
}
function dismiss(event: KeyboardEvent) {
  if (!open.value || event.defaultPrevented) return
  event.stopPropagation()
  open.value = false
}
// Move focus before the closed drawer becomes inert, including controlled closes.
watch(open, (visible) => {
  if (visible || !drawer.value?.contains(document.activeElement)) return
  const button = trigger?.isConnected
    ? trigger
    : panel.value?.querySelector<HTMLElement>('[aria-expanded]')
  button?.focus()
})
</script>
<template>
  <ResizablePanel>
    <section ref="panel" class="cu-side-panel" :data-open="open" @keydown.esc="dismiss">
      <slot name="renderButton" :toggle="toggle" :open="open" :panelId="id"
        ><button
          type="button"
          class="cu-side-toggle"
          @click="toggle"
          :aria-expanded="open"
          :aria-controls="id"
        >
          <PanelLeft :size="18" />{{ open ? 'Close' : 'Explore' }}
        </button></slot
      >
      <div ref="drawer" class="cu-side-drawer" :id="id" :inert="!open">
        <div>
          <div class="cu-side-content">
            <video v-if="videoUrl" :src="videoUrl" playsinline controls preload="none" /><slot
              :toggle="toggle"
              :open="open"
            />
          </div>
        </div>
      </div>
    </section>
  </ResizablePanel>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
