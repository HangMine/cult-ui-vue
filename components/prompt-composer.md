# Prompt Composer · Cult UI Vue

Compose a multiline prompt, attach a file and preview a local message with a loading state.

Install prompt-composer.json to use the component in your own layout. Choose Include demo (prompt-composer-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/prompt-composer/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/prompt-composer.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/prompt-composer-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/prompt-composer.json
```

`src/cult-ui/items/prompt-composer.ts`

Vite · `src/App.vue`

```ts
import { PromptComposer } from './cult-ui/items/prompt-composer'
```

```vue
<script setup lang="ts">
import { PromptComposer } from './cult-ui/items/prompt-composer'
</script>

<template>
  <PromptComposer placeholder="Ask a question" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { PromptComposer } from '~~/src/cult-ui/items/prompt-composer'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/prompt-composer`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { PromptComposer } from 'cult-ui-vue/prompt-composer'
import 'cult-ui-vue/styles/prompt-composer.css'
```

```vue
<script setup lang="ts">
import { PromptComposer } from 'cult-ui-vue/prompt-composer'
import 'cult-ui-vue/styles/prompt-composer.css'
</script>

<template>
  <PromptComposer placeholder="Ask a question" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@paper-design/shaders@0.0.84`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/prompt-composer-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./prompt-composer-demo.json
```

`src/cult-ui/examples/prompt-composer.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import PromptComposerDemo from './cult-ui/examples/prompt-composer.vue'
</script>

<template>
  <PromptComposerDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import PromptComposerDemo from '~~/src/cult-ui/examples/prompt-composer.vue'
</script>

<template>
  <PromptComposerDemo />
</template>
```

These demos provide UI and local interactions. Connect your own services in the host app.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `PromptComposer`
- `modelValue?: string`
- `value?: string`
- `defaultValue?: string`
- `placeholder?: string`
- `blobTranslucent?: boolean`
- `isLoading?: boolean`
- `loadingText?: string`
- `loadingStaggerSec?: number`
- `loadingCharDurationSec?: number`
- `showAttach?: boolean`
- `autoGrow?: boolean`
- `maxAutoGrowPx?: number`
- `readOnly?: boolean`
- `readonly?: boolean`
- `disabled?: boolean`
- `@change (s: string) => void`
- `@update:modelValue (s: string) => void`
- `@update:value (s: string) => void`
- `@send (s: string) => void`
- `@attach () => void`
- `#attachments`
- `#avatar`
- `#tools`
- `#actions { canSend, send }`

### `PromptTextarea`
- `modelValue?: string`
- `value?: string`
- `defaultValue?: string`
- `placeholder?: string`
- `blobTranslucent?: boolean`
- `isLoading?: boolean`
- `loadingText?: string`
- `loadingStaggerSec?: number`
- `loadingCharDurationSec?: number`
- `showAttach?: boolean`
- `autoGrow?: boolean`
- `maxAutoGrowPx?: number`
- `readOnly?: boolean`
- `readonly?: boolean`
- `disabled?: boolean`
- `@change (s: string) => void`
- `@update:modelValue (s: string) => void`
- `@update:value (s: string) => void`
- `@send (s: string) => void`
- `@attach () => void`
- `#attachments`
- `#avatar`
- `#tools`
- `#actions { canSend, send }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { PromptComposer } from './cult-ui/items/prompt-composer'
import { ref, useTemplateRef, onBeforeUnmount } from 'vue'
const message = ref(''),
  sent = ref(''),
  busy = ref(false),
  file = ref('')
const attachment = useTemplateRef('attachment')
let timer: ReturnType<typeof setTimeout>
function attach(e: Event) {
  const el = e.target as HTMLInputElement
  file.value = el.files?.[0]?.name || ''
  el.value = ''
}
function send(text: string) {
  sent.value = text
  message.value = ''
  file.value = ''
  busy.value = true
  timer = setTimeout(() => (busy.value = false), 950)
}
onBeforeUnmount(() => clearTimeout(timer))
</script>
<template>
  <div style="display: grid; width: min(100%, 465px); gap: 14px">
    <div
      v-if="sent"
      class="cu-surface"
      style="justify-self: end; max-width: 85%; font-size: 14px; overflow-wrap: anywhere"
    >
      {{ sent }}
    </div>
    <PromptComposer
      v-model="message"
      :is-loading="busy"
      :show-attach="true"
      @send="send"
      @attach="attachment?.click()"
    >
      <template #attachments
        ><button
          v-if="file"
          class="cu-action cu-subtle"
          style="justify-self: start; max-width: 100%"
          @click="file = ''"
        >
          {{ file.slice(0, 24) }} ×
        </button></template
      >
      <template #tools
        ><small style="color: var(--cu-dim); font-size: 11px">Local demo</small></template
      >
    </PromptComposer>
    <input ref="attachment" type="file" hidden @change="attach" />
  </div>
</template>
```

## Component source · `prompt-composer.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export { default as AiBlobWarpAvatar } from './ai-blob-warp.vue'
</script>
<script setup lang="ts">
import { isImeKey } from '../shared/keyboard'
import {
  ref,
  nextTick,
  onMounted,
  onBeforeUnmount,
  watch,
  useTemplateRef,
  getCurrentInstance,
  computed,
} from 'vue'
import { ArrowUp, Paperclip } from '@lucide/vue'
import AiBlobWarpAvatar from './ai-blob-warp.vue'
import AnimatedText from '../shared/AnimatedPlaceholder.vue'
import { useControllable } from '../shared/model'
defineOptions({ inheritAttrs: false })
const p = withDefaults(
  defineProps<{
    modelValue?: string
    value?: string
    defaultValue?: string
    placeholder?: string
    blobTranslucent?: boolean
    isLoading?: boolean
    loadingText?: string
    loadingStaggerSec?: number
    loadingCharDurationSec?: number
    showAttach?: boolean
    autoGrow?: boolean
    maxAutoGrowPx?: number
    readOnly?: boolean
    readonly?: boolean
    disabled?: boolean
  }>(),
  {
    defaultValue: '',
    placeholder: 'Write a prompt…',
    loadingText: 'Sending…',
    autoGrow: true,
    maxAutoGrowPx: 280,
    showAttach: undefined,
  },
)
const emit = defineEmits<{
  'update:modelValue': [s: string]
  'update:value': [s: string]
  change: [s: string]
  send: [s: string]
  attach: []
}>()
const value = useControllable(
  () => p.modelValue ?? p.value,
  p.defaultValue,
  (v) => {
    emit('update:modelValue', v)
    emit('update:value', v)
    emit('change', v)
  },
)
const field = useTemplateRef('field'),
  composing = ref(false)
const vm = getCurrentInstance()
const canSend = computed(
  () => !p.isLoading && !p.disabled && !p.readOnly && !p.readonly && !!value.value.trim(),
)
const showAttachment = computed(() => p.showAttach ?? !!vm?.vnode.props?.onAttach)
let resize: ResizeObserver | undefined
function measure() {
  const el = field.value
  if (!el) return
  if (!p.autoGrow) {
    el.style.height = ''
    return
  }
  el.style.height = 'auto'
  const height = Math.min(Math.max(48, p.maxAutoGrowPx), Math.max(48, el.scrollHeight))
  el.style.height = height + 'px'
  el.style.overflowY = el.scrollHeight > height ? 'auto' : 'hidden'
}
onMounted(() => {
  measure()
  if (!field.value || typeof ResizeObserver === 'undefined') return
  let width = field.value.clientWidth
  resize = new ResizeObserver(() => {
    const w = field.value?.clientWidth ?? 0
    if (w !== width) {
      width = w
      measure()
    }
  })
  resize.observe(field.value)
})
onBeforeUnmount(() => resize?.disconnect())
watch([value, () => p.autoGrow, () => p.maxAutoGrowPx], measure, { flush: 'post' })
function send() {
  if (canSend.value && !composing.value) emit('send', value.value)
}
function key(e: KeyboardEvent) {
  if (e.defaultPrevented || isImeKey(e) || composing.value) return
  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
    e.preventDefault()
    send()
  }
}
defineExpose({ send, focus: () => field.value?.focus(), textarea: field })
</script>
<template>
  <div class="cu-ai-input cu-composer" :aria-busy="isLoading" :data-disabled="disabled">
    <slot name="attachments" />
    <div class="cu-ai-edit">
      <textarea
        ref="field"
        v-bind="$attrs"
        rows="2"
        :aria-label="($attrs['aria-label'] as string) || placeholder"
        :value="value"
        :readonly="readOnly || readonly"
        :disabled="disabled"
        @input="value = ($event.target as HTMLTextAreaElement).value"
        @keydown="key"
        @compositionstart="composing = true"
        @compositionend="composing = false"
      />
      <AnimatedText
        v-if="!value"
        :text="isLoading ? loadingText : placeholder"
        :running="isLoading"
        :stagger="loadingStaggerSec"
        :duration="loadingCharDurationSec"
      />
    </div>
    <div class="cu-composer-bar">
      <slot name="avatar"
        ><AiBlobWarpAvatar :size="23" :style="{ opacity: blobTranslucent ? 0.65 : 1 }"
      /></slot>
      <button
        v-if="showAttachment"
        type="button"
        class="cu-icon-btn"
        :disabled="disabled || isLoading"
        aria-label="Attach"
        @click="emit('attach')"
      >
        <Paperclip :size="17" />
      </button>
      <slot name="tools" />
      <span style="flex: 1" />
      <slot name="actions" :can-send="canSend" :send="send">
        <button
          type="button"
          class="cu-composer-send"
          :aria-label="isLoading ? loadingText : 'Send'"
          :disabled="!canSend"
          @click="send"
        >
          <span v-if="isLoading" class="cu-spinner" /><ArrowUp v-else :size="19" />
        </button>
      </slot>
    </div>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
