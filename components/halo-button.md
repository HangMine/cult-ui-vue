# Halo Button · Cult UI Vue

Simulate a deployment with an animated loading label, leading icon and completion state.

Install halo-button.json to use the component in your own layout. Choose Include demo (halo-button-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/halo-button/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/halo-button.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/halo-button-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-button.json
```

`src/cult-ui/items/halo-button.ts`

Vite · `src/App.vue`

```ts
import { HaloButton } from './cult-ui/items/halo-button'
```

```vue
<script setup lang="ts">
import { HaloButton } from './cult-ui/items/halo-button'
</script>

<template>
  <HaloButton>Deploy project</HaloButton>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloButton } from '~~/src/cult-ui/items/halo-button'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-button`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloButton } from 'cult-ui-vue/halo-button'
import 'cult-ui-vue/styles/halo-button.css'
```

```vue
<script setup lang="ts">
import { HaloButton } from 'cult-ui-vue/halo-button'
import 'cult-ui-vue/styles/halo-button.css'
</script>

<template>
  <HaloButton>Deploy project</HaloButton>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-button-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./halo-button-demo.json
```

`src/cult-ui/examples/halo-button.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloButtonDemo from './cult-ui/examples/halo-button.vue'
</script>

<template>
  <HaloButtonDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloButtonDemo from '~~/src/cult-ui/examples/halo-button.vue'
</script>

<template>
  <HaloButtonDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloButton`
- `translucent?: boolean`
- `isLoading?: boolean`
- `loadingText?: string`
- `staggerLabel?: boolean`
- `loadingStaggerSec?: number`
- `loadingCharDurationSec?: number`
- `disabled?: boolean`
- `label?: string`
- `type?: "reset" | "button" | "submit"`
- `@click (event: MouseEvent) => void`
- `#leading`
- `#default`
- `#trailing`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { HaloButton } from './cult-ui/items/halo-button'
import { ref, onUnmounted } from 'vue'
import { ArrowUpRight } from '@lucide/vue'
const busy = ref(false),
  done = ref(false)
let timer: ReturnType<typeof setTimeout>
function deploy() {
  busy.value = true
  timer = setTimeout(() => {
    busy.value = false
    done.value = !done.value
  }, 1650)
}
onUnmounted(() => clearTimeout(timer))
</script>
<template>
  <HaloButton :is-loading="busy" loading-text="Deploying…" @click="deploy">
    <template #leading><ArrowUpRight :size="16" /></template>{{ done ? 'Deployed' : 'Deploy project' }}
  </HaloButton>
</template>
```

## Component source · `halo-button.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { computed, useSlots, Text } from 'vue'
const p = withDefaults(
  defineProps<{
    translucent?: boolean
    isLoading?: boolean
    loadingText?: string
    staggerLabel?: boolean
    loadingStaggerSec?: number
    loadingCharDurationSec?: number
    disabled?: boolean
    label?: string
    type?: 'button' | 'submit' | 'reset'
  }>(),
  {
    translucent: true,
    staggerLabel: true,
    loadingText: 'Working…',
    loadingStaggerSec: 0.038,
    loadingCharDurationSec: 0.36,
    type: 'button',
  },
)
const emit = defineEmits<{ click: [event: MouseEvent] }>()
const slots = useSlots()
const characters = computed(() => Array.from(p.isLoading ? p.loadingText : (p.label ?? '')))
// A text slot can be animated without flattening icons, markup or scoped slots.
function textContent() {
  const nodes = slots.default?.()
  if (nodes?.length === 1 && nodes[0]?.type === Text) return String(nodes[0].children)
  return ''
}
</script>
<template>
  <button
    @click="emit('click', $event)"
    :type="type"
    :aria-busy="isLoading"
    :disabled="disabled || isLoading"
    class="cu-halo cu-halo-button"
    :data-solid="!translucent"
  >
    <slot v-if="!isLoading" name="leading" />
    <Transition name="cu-halo-label" mode="out-in">
      <span v-if="characters.length" :key="isLoading ? 'progress' : 'label'" class="cu-stagger">
        <span class="cu-sr-only">{{ characters.join('') }}</span>
        <span
          v-for="(letter, i) in characters"
          :key="i"
          aria-hidden="true"
          :style="{
            animationDelay: i * (isLoading ? loadingStaggerSec : 0.018) + 's',
            animationDuration: (isLoading ? loadingCharDurationSec : 0.16) + 's',
            animationName: staggerLabel ? '' : 'none',
          }"
          >{{ letter }}</span
        >
      </span>
      <span v-else-if="staggerLabel && textContent()" key="text" class="cu-stagger">
        <span class="cu-sr-only">{{ textContent() }}</span><span
          aria-hidden="true"
          v-for="(c, i) in Array.from(textContent())"
          :key="i"
          :style="{ animationDelay: i * 0.018 + 's' }"
          >{{ c }}</span
        >
      </span>
      <span v-else key="slot" class="cu-inline"><slot /></span>
    </Transition>
    <span v-if="isLoading" class="cu-spinner" aria-hidden="true" /><slot v-else name="trailing" />
  </button>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
