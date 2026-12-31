# Prompt Library · Cult UI Vue

搜索已有提示词，创建新模板，再把内容插入当前草稿。

只需要组件时安装 prompt-library.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（prompt-library-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/prompt-library/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/prompt-library.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/prompt-library-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/prompt-library.json
```

`src/cult-ui/items/prompt-library.ts`

Vite · `src/App.vue`

```ts
import { PromptLibrary } from './cult-ui/items/prompt-library'
```

```vue
<script setup lang="ts">
import {
  PromptLibrary,
  PromptLibraryTrigger,
  PromptLibraryContent,
  PromptLibrarySearch,
  PromptLibraryList,
  PromptLibraryCreateTrigger,
  PromptLibraryCreateDialog,
} from './cult-ui/items/prompt-library'
</script>

<template>
  <PromptLibrary>
    <PromptLibraryTrigger />
    <PromptLibraryContent>
      <PromptLibrarySearch />
      <PromptLibraryList />
      <PromptLibraryCreateTrigger />
    </PromptLibraryContent>
    <PromptLibraryCreateDialog />
  </PromptLibrary>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { PromptLibrary } from '~~/src/cult-ui/items/prompt-library'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/prompt-library`

### 可选的 shadcn-vue 版本

复用宿主项目控件。需要 Tailwind CSS v4。遇到覆盖提示时保留已有定制。

`button` · `command` · `dialog` · `input` · `popover` · `textarea`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/prompt-library-shadcn.json
```

`src/cult-ui/shadcn/PromptLibraryShadcn.vue`

```ts
import PromptLibraryShadcn from './cult-ui/shadcn/PromptLibraryShadcn.vue'
```

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { PromptLibrary } from 'cult-ui-vue/prompt-library'
import 'cult-ui-vue/styles/prompt-library.css'
```

```vue
<script setup lang="ts">
import {
  PromptLibrary,
  PromptLibraryTrigger,
  PromptLibraryContent,
  PromptLibrarySearch,
  PromptLibraryList,
  PromptLibraryCreateTrigger,
  PromptLibraryCreateDialog,
} from 'cult-ui-vue/prompt-library'
import 'cult-ui-vue/styles/prompt-library.css'
</script>

<template>
  <PromptLibrary>
    <PromptLibraryTrigger />
    <PromptLibraryContent>
      <PromptLibrarySearch />
      <PromptLibraryList />
      <PromptLibraryCreateTrigger />
    </PromptLibraryContent>
    <PromptLibraryCreateDialog />
  </PromptLibrary>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/prompt-library-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./prompt-library-demo.json
```

`src/cult-ui/examples/prompt-library.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import PromptLibraryDemo from './cult-ui/examples/prompt-library.vue'
</script>

<template>
  <PromptLibraryDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import PromptLibraryDemo from '~~/src/cult-ui/examples/prompt-library.vue'
</script>

<template>
  <PromptLibraryDemo />
</template>
```

这里只提供界面和本地交互。请在自己的应用里接入实际服务。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `PromptLibrary`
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

### `PromptLibraryTrigger`
- `asChild?: boolean`
- `label?: string`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `PromptLibraryContent`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `PromptLibrarySearch`
- `placeholder?: string`
- `@update:modelValue (...args: any[]) => void`

### `PromptLibraryList`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `PromptLibraryEmpty`
- `#default`

### `PromptLibraryGroup`
- `heading?: string`
- `#default`

### `PromptLibrarySeparator`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `PromptLibraryItem`
- `disabled?: boolean`
- `disablePreview?: boolean`
- `prompt?: LibraryEntry`
- `instruction?: LibraryEntry`
- `#default { entry, active }`

### `PromptLibraryItemTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `PromptLibraryItemDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `PromptLibraryHoverCard`
- `prompt?: LibraryEntry`
- `instruction?: LibraryEntry`
- `#default`

### `PromptLibraryFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `PromptLibraryCreateTrigger`
- `label?: string`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `PromptLibraryCreateDialog`
- `title?: string`
- `description?: string`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `PromptLibraryWidget`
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
import { PromptLibrary, PromptLibraryTrigger, PromptLibraryContent, PromptLibrarySearch, PromptLibraryList, PromptLibraryFooter, PromptLibraryCreateTrigger, PromptLibraryCreateDialog } from './cult-ui/items/prompt-library'
import { ref } from 'vue'
const draft = ref('')
const prompts = ref([
  {
    id: 'summarize',
    title: 'Summarize',
    description: 'Find the key points',
    prompt: 'Summarize the following notes in three sentences.',
  },
  {
    id: 'translate',
    title: 'Translate',
    description: 'Translate into English',
    prompt: 'Translate this into clear English. Keep code unchanged.',
  },
  {
    id: 'review',
    title: 'Review code',
    description: 'Find maintenance issues',
    prompt: 'Review this Vue component for accessibility and performance.',
  },
])
</script>
<template>
  <div style="display: grid; gap: 14px; width: min(100%, 340px); justify-items: center">
    <PromptLibrary v-model:prompts="prompts" @insert="draft = $event">
      <PromptLibraryTrigger />
      <PromptLibraryContent>
        <PromptLibrarySearch /><PromptLibraryList /><PromptLibraryFooter
          ><PromptLibraryCreateTrigger
        /></PromptLibraryFooter>
      </PromptLibraryContent>
      <PromptLibraryCreateDialog />
    </PromptLibrary>
    <textarea
      class="cu-flow-input"
      rows="3"
      aria-label="Prompt"
      v-model="draft"
      placeholder="Insert a saved prompt…"
    />
  </div>
</template>
```

## 组件源码 · `prompt-library.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { createLibrary } from '../shared/library'
const library = createLibrary('PromptLibrary')
export const PromptLibrary = library.Root
export const PromptLibraryTrigger = library.Trigger
export const PromptLibraryContent = library.Content
export const PromptLibrarySearch = library.Search
export const PromptLibraryList = library.List
export const PromptLibraryEmpty = library.Empty
export const PromptLibraryGroup = library.Group
export const PromptLibrarySeparator = library.Separator
export const PromptLibraryItem = library.Item
export const PromptLibraryItemTitle = library.ItemTitle
export const PromptLibraryItemDescription = library.ItemDescription
export const PromptLibraryHoverCard = library.HoverCard
export const PromptLibraryFooter = library.Footer
export const PromptLibraryCreateTrigger = library.CreateTrigger
export const PromptLibraryCreateDialog = library.CreateDialog
export const usePromptLibrary = library.useLibrary
export const PromptLibraryWidget = Object.assign(PromptLibrary, {
  Trigger: PromptLibraryTrigger,
  Content: PromptLibraryContent,
  Search: PromptLibrarySearch,
  List: PromptLibraryList,
  Empty: PromptLibraryEmpty,
  Group: PromptLibraryGroup,
  Separator: PromptLibrarySeparator,
  Item: PromptLibraryItem,
  ItemTitle: PromptLibraryItemTitle,
  ItemDescription: PromptLibraryItemDescription,
  HoverCard: PromptLibraryHoverCard,
  Footer: PromptLibraryFooter,
  CreateTrigger: PromptLibraryCreateTrigger,
  CreateDialog: PromptLibraryCreateDialog,
})
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
