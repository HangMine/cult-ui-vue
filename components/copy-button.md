# Copy Button · Cult UI Vue

Copy a command from a code snippet and check the feedback on the clipboard button.

Install copy-button.json to use the component in your own layout. Choose Include demo (copy-button-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/copy-button/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/copy-button.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/copy-button-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/copy-button.json
```

`src/cult-ui/items/copy-button.ts`

Vite · `src/App.vue`

```ts
import { CopyButton } from './cult-ui/items/copy-button'
```

```vue
<script setup lang="ts">
import { CopyButton } from './cult-ui/items/copy-button'
</script>

<template>
  <CopyButton value="npm install vue" tooltip="Copy command" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { CopyButton } from '~~/src/cult-ui/items/copy-button'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/copy-button`

### Optional shadcn-vue block

Uses the host controls with Tailwind CSS v4. Decline overwrites to keep your customizations.

`button`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/copy-button-shadcn.json
```

`src/cult-ui/shadcn/CopyButtonShadcn.vue`

```ts
import CopyButtonShadcn from './cult-ui/shadcn/CopyButtonShadcn.vue'
```

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { CopyButton } from 'cult-ui-vue/copy-button'
import 'cult-ui-vue/styles/copy-button.css'
```

```vue
<script setup lang="ts">
import { CopyButton } from 'cult-ui-vue/copy-button'
import 'cult-ui-vue/styles/copy-button.css'
</script>

<template>
  <CopyButton value="npm install vue" tooltip="Copy command" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/copy-button-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./copy-button-demo.json
```

`src/cult-ui/examples/copy-button.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import CopyButtonDemo from './cult-ui/examples/copy-button.vue'
</script>

<template>
  <CopyButtonDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import CopyButtonDemo from '~~/src/cult-ui/examples/copy-button.vue'
</script>

<template>
  <CopyButtonDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `CopyButton`
- `value: string` (required)
- `src?: string`
- `layout?: "inline" | "overlay"`
- `variant?: string`
- `tooltip?: string`
- `resetDelay?: number`
- `@error (error: unknown) => void`
- `@copied (value: string, src?: string | undefined) => void`
- `#trigger { copy, copied, label }`
- `#default { copied }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { CopyButton } from './cult-ui/items/copy-button'
</script>
<template>
  <div
    class="cu-surface"
    style="
      display: flex;
      align-items: center;
      padding: 5px 9px 5px 16px;
      gap: 20px;
      border-radius: 12px;
    "
  >
    <code style="font-size: 13px">npm i vue</code
    ><CopyButton value="npm i vue" tooltip="Copy command" />
  </div>
</template>
```

## Component source · `copy-button.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
/** Server-side or denied clipboard access is an ordinary failure. The button also offers manual selection. */
export async function copyToClipboardWithMeta(value: string): Promise<boolean> {
  if (!value || typeof window === 'undefined') return false
  try {
    await navigator.clipboard.writeText(value)
    return true
  } catch {
    return false
  }
}
</script>
<script setup lang="ts">
import { ref, onBeforeUnmount, useTemplateRef, nextTick, watch } from 'vue'
import { Copy, Check } from '@lucide/vue'
const p = withDefaults(
  defineProps<{
    value: string
    src?: string
    layout?: 'inline' | 'overlay'
    variant?: string
    tooltip?: string
    resetDelay?: number
  }>(),
  { tooltip: 'Copy', layout: 'inline', variant: 'ghost', resetDelay: 2100 },
)
const emit = defineEmits<{ copied: [value: string, src?: string]; error: [error: unknown] }>()
const state = ref<'idle' | 'copied' | 'manual'>('idle')
let timer: ReturnType<typeof setTimeout> | undefined
let request = 0
const field = useTemplateRef('field')
const root = useTemplateRef('root')
function dismiss() {
  root.value?.querySelector('button')?.focus()
  reset()
}
function reset() {
  request++
  clearTimeout(timer)
  state.value = 'idle'
}
async function copy() {
  reset()
  const id = request
  try {
    await navigator.clipboard.writeText(p.value)
    if (request !== id) return
    state.value = 'copied'
    emit('copied', p.value, p.src)
    timer = setTimeout(reset, p.resetDelay)
  } catch (error) {
    if (request !== id) return
    state.value = 'manual'
    emit('error', error)
    await nextTick()
    field.value?.focus()
    field.value?.select()
  }
}
watch(() => p.value, reset)
onBeforeUnmount(reset)
</script>
<template>
  <span ref="root" class="cu-copy" :data-layout="layout">
    <slot
      name="trigger"
      :copy="copy"
      :copied="state === 'copied'"
      :label="state === 'copied' ? 'Copied' : tooltip"
    >
      <button
        type="button"
        :title="state === 'copied' ? 'Copied' : tooltip"
        :aria-label="state === 'copied' ? 'Copied' : tooltip"
        class="cu-icon-btn"
        :data-variant="variant"
        @click="copy"
      >
        <slot :copied="state === 'copied'"
          ><Check v-if="state === 'copied'" class="cu-check" :size="16" /><Copy v-else :size="16"
        /></slot>
      </button>
    </slot>
    <span class="cu-sr-only" role="status">{{
      state === 'copied' ? 'Copied' : state === 'manual' ? 'Select and copy manually' : ''
    }}</span>
    <textarea
      v-if="state === 'manual'"
      ref="field"
      aria-label="Manual copy"
      :value="value"
      readonly
      @keydown.esc.stop="dismiss"
      @blur="reset"
    />
  </span>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
