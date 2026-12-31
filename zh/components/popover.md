# Popover · Cult UI Vue

打开反馈气泡，保存便签后再次展开并修改文字。

只需要组件时安装 popover.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（popover-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/popover/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/popover.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/popover-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/popover.json
```

`src/cult-ui/items/popover.ts`

Vite · `src/App.vue`

```ts
import { PopoverRoot } from './cult-ui/items/popover'
```

```vue
<script setup lang="ts">
import { PopoverRoot, PopoverTrigger, PopoverContent } from './cult-ui/items/popover'
</script>

<template>
  <PopoverRoot>
    <PopoverTrigger title="Details">Details</PopoverTrigger>
    <PopoverContent>Synced just now</PopoverContent>
  </PopoverRoot>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { PopoverRoot } from '~~/src/cult-ui/items/popover'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/popover`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { PopoverRoot } from 'cult-ui-vue/popover'
import 'cult-ui-vue/styles/popover.css'
```

```vue
<script setup lang="ts">
import { PopoverRoot, PopoverTrigger, PopoverContent } from 'cult-ui-vue/popover'
import 'cult-ui-vue/styles/popover.css'
</script>

<template>
  <PopoverRoot>
    <PopoverTrigger title="Details">Details</PopoverTrigger>
    <PopoverContent>Synced just now</PopoverContent>
  </PopoverRoot>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/popover-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./popover-demo.json
```

`src/cult-ui/examples/popover.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import PopoverRootDemo from './cult-ui/examples/popover.vue'
</script>

<template>
  <PopoverRootDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import PopoverRootDemo from '~~/src/cult-ui/examples/popover.vue'
</script>

<template>
  <PopoverRootDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `PopoverRoot`
- `defaultOpen?: boolean`
- `open?: boolean`
- `modelValue?: string`
- `@update:modelValue (...args: any[]) => void`
- `@update:open (...args: any[]) => void`
- `@openChange (...args: any[]) => void`
- `#default { note, open }`

### `PopoverTrigger`
- `asChild?: boolean`
- `title?: string`

### `PopoverNoteForm`
- `@submit (...args: any[]) => void`
- `#default { note }`

### `PopoverLabel`
- `htmlFor?: string`
- `#default`

### `PopoverTextarea`
- `modelValue?: string`
- `@update:modelValue (...args: any[]) => void`

### `PopoverHeader`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `PopoverBody`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `PopoverFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `PopoverCloseButton`
- `#default`

### `PopoverSubmitButton`
- `#default`

### `PopoverButton`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { PopoverRoot, PopoverTrigger, PopoverContent, PopoverNoteForm, PopoverTextarea, PopoverHeader, PopoverBody, PopoverFooter, PopoverCloseButton, PopoverSubmitButton } from './cult-ui/items/popover'
import { MessageSquare } from '@lucide/vue'
import { ref } from 'vue'
const note = ref('')
</script>
<template>
  <PopoverRoot>
    <PopoverTrigger title="Feedback"
      ><MessageSquare :size="16" /> {{ note ? 'Edit note' : 'Feedback' }}</PopoverTrigger
    >
    <PopoverContent>
      <PopoverNoteForm @submit="note = $event">
        <PopoverHeader><strong>Feedback</strong><PopoverCloseButton /></PopoverHeader>
        <PopoverBody
          ><PopoverTextarea placeholder="What can we improve?" aria-label="Note" required
        /></PopoverBody>
        <PopoverFooter
          ><small>Ctrl + Enter</small><PopoverSubmitButton>Save</PopoverSubmitButton></PopoverFooter
        >
      </PopoverNoteForm>
    </PopoverContent>
  </PopoverRoot>
  <small v-if="note" role="status" style="margin-left: 10px">Saved locally</small>
</template>
```

## 组件源码 · `popover.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { createNotePanel } from '../shared/note-panel'
const panel = createNotePanel('Popover')
export const PopoverRoot = panel.Root
export const PopoverTrigger = panel.Trigger
export const PopoverContent = panel.Content
export const PopoverNoteForm = panel.Form
export const PopoverLabel = panel.Label
export const PopoverTextarea = panel.Textarea
export const PopoverHeader = panel.Header
export const PopoverBody = panel.Body
export const PopoverFooter = panel.Footer
export const PopoverCloseButton = panel.CloseButton
export const PopoverSubmitButton = panel.SubmitButton
export const PopoverButton = panel.Button
export const PopoverForm = panel.Form
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
