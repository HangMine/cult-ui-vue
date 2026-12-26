# Floating Panel · Cult UI Vue

展开悬浮便签编辑器，通过同一个按钮再次编辑已保存的内容。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/floating-panel/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/floating-panel.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/floating-panel-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/floating-panel.json
```

`src/cult-ui/items/floating-panel.ts`

Vite · `src/App.vue`

```ts
import { FloatingPanelRoot } from './cult-ui/items/floating-panel'
```

Nuxt 4 · `app/app.vue`

```ts
import { FloatingPanelRoot } from '~~/src/cult-ui/items/floating-panel'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/floating-panel`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { FloatingPanelRoot } from 'cult-ui-vue/floating-panel'
import 'cult-ui-vue/styles/floating-panel.css'
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/floating-panel-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./floating-panel-demo.json
```

`src/cult-ui/examples/floating-panel.vue`

## API

### `FloatingPanelRoot`
- `defaultOpen?: boolean`
- `open?: boolean`
- `modelValue?: string`
- `@update:modelValue (...args: any[]) => void`
- `@update:open (...args: any[]) => void`
- `@openChange (...args: any[]) => void`
- `#default { note, open }`

### `FloatingPanelTrigger`
- `asChild?: boolean`
- `title?: string`

### `FloatingPanelForm`
- `@submit (...args: any[]) => void`
- `#default { note }`

### `FloatingPanelLabel`
- `htmlFor?: string`
- `#default`

### `FloatingPanelTextarea`
- `modelValue?: string`
- `@update:modelValue (...args: any[]) => void`

### `FloatingPanelHeader`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FloatingPanelBody`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FloatingPanelFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FloatingPanelCloseButton`
- `#default`

### `FloatingPanelSubmitButton`
- `#default`

### `FloatingPanelButton`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FloatingPanelTitle`
- `#default`

## 示例代码

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import {
  FloatingPanelRoot,
  FloatingPanelTrigger,
  FloatingPanelContent,
  FloatingPanelForm,
  FloatingPanelTextarea,
  FloatingPanelHeader,
  FloatingPanelBody,
  FloatingPanelFooter,
  FloatingPanelCloseButton,
  FloatingPanelSubmitButton,
} from 'cult-ui-vue'
import { StickyNote } from '@lucide/vue'
import { ref } from 'vue'
const note = ref('')
</script>
<template>
  <FloatingPanelRoot>
    <FloatingPanelTrigger title="New note"
      ><StickyNote :size="16" /> {{ note ? 'Edit note' : 'New note' }}</FloatingPanelTrigger
    >
    <FloatingPanelContent>
      <FloatingPanelForm @submit="note = $event">
        <FloatingPanelHeader
          ><strong>Add a note</strong><FloatingPanelCloseButton
        /></FloatingPanelHeader>
        <FloatingPanelBody
          ><FloatingPanelTextarea placeholder="Write a note…" aria-label="Note" required
        /></FloatingPanelBody>
        <FloatingPanelFooter
          ><small>Ctrl + Enter</small
          ><FloatingPanelSubmitButton>Save</FloatingPanelSubmitButton></FloatingPanelFooter
        >
      </FloatingPanelForm>
    </FloatingPanelContent>
  </FloatingPanelRoot>
  <small v-if="note" role="status" style="margin-left: 10px">Saved locally</small>
</template>
```

## 组件源码 · `floating-panel.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { createNotePanel } from '../shared/note-panel'
const panel = createNotePanel('FloatingPanel')
export const FloatingPanelRoot = panel.Root
export const FloatingPanelTrigger = panel.Trigger
export const FloatingPanelContent = panel.Content
export const FloatingPanelForm = panel.Form
export const FloatingPanelLabel = panel.Label
export const FloatingPanelTextarea = panel.Textarea
export const FloatingPanelHeader = panel.Header
export const FloatingPanelBody = panel.Body
export const FloatingPanelFooter = panel.Footer
export const FloatingPanelCloseButton = panel.CloseButton
export const FloatingPanelSubmitButton = panel.SubmitButton
export const FloatingPanelButton = panel.Button
export const FloatingPanelTitle = panel.Title
export const FloatingPanel = panel
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
