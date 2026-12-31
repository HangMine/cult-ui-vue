# Halo Dropzone · Cult UI Vue

Drop PNG, JPEG or PDF files into a local preview with file type and size validation.

Install halo-dropzone.json to use the component in your own layout. Choose Include demo (halo-dropzone-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/halo-dropzone/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/halo-dropzone.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/halo-dropzone-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-dropzone.json
```

`src/cult-ui/items/halo-dropzone.ts`

Vite · `src/App.vue`

```ts
import { HaloDropzone } from './cult-ui/items/halo-dropzone'
```

```vue
<script setup lang="ts">
import { HaloDropzone } from './cult-ui/items/halo-dropzone'
</script>

<template>
  <HaloDropzone multiple accept="image/png,image/jpeg" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloDropzone } from '~~/src/cult-ui/items/halo-dropzone'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-dropzone`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloDropzone } from 'cult-ui-vue/halo-dropzone'
import 'cult-ui-vue/styles/halo-dropzone.css'
```

```vue
<script setup lang="ts">
import { HaloDropzone } from 'cult-ui-vue/halo-dropzone'
import 'cult-ui-vue/styles/halo-dropzone.css'
</script>

<template>
  <HaloDropzone multiple accept="image/png,image/jpeg" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-dropzone-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./halo-dropzone-demo.json
```

`src/cult-ui/examples/halo-dropzone.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloDropzoneDemo from './cult-ui/examples/halo-dropzone.vue'
</script>

<template>
  <HaloDropzoneDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloDropzoneDemo from '~~/src/cult-ui/examples/halo-dropzone.vue'
</script>

<template>
  <HaloDropzoneDemo />
</template>
```

These demos provide UI and local interactions. Connect your own services in the host app.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloDropzone`
- `accept?: string`
- `multiple?: boolean`
- `disabled?: boolean`
- `translucent?: boolean`
- `successResetMs?: number`
- `emptyLabel?: string`
- `successLabel?: string`
- `formatHint?: string | null`
- `showSuccessThumbnails?: boolean`
- `maxBytes?: number`
- `@files (files: File[]) => void`
- `@reject (items: { file: File; reason: "size" | "type" | "multiple"; }[]) => void`
- `#idleIcon`

### `DropzoneFileTypeGlyph`
- `file: File` (required)

### `DropzoneUploadFileList`
- `items: QueuedFile[]` (required)
- `@remove (...args: any[]) => void`

### `DropzoneUploadFileRow`
- `file: File` (required)
- `progress: number` (required)
- `complete?: boolean`
- `@remove (...args: any[]) => void`

### `FileTypePlaceholder`
- `kind: FilePlaceholderKind` (required)

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { HaloDropzone, DropzoneUploadFileList } from './cult-ui/items/halo-dropzone'
import { ref, onBeforeUnmount } from 'vue'
interface Entry {
  id: string
  file: File
  progress: number
  done: boolean
}
const items = ref<Entry[]>([])
let serial = 0,
  timer: ReturnType<typeof setInterval>
function add(files: File[]) {
  items.value.push(...files.map((file) => ({ id: String(++serial), file, progress: 0, done: false })))
  clearInterval(timer)
  timer = setInterval(() => {
    items.value.forEach((item) => {
      item.progress = Math.min(100, item.progress + 5)
      item.done = item.progress === 100
    })
    if (items.value.every((item) => item.done)) clearInterval(timer)
  }, 90)
}
function remove(id: string) {
  items.value = items.value.filter((item) => item.id !== id)
}
onBeforeUnmount(() => clearInterval(timer))
</script>
<template>
  <div style="width: min(100%, 405px); display: grid; gap: 12px">
    <HaloDropzone
      multiple
      accept="image/png,image/jpeg,.pdf"
      :max-bytes="10485760"
      success-label="Added to local preview"
      @files="add"
    />
    <DropzoneUploadFileList :items="items" @remove="remove" />
    <small v-if="items.length" style="opacity: 0.65"
      >Simulated progress · Files stay on this device</small
    >
  </div>
</template>
```

## Component source · `halo-dropzone.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export * from '../shared/upload'
export { formatFileBytes, inferPlaceholderKind } from '../shared/files'
</script>
<script setup lang="ts">
import { ref, computed, shallowRef, useTemplateRef, onBeforeUnmount, watch } from 'vue'
import { CloudUpload, Check, FileWarning } from '@lucide/vue'
import { DropzoneFileTypeGlyph as Thumb } from '../shared/upload'
import { HaloCard } from './halo-card'
const props = withDefaults(
  defineProps<{
    accept?: string
    multiple?: boolean
    disabled?: boolean
    translucent?: boolean
    successResetMs?: number
    emptyLabel?: string
    successLabel?: string
    formatHint?: string | null
    showSuccessThumbnails?: boolean
    maxBytes?: number
  }>(),
  {
    translucent: true,
    successResetMs: 2400,
    emptyLabel: 'Drop files here or browse',
    successLabel: 'Files selected',
    formatHint: 'PNG, JPG, PDF up to 10 MB',
    showSuccessThumbnails: true,
  },
)
const emit = defineEmits<{
  files: [files: File[]]
  reject: [items: { file: File; reason: 'size' | 'type' | 'multiple' }[]]
}>()
const input = useTemplateRef('picker')
const files = shallowRef<File[]>([])
const error = ref(''),
  depth = ref(0)
const state = computed(() =>
  props.disabled
    ? 'disabled'
    : depth.value > 0
      ? 'hover'
      : error.value
        ? 'error'
        : files.value.length
          ? 'success'
          : 'idle',
)
let timer: ReturnType<typeof setTimeout>
function reset() {
  clearTimeout(timer)
  depth.value = 0
  files.value = []
  error.value = ''
  if (input.value) input.value.value = ''
}
function choose() {
  if (!props.disabled) input.value?.click()
}
function matches(f: File) {
  return (
    !props.accept ||
    props.accept
      .split(',')
      .map((v) => v.trim().toLowerCase())
      .filter(Boolean)
      .some((s) => {
        if (s.startsWith('.')) return f.name.toLowerCase().endsWith(s)
        if (s === '*' || s === '*/*') return true
        return s.endsWith('/*') ? f.type.startsWith(s.slice(0, -1)) : s === f.type.toLowerCase()
      })
  )
}
function receive(source: FileList | File[] | null) {
  if (props.disabled || !source?.length) return
  const list = Array.from(source)
  reset()
  const accepted: File[] = [],
    rejected: { file: File; reason: 'type' | 'size' | 'multiple' }[] = []
  for (const file of list) {
    if (!matches(file)) rejected.push({ file, reason: 'type' })
    else if (props.maxBytes !== undefined && file.size > props.maxBytes)
      rejected.push({ file, reason: 'size' })
    else if (!props.multiple && accepted.length) rejected.push({ file, reason: 'multiple' })
    else accepted.push(file)
  }
  if (rejected.length) emit('reject', rejected)
  if (accepted.length) {
    files.value = accepted
    emit('files', accepted)
  } else error.value = rejected[0]?.reason === 'size' ? 'File too large' : 'File type not supported'
  if (props.successResetMs > 0) timer = setTimeout(reset, props.successResetMs)
}
function enter(e: DragEvent) {
  if (!props.disabled && e.dataTransfer?.types.includes('Files')) depth.value++
}
function drop(e: DragEvent) {
  depth.value = 0
  receive(e.dataTransfer?.files ?? null)
}
onBeforeUnmount(() => clearTimeout(timer))
watch(() => props.disabled, reset)
defineExpose({ reset, open: choose })
</script>
<template>
  <HaloCard
    class="cu-drop"
    :data-state="state"
    padding="none"
    :interactive="!disabled"
    :translucent="translucent"
    @dragenter.prevent="enter"
    @dragleave.prevent="depth = Math.max(0, depth - 1)"
    @dragover.prevent
    @drop.prevent="drop"
  >
    <input
      ref="picker"
      type="file"
      :accept="accept"
      :multiple="multiple"
      :disabled="disabled"
      hidden
      @change="receive(($event.target as HTMLInputElement).files)"
    />
    <button type="button" class="cu-drop-btn" :disabled="disabled" @click="choose">
      <Transition name="cu-feedback" mode="out-in">
        <span :key="state" class="cu-drop-state" role="status">
          <template v-if="state === 'success'">
            <span v-if="showSuccessThumbnails" class="cu-drop-thumbs"
              ><Thumb v-for="(f, i) in files.slice(0, 3)" :key="i" :file="f"
            /></span>
            <Check v-else :size="30" /><strong>{{ successLabel }}</strong>
          </template>
          <template v-else-if="state === 'error'"
            ><FileWarning :size="28" /><strong>{{ error }}</strong></template
          >
          <template v-else>
            <slot name="idleIcon"><CloudUpload :size="28" :stroke-width="1.6" /></slot>
            <strong>{{ state === 'hover' ? 'Release to add' : emptyLabel }}</strong>
            <small v-if="formatHint">{{ formatHint }}</small>
          </template>
        </span>
      </Transition>
    </button>
  </HaloCard>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
