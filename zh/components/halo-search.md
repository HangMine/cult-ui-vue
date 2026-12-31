# Halo Search · Cult UI Vue

提交搜索后观察加载提示，清空输入框即可重新搜索。

只需要组件时安装 halo-search.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（halo-search-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/halo-search/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-search.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-search-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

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

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-search`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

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

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@paper-design/shaders@0.0.84`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-search-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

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

这里只提供界面和本地交互。请在自己的应用里接入实际服务。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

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
- `text: string`（必填）
- `animatedIndexes?: number[]`
- `reduceMotion?: boolean`
- `textClassName?: string`
- `clipDurationMs?: number`
- `blurPx?: number`
- `saturatePercent?: number`
- `showSweep?: boolean`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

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

## 组件源码 · `halo-search.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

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

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
