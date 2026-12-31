# Floating Panel · Cult UI Vue

展开悬浮便签编辑器，通过同一个按钮再次编辑已保存的内容。

只需要组件时安装 floating-panel.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（floating-panel-demo.json），一起安装示例和所需依赖。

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

```vue
<script setup lang="ts">
import { FloatingPanelRoot, FloatingPanelTrigger, FloatingPanelContent } from './cult-ui/items/floating-panel'
</script>

<template>
  <FloatingPanelRoot>
    <FloatingPanelTrigger title="New note">New note</FloatingPanelTrigger>
    <FloatingPanelContent><textarea aria-label="Note" /></FloatingPanelContent>
  </FloatingPanelRoot>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { FloatingPanelRoot } from '~~/src/cult-ui/items/floating-panel'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/floating-panel`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { FloatingPanelRoot } from 'cult-ui-vue/floating-panel'
import 'cult-ui-vue/styles/floating-panel.css'
```

```vue
<script setup lang="ts">
import { FloatingPanelRoot, FloatingPanelTrigger, FloatingPanelContent } from 'cult-ui-vue/floating-panel'
import 'cult-ui-vue/styles/floating-panel.css'
</script>

<template>
  <FloatingPanelRoot>
    <FloatingPanelTrigger title="New note">New note</FloatingPanelTrigger>
    <FloatingPanelContent><textarea aria-label="Note" /></FloatingPanelContent>
  </FloatingPanelRoot>
</template>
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

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import FloatingPanelRootDemo from './cult-ui/examples/floating-panel.vue'
</script>

<template>
  <FloatingPanelRootDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import FloatingPanelRootDemo from '~~/src/cult-ui/examples/floating-panel.vue'
</script>

<template>
  <FloatingPanelRootDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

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

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { FloatingPanelRoot, FloatingPanelTrigger, FloatingPanelContent, FloatingPanelForm, FloatingPanelTextarea, FloatingPanelHeader, FloatingPanelBody, FloatingPanelFooter, FloatingPanelCloseButton, FloatingPanelSubmitButton } from './cult-ui/items/floating-panel'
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
