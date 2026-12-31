# AI Instructions · Cult UI Vue

在弹窗中创建、搜索和启用指令，已选规则会显示在菜单下方。

只需要组件时安装 ai-instructions.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（ai-instructions-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/ai-instructions/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/ai-instructions.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/ai-instructions-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/ai-instructions.json
```

`src/cult-ui/items/ai-instructions.ts`

Vite · `src/App.vue`

```ts
import { Instructions } from './cult-ui/items/ai-instructions'
```

```vue
<script setup lang="ts">
import {
  Instructions,
  InstructionsTrigger,
  InstructionsContent,
  InstructionsList,
  InstructionsCreateTrigger,
  InstructionsCreateDialog,
} from './cult-ui/items/ai-instructions'
</script>

<template>
  <Instructions>
    <InstructionsTrigger />
    <InstructionsContent>
      <InstructionsList />
      <InstructionsCreateTrigger />
    </InstructionsContent>
    <InstructionsCreateDialog />
  </Instructions>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { Instructions } from '~~/src/cult-ui/items/ai-instructions'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/ai-instructions`

### 可选的 shadcn-vue 版本

复用宿主项目控件。需要 Tailwind CSS v4。遇到覆盖提示时保留已有定制。

`button` · `command` · `dialog` · `input` · `popover` · `textarea`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/ai-instructions-shadcn.json
```

`src/cult-ui/shadcn/InstructionsShadcn.vue`

```ts
import InstructionsShadcn from './cult-ui/shadcn/InstructionsShadcn.vue'
```

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { Instructions } from 'cult-ui-vue/ai-instructions'
import 'cult-ui-vue/styles/ai-instructions.css'
```

```vue
<script setup lang="ts">
import {
  Instructions,
  InstructionsTrigger,
  InstructionsContent,
  InstructionsList,
  InstructionsCreateTrigger,
  InstructionsCreateDialog,
} from 'cult-ui-vue/ai-instructions'
import 'cult-ui-vue/styles/ai-instructions.css'
</script>

<template>
  <Instructions>
    <InstructionsTrigger />
    <InstructionsContent>
      <InstructionsList />
      <InstructionsCreateTrigger />
    </InstructionsContent>
    <InstructionsCreateDialog />
  </Instructions>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/ai-instructions-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./ai-instructions-demo.json
```

`src/cult-ui/examples/ai-instructions.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import InstructionsDemo from './cult-ui/examples/ai-instructions.vue'
</script>

<template>
  <InstructionsDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import InstructionsDemo from '~~/src/cult-ui/examples/ai-instructions.vue'
</script>

<template>
  <InstructionsDemo />
</template>
```

这里只提供界面和本地交互。请在自己的应用里接入实际服务。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `Instructions`
- `defaultOpen?: boolean`
- `open?: boolean`
- `modelValue?: string[]`
- `value?: string[]`
- `defaultValue?: string[]`
- `prompts?: LibraryEntry[]`
- `instructions?: LibraryEntry[]`
- `@update:modelValue (...args: any[]) => void`
- `@update:value (...args: any[]) => void`
- `@select (...args: any[]) => void`
- `@insert (...args: any[]) => void`
- `@update:open (...args: any[]) => void`
- `@openChange (...args: any[]) => void`
- `@valueChange (...args: any[]) => void`
- `@update:prompts (...args: any[]) => void`
- `@promptsChange (...args: any[]) => void`
- `@update:instructions (...args: any[]) => void`
- `@instructionsChange (...args: any[]) => void`
- `@copyError (...args: any[]) => void`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `InstructionsTrigger`
- `asChild?: boolean`
- `label?: string`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `InstructionsContent`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `InstructionsSearch`
- `placeholder?: string`
- `@update:modelValue (...args: any[]) => void`

### `InstructionsList`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `InstructionsEmpty`
- `#default`

### `InstructionsGroup`
- `heading?: string`
- `#default`

### `InstructionsSeparator`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `InstructionsItem`
- `disabled?: boolean`
- `disablePreview?: boolean`
- `prompt?: LibraryEntry`
- `instruction?: LibraryEntry`
- `#default { entry, active }`

### `InstructionsItemTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `InstructionsItemDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `InstructionsHoverCard`
- `prompt?: LibraryEntry`
- `instruction?: LibraryEntry`
- `#default`

### `InstructionsFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `InstructionsCreateTrigger`
- `label?: string`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `InstructionsCreateDialog`
- `title?: string`
- `description?: string`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `InstructionsWidget`
- `defaultOpen?: boolean`
- `open?: boolean`
- `modelValue?: string[]`
- `value?: string[]`
- `defaultValue?: string[]`
- `prompts?: LibraryEntry[]`
- `instructions?: LibraryEntry[]`
- `@update:modelValue (...args: any[]) => void`
- `@update:value (...args: any[]) => void`
- `@select (...args: any[]) => void`
- `@insert (...args: any[]) => void`
- `@update:open (...args: any[]) => void`
- `@openChange (...args: any[]) => void`
- `@valueChange (...args: any[]) => void`
- `@update:prompts (...args: any[]) => void`
- `@promptsChange (...args: any[]) => void`
- `@update:instructions (...args: any[]) => void`
- `@instructionsChange (...args: any[]) => void`
- `@copyError (...args: any[]) => void`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { Instructions, InstructionsTrigger, InstructionsContent, InstructionsSearch, InstructionsList, InstructionsFooter, InstructionsCreateTrigger, InstructionsCreateDialog } from './cult-ui/items/ai-instructions'
import { ref } from 'vue'
const selected = ref(['tone'])
const rules = ref([
  {
    id: 'tone',
    title: 'Keep it short',
    description: 'Use a concise writing style',
    content: 'Lead with the answer and give a concrete example.',
  },
  {
    id: 'language',
    title: 'Use TypeScript',
    description: 'Strict Vue examples',
    content: 'Use native Vue 3 with TypeScript and script setup.',
  },
  {
    id: 'examples',
    title: 'Add tests',
    description: 'Include executable tests',
    content: 'Supply a small test for edge cases.',
  },
])
</script>
<template>
  <div style="display: grid; gap: 14px; width: min(100%, 340px); justify-items: center">
    <Instructions v-model:instructions="rules" v-model="selected">
      <InstructionsTrigger />
      <InstructionsContent>
        <InstructionsSearch /><InstructionsList /><InstructionsFooter
          ><InstructionsCreateTrigger
        /></InstructionsFooter>
      </InstructionsContent>
      <InstructionsCreateDialog />
    </Instructions>
    <div class="cu-inline">
      <small
        v-for="item in rules.filter((i) => selected.includes(i.id))"
        :key="item.id"
        class="cu-subtle cu-action"
        >{{ item.title }}</small
      >
    </div>
  </div>
</template>
```

## 组件源码 · `ai-instructions.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { createLibrary } from '../shared/library'
const library = createLibrary('Instructions')
export const Instructions = library.Root
export const InstructionsTrigger = library.Trigger
export const InstructionsContent = library.Content
export const InstructionsSearch = library.Search
export const InstructionsList = library.List
export const InstructionsEmpty = library.Empty
export const InstructionsGroup = library.Group
export const InstructionsSeparator = library.Separator
export const InstructionsItem = library.Item
export const InstructionsItemTitle = library.ItemTitle
export const InstructionsItemDescription = library.ItemDescription
export const InstructionsHoverCard = library.HoverCard
export const InstructionsFooter = library.Footer
export const InstructionsCreateTrigger = library.CreateTrigger
export const InstructionsCreateDialog = library.CreateDialog
export const useInstructions = library.useLibrary
export const InstructionsWidget = Object.assign(Instructions, {
  Trigger: InstructionsTrigger,
  Content: InstructionsContent,
  Search: InstructionsSearch,
  List: InstructionsList,
  Empty: InstructionsEmpty,
  Group: InstructionsGroup,
  Separator: InstructionsSeparator,
  Item: InstructionsItem,
  ItemTitle: InstructionsItemTitle,
  ItemDescription: InstructionsItemDescription,
  HoverCard: InstructionsHoverCard,
  Footer: InstructionsFooter,
  CreateTrigger: InstructionsCreateTrigger,
  CreateDialog: InstructionsCreateDialog,
})
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
