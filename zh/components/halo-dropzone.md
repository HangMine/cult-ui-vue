# Halo Dropzone · Cult UI Vue

拖入 PNG、JPEG 或 PDF 文件，体验格式与大小校验，文件仅在本地预览。

只需要组件时安装 halo-dropzone.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（halo-dropzone-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/halo-dropzone/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-dropzone.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-dropzone-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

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

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-dropzone`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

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

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-dropzone-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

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

这里只提供界面和本地交互。请在自己的应用里接入实际服务。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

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
- `file: File`（必填）

### `DropzoneUploadFileList`
- `items: QueuedFile[]`（必填）
- `@remove (...args: any[]) => void`

### `DropzoneUploadFileRow`
- `file: File`（必填）
- `progress: number`（必填）
- `complete?: boolean`
- `@remove (...args: any[]) => void`

### `FileTypePlaceholder`
- `kind: FilePlaceholderKind`（必填）

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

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

## 组件源码 · `halo-dropzone.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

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

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
