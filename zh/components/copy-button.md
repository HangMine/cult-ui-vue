# Copy Button · Cult UI Vue

复制一行安装命令，查看剪贴板按钮给出的操作反馈。

只需要组件时安装 copy-button.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（copy-button-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/copy-button/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/copy-button.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/copy-button-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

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

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/copy-button`

### 可选的 shadcn-vue 版本

复用宿主项目控件。需要 Tailwind CSS v4。遇到覆盖提示时保留已有定制。

`button`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/copy-button-shadcn.json
```

`src/cult-ui/shadcn/CopyButtonShadcn.vue`

```ts
import CopyButtonShadcn from './cult-ui/shadcn/CopyButtonShadcn.vue'
```

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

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

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/copy-button-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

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

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `CopyButton`
- `value: string`（必填）
- `src?: string`
- `layout?: "inline" | "overlay"`
- `variant?: string`
- `tooltip?: string`
- `resetDelay?: number`
- `@error (error: unknown) => void`
- `@copied (value: string, src?: string | undefined) => void`
- `#trigger { copy, copied, label }`
- `#default { copied }`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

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

## 组件源码 · `copy-button.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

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

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
