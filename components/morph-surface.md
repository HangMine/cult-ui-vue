# Morph Surface · Cult UI Vue

Turn a feedback button into a form and preview the submission state with local data.

Install morph-surface.json to use the component in your own layout. Choose Include demo (morph-surface-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/morph-surface/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/morph-surface.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/morph-surface-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/morph-surface.json
```

`src/cult-ui/items/morph-surface.ts`

Vite · `src/App.vue`

```ts
import { MorphSurface } from './cult-ui/items/morph-surface'
```

```vue
<script setup lang="ts">
import { MorphSurface } from './cult-ui/items/morph-surface'
const notes: string[] = []
async function save(data: FormData) {
  notes.push(String(data.get('message')))
}
</script>
<template>
  <MorphSurface collapsed-width="auto" trigger-label="Send feedback" :on-submit="save" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { MorphSurface } from '~~/src/cult-ui/items/morph-surface'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/morph-surface`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { MorphSurface } from 'cult-ui-vue/morph-surface'
import 'cult-ui-vue/styles/morph-surface.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/morph-surface.css'
import { MorphSurface } from 'cult-ui-vue/morph-surface'
const notes: string[] = []
async function save(data: FormData) {
  notes.push(String(data.get('message')))
}
</script>
<template>
  <MorphSurface collapsed-width="auto" trigger-label="Send feedback" :on-submit="save" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/morph-surface-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./morph-surface-demo.json
```

`src/cult-ui/examples/morph-surface.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import MorphSurfaceDemo from './cult-ui/examples/morph-surface.vue'
</script>

<template>
  <MorphSurfaceDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import MorphSurfaceDemo from '~~/src/cult-ui/examples/morph-surface.vue'
</script>

<template>
  <MorphSurfaceDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `MorphSurface`
- `collapsedWidth?: number | "auto"`
- `collapsedHeight?: number`
- `expandedWidth?: number`
- `expandedHeight?: number`
- `animationSpeed?: number`
- `springConfig?: { type: "spring"; stiffness: number; damping: number; mass?: number; delay?: number; }`
- `triggerLabel?: string`
- `triggerIcon?: Component`
- `placeholder?: string`
- `submitLabel?: string`
- `isOpen?: boolean`
- `modelValue?: boolean`
- `triggerClassName?: string`
- `contentClassName?: string`
- `@submit ((data: FormData) => void | Promise<void>)`
- `@close () => void`
- `@error (error: unknown) => void`
- `@update:modelValue (v: boolean) => void`
- `@openChange (v: boolean) => void`
- `@open () => void`
- `@success () => void`
- `@update:isOpen (v: boolean) => void`
- `#indicator { success, isOpen }`
- `#trigger { isOpen, onClick, open }`
- `#success`
- `#content { isOpen, onClose, onSubmit, pending }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { MorphSurface } from './cult-ui/items/morph-surface'
const notes: string[] = []
async function save(data: FormData) {
  notes.push(String(data.get('message')))
}
</script>
<template>
  <MorphSurface collapsed-width="auto" trigger-label="Send feedback" :on-submit="save" />
</template>
```

## Component source · `morph-surface.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { isImeKey } from '../shared/keyboard'
import { computed, ref, nextTick, onBeforeUnmount, useTemplateRef, watch, type Component } from 'vue'
import { onClickOutside } from '@vueuse/core'
import { ArrowUpRight, MessageSquare, Check, X } from '@lucide/vue'
import { useControllable } from '../shared/model'
const props = withDefaults(
  defineProps<{
    collapsedWidth?: number | 'auto'
    collapsedHeight?: number
    expandedWidth?: number
    expandedHeight?: number
    animationSpeed?: number
    springConfig?: { type: 'spring'; stiffness: number; damping: number; mass?: number; delay?: number }
    triggerLabel?: string
    triggerIcon?: Component
    placeholder?: string
    submitLabel?: string
    onSubmit?: (data: FormData) => void | Promise<void>
    isOpen?: boolean
    modelValue?: boolean
    triggerClassName?: string
    contentClassName?: string
  }>(),
  {
    collapsedWidth: 360,
    collapsedHeight: 44,
    expandedWidth: 360,
    expandedHeight: 200,
    triggerLabel: 'Feedback',
    placeholder: "What's on your mind?",
    submitLabel: 'Submit',
    isOpen: undefined,
    modelValue: undefined,
    animationSpeed: 1,
  },
)
const emit = defineEmits<{
  'update:isOpen': [v: boolean]
  'update:modelValue': [v: boolean]
  openChange: [v: boolean]
  open: []
  close: []
  success: []
  error: [error: unknown]
}>()
const root = useTemplateRef('root'),
  field = useTemplateRef('field'),
  trigger = useTemplateRef('trigger')
const success = ref(false),
  pending = ref(false),
  value = ref(''),
  error = ref('')
const open = useControllable(
  () => props.isOpen ?? props.modelValue,
  false,
  (v) => {
    emit('update:isOpen', v)
    emit('update:modelValue', v)
    emit('openChange', v)
  },
)
const expand = () => {
  open.value = true
}
function close() {
  open.value = false
}
const width = computed(() => (open.value ? props.expandedWidth : props.collapsedWidth))
const duration = computed(() => {
  const spring = props.springConfig
  const seconds = spring
    ? Math.min(
        1,
        Math.max(
          0.15,
          Math.sqrt((spring.mass ?? 1) / Math.max(1, spring.stiffness)) * 5 + spring.damping * 0.002,
        ),
      )
    : 0.38
  return seconds / Math.max(0.1, props.animationSpeed) + 's'
})
let timer: ReturnType<typeof setTimeout> | undefined
let revision = 0
function cancel() {
  revision++
  clearTimeout(timer)
  success.value = false
  error.value = ''
  pending.value = false
}
watch(open, (v) => {
  cancel()
  if (v) emit('open')
  else emit('close')
  const restore = !!root.value?.contains(document.activeElement)
  nextTick(() => {
    if (v) field.value?.focus()
    else if (restore) trigger.value?.focus()
  })
})
onBeforeUnmount(cancel)
onClickOutside(root, () => {
  if (open.value) close()
})
async function submit(data: FormData) {
  if (pending.value || success.value) return
  const token = ++revision
  pending.value = true
  error.value = ''
  try {
    await props.onSubmit?.(data)
    if (token !== revision) return
    success.value = true
    value.value = ''
    emit('success')
    nextTick(() =>
      root.value?.querySelector<HTMLElement>('[role="status"]')?.focus({ preventScroll: true }),
    )
    timer = setTimeout(close, 1600)
  } catch (e) {
    if (token !== revision) return
    error.value = e instanceof Error ? e.message : 'Could not save. Please try again.'
    emit('error', e)
  } finally {
    if (token === revision) pending.value = false
  }
}
function send(e: Event) {
  submit(new FormData(e.currentTarget as HTMLFormElement))
}
function shortcut(e: KeyboardEvent) {
  if (!isImeKey(e) && e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
    e.preventDefault()
    field.value?.form?.requestSubmit()
  }
}
defineExpose({ open: expand, close, submit })
</script>
<template>
  <div
    ref="root"
    class="cu-morph"
    :data-open="open"
    :style="{
      width: width === 'auto' ? 'max-content' : width + 'px',
      minHeight: (open ? expandedHeight : collapsedHeight) + 'px',
      '--morph-duration': duration,
      '--morph-delay': (springConfig?.delay ?? 0) + 's',
    }"
    @keydown.esc.stop="!isImeKey($event) && close()"
  >
    <slot name="indicator" :success="success" :is-open="open"
      ><i class="cu-morph-dot" :data-success="success"
    /></slot>
    <slot v-if="!open" name="trigger" :is-open="open" :on-click="expand" :open="expand">
      <button
        ref="trigger"
        class="cu-morph-launch"
        :class="triggerClassName"
        type="button"
        @click="expand"
        :style="{ height: collapsedHeight + 'px' }"
      >
        <component :is="triggerIcon || MessageSquare" :size="16" />{{ triggerLabel
        }}<ArrowUpRight :size="16" />
      </button>
    </slot>
    <div v-else class="cu-morph-open" :class="contentClassName">
      <div v-if="success" class="cu-form-success" role="status" tabindex="-1">
        <slot name="success"><Check :size="25" />Thank you!</slot>
      </div>
      <slot
        v-else
        name="content"
        :is-open="open"
        :on-close="close"
        :on-submit="submit"
        :pending="pending"
      >
        <form class="cu-note-form" @submit.prevent="send">
          <div class="cu-note-head">
            <b>{{ triggerLabel }}</b><button
              type="button"
              class="cu-icon-btn"
              aria-label="Close"
              @click="close"
            >
              <X :size="16" />
            </button>
          </div>
          <textarea
            ref="field"
            name="message"
            class="cu-note-textarea"
            v-model="value"
            :placeholder="placeholder"
            :aria-label="triggerLabel"
            @keydown="shortcut"
            required
            :readonly="pending"
          />
          <div class="cu-note-foot">
            <span v-if="error" role="alert" style="color: var(--cu-danger)">{{ error }}</span><small
              v-else
              >⌘ / Ctrl + Enter</small
            >
            <button class="cu-action" type="submit" :disabled="pending || !value.trim()">
              <span class="cu-spinner" v-if="pending" />{{ submitLabel }}
            </button>
          </div>
        </form>
      </slot>
    </div>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
