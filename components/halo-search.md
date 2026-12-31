# Halo Search · Cult UI Vue

Submit a search, watch the loading indicator and clear the field to start over.

Install halo-search.json to use the component in your own layout. Choose Include demo (halo-search-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/halo-search/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/halo-search.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/halo-search-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-search.json
```

`src/cult-ui/items/halo-search.ts`

Vite · `src/App.vue`

```ts
import { HaloSearchInput } from './cult-ui/items/halo-search'
```

```vue
<script setup lang="ts">
import { HaloSearchInput } from './cult-ui/items/halo-search'
</script>

<template>
  <HaloSearchInput placeholder="Search projects" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloSearchInput } from '~~/src/cult-ui/items/halo-search'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-search`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloSearchInput } from 'cult-ui-vue/halo-search'
import 'cult-ui-vue/styles/halo-search.css'
```

```vue
<script setup lang="ts">
import { HaloSearchInput } from 'cult-ui-vue/halo-search'
import 'cult-ui-vue/styles/halo-search.css'
</script>

<template>
  <HaloSearchInput placeholder="Search projects" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@paper-design/shaders@0.0.84`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-search-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./halo-search-demo.json
```

`src/cult-ui/examples/halo-search.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloSearchInputDemo from './cult-ui/examples/halo-search.vue'
</script>

<template>
  <HaloSearchInputDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloSearchInputDemo from '~~/src/cult-ui/examples/halo-search.vue'
</script>

<template>
  <HaloSearchInputDemo />
</template>
```

These demos provide UI and local interactions. Connect your own services in the host app.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloSearchInput`
- `modelValue?: string`
- `value?: string`
- `defaultValue?: string`
- `blobTranslucent?: boolean`
- `isLoading?: boolean`
- `loadingText?: string`
- `loadingStaggerSec?: number`
- `loadingCharDurationSec?: number`
- `placeholder?: string`
- `disabled?: boolean`
- `readOnly?: boolean`
- `readonly?: boolean`
- `@change (s: string) => void`
- `@search (s: string) => void`
- `@clear () => void`
- `@update:modelValue (s: string) => void`
- `@update:value (s: string) => void`
- `#leading`
- `#trailing`

### `DeletedTextBlurReveal`
- `text: string` (required)
- `animatedIndexes?: number[]`
- `reduceMotion?: boolean`
- `textClassName?: string`
- `clipDurationMs?: number`
- `blurPx?: number`
- `saturatePercent?: number`
- `showSweep?: boolean`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { HaloSearchInput } from './cult-ui/items/halo-search'
import { ref, onBeforeUnmount } from 'vue'
const query = ref(''),
  loading = ref(false),
  status = ref('')
let timer: ReturnType<typeof setTimeout>
function search(value: string) {
  loading.value = true
  clearTimeout(timer)
  timer = setTimeout(() => {
    const hits = ['Halo Button', 'Halo Card', 'LightBoard', 'Dock', 'Prompt Composer'].filter((v) =>
      v.toLowerCase().includes(value.toLowerCase()),
    )
    status.value = hits.join(' · ') || 'No matches'
    loading.value = false
  }, 650)
}
onBeforeUnmount(() => clearTimeout(timer))
</script>
<template>
  <div style="display: grid; width: min(100%, 410px); gap: 9px">
    <HaloSearchInput v-model="query" :is-loading="loading" @search="search" @clear="status = ''" />
    <small v-if="status" role="status" style="font-size: 12px; opacity: 0.7; padding: 0 14px">{{
      status
    }}</small>
  </div>
</template>
```

## Component source · `halo-search.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export { default as AiBlobWarpAvatar } from './ai-blob-warp.vue'
export { default as DeletedTextBlurReveal } from '../shared/DeletedTextBlurReveal.vue'
</script>
<script setup lang="ts">
import { isImeKey } from '../shared/keyboard'
import { computed, ref, useTemplateRef, onBeforeUnmount, watch, nextTick } from 'vue'
import { X } from '@lucide/vue'
import AiBlobWarpAvatar from './ai-blob-warp.vue'
import Deleted from '../shared/DeletedTextBlurReveal.vue'
import AnimatedText from '../shared/AnimatedPlaceholder.vue'
import { useControllable } from '../shared/model'
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    modelValue?: string
    value?: string
    defaultValue?: string
    blobTranslucent?: boolean
    isLoading?: boolean
    loadingText?: string
    loadingStaggerSec?: number
    loadingCharDurationSec?: number
    placeholder?: string
    disabled?: boolean
    readOnly?: boolean
    readonly?: boolean
  }>(),
  { placeholder: 'Ask anything or search', loadingText: 'Searching…', defaultValue: '' },
)
const emit = defineEmits<{
  'update:modelValue': [s: string]
  'update:value': [s: string]
  clear: []
  change: [s: string]
  search: [s: string]
}>()
const value = useControllable(
  () => props.modelValue ?? props.value,
  props.defaultValue,
  (v) => {
    emit('update:modelValue', v)
    emit('update:value', v)
    emit('change', v)
  },
)
const input = useTemplateRef('field'),
  ghost = ref(''),
  deleted = ref<number[]>([]),
  key = ref(0)
const composing = ref(false)
const locked = computed(() => props.readOnly || props.readonly || props.disabled)
let timer: ReturnType<typeof setTimeout>
watch(value, (v, old) => {
  clearTimeout(timer)
  ghost.value = ''
  if (composing.value || old.length <= v.length) return
  const a = Array.from(old),
    b = Array.from(v)
  let i = 0
  while (i < b.length && a[i] === b[i]) i++
  ghost.value = old
  key.value++
  deleted.value = Array.from({ length: a.length - b.length }, (_, n) => i + n)
  timer = setTimeout(() => (ghost.value = ''), 720)
})
onBeforeUnmount(() => clearTimeout(timer))
function clear() {
  if (locked.value) return
  value.value = ''
  emit('clear')
  nextTick(() => input.value?.focus())
}
function submit(e: KeyboardEvent) {
  if (!isImeKey(e) && !composing.value && !props.isLoading) emit('search', value.value)
}
defineExpose({ clear, focus: () => input.value?.focus(), select: () => input.value?.select(), input })
</script>
<template>
  <div class="cu-ai-input cu-halo-search" :aria-busy="isLoading" :data-disabled="disabled">
    <slot name="leading"
      ><AiBlobWarpAvatar :size="25" :style="{ opacity: blobTranslucent ? 0.68 : 1 }"
    /></slot>
    <div class="cu-ai-edit">
      <input
        ref="field"
        v-bind="$attrs"
        :value="value"
        :aria-label="($attrs['aria-label'] as string) || placeholder"
        :disabled="disabled"
        :readonly="readOnly || readonly"
        @input="value = ($event.target as HTMLInputElement).value"
        @keydown.enter="submit"
        @compositionstart="composing = true"
        @compositionend="composing = false"
      />
      <Deleted v-if="ghost" :key="key" :text="ghost" :animated-indexes="deleted" />
      <AnimatedText
        v-else-if="!value"
        :text="isLoading ? loadingText : placeholder"
        :running="isLoading"
        :stagger="loadingStaggerSec"
        :duration="loadingCharDurationSec"
      />
    </div>
    <span v-if="isLoading" role="status" class="cu-spinner" :aria-label="loadingText" />
    <button
      type="button"
      v-else-if="value && !locked"
      class="cu-icon-btn"
      aria-label="Clear"
      @click="clear"
    >
      <X :size="15" />
    </button>
    <slot name="trailing" v-else />
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
