# Vote Tally · Cult UI Vue

查看按得票数排列的列表，直接在每项说明旁点赞。

只需要组件时安装 vote-tally.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（vote-tally-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/vote-tally/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/vote-tally.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/vote-tally-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/vote-tally.json
```

`src/cult-ui/items/vote-tally.ts`

Vite · `src/App.vue`

```ts
import { VoteTally } from './cult-ui/items/vote-tally'
```

```vue
<script setup lang="ts">
import {
  VoteTally,
  VoteTallyGroup,
  VoteTallyItem,
  VoteTallyTrigger,
  VoteTallyCount,
  VoteTallyTitle,
} from './cult-ui/items/vote-tally'
</script>

<template>
  <VoteTally>
    <VoteTallyGroup>
      <VoteTallyItem value="dark">
        <VoteTallyTrigger>Vote <VoteTallyCount /></VoteTallyTrigger>
        <VoteTallyTitle>Dark mode</VoteTallyTitle>
      </VoteTallyItem>
    </VoteTallyGroup>
  </VoteTally>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { VoteTally } from '~~/src/cult-ui/items/vote-tally'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/vote-tally`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { VoteTally } from 'cult-ui-vue/vote-tally'
import 'cult-ui-vue/styles/vote-tally.css'
```

```vue
<script setup lang="ts">
import {
  VoteTally,
  VoteTallyGroup,
  VoteTallyItem,
  VoteTallyTrigger,
  VoteTallyCount,
  VoteTallyTitle,
} from 'cult-ui-vue/vote-tally'
import 'cult-ui-vue/styles/vote-tally.css'
</script>

<template>
  <VoteTally>
    <VoteTallyGroup>
      <VoteTallyItem value="dark">
        <VoteTallyTrigger>Vote <VoteTallyCount /></VoteTallyTrigger>
        <VoteTallyTitle>Dark mode</VoteTallyTitle>
      </VoteTallyItem>
    </VoteTallyGroup>
  </VoteTally>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/vote-tally-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./vote-tally-demo.json
```

`src/cult-ui/examples/vote-tally.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import VoteTallyDemo from './cult-ui/examples/vote-tally.vue'
</script>

<template>
  <VoteTallyDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import VoteTallyDemo from '~~/src/cult-ui/examples/vote-tally.vue'
</script>

<template>
  <VoteTallyDemo />
</template>
```

这里只提供界面和本地交互。请在自己的应用里接入实际服务。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `VoteTally`
- `disabled?: boolean`
- `modelValue?: VoteCounts`
- `value?: VoteCounts`
- `defaultValue?: VoteCounts`
- `votedItems?: Set<string>`
- `defaultVotedItems?: Set<string>`
- `votedFeatures?: Set<string>`
- `defaultVotedFeatures?: Set<string>`
- `@update:modelValue (...args: any[]) => void`
- `@update:value (...args: any[]) => void`
- `@valueChange (...args: any[]) => void`
- `@update:votedItems (...args: any[]) => void`
- `@votedItemsChange (...args: any[]) => void`
- `@update:votedFeatures (...args: any[]) => void`
- `@votedFeaturesChange (...args: any[]) => void`
- `#default { votes, votedItems, votedFeatures, disabled, vote, unvote, toggleVote, hasVoted, getVoteCount }`

### `VoteTallyRoot`
- `disabled?: boolean`
- `modelValue?: VoteCounts`
- `value?: VoteCounts`
- `defaultValue?: VoteCounts`
- `votedItems?: Set<string>`
- `defaultVotedItems?: Set<string>`
- `votedFeatures?: Set<string>`
- `defaultVotedFeatures?: Set<string>`
- `@update:modelValue (...args: any[]) => void`
- `@update:value (...args: any[]) => void`
- `@valueChange (...args: any[]) => void`
- `@update:votedItems (...args: any[]) => void`
- `@votedItemsChange (...args: any[]) => void`
- `@update:votedFeatures (...args: any[]) => void`
- `@votedFeaturesChange (...args: any[]) => void`
- `#default { votes, votedItems, votedFeatures, disabled, vote, unvote, toggleVote, hasVoted, getVoteCount }`

### `VoteTallyGroup`
- `sortBy?: "votes-asc" | "votes-desc" | "none"`
- `#default { votes, votedItems, votedFeatures, disabled, vote, unvote, toggleVote, hasVoted, getVoteCount }`

### `VoteTallyItem`
- `value: string`（必填）
- `disabled?: boolean`
- `#default { voted, count }`

### `VoteTallyTrigger`
- `#default { voted }`

### `VoteTallyCount`
- `#default`

### `VoteTallyTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `VoteTallyDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { VoteTally, VoteTallyGroup, VoteTallyItem, VoteTallyTrigger, VoteTallyCount, VoteTallyTitle, VoteTallyDescription } from './cult-ui/items/vote-tally'
import { ref } from 'vue'
import { ChevronUp } from '@lucide/vue'
const votes = ref<Record<string, number>>({ a: 34, b: 33, c: 17 })
const options = [
  { id: 'a', name: 'Getting started', detail: 'A hands-on introduction' },
  { id: 'b', name: 'Motion recipes', detail: 'Micro-interactions in Vue' },
  { id: 'c', name: 'Accessibility', detail: 'Keyboard and assistive tools' },
]
</script>
<template>
  <VoteTally v-model="votes">
    <VoteTallyGroup sort-by="votes-desc">
      <VoteTallyItem v-for="option in options" :key="option.id" :value="option.id">
        <VoteTallyTrigger :aria-label="'Vote for ' + option.name + ' · ' + votes[option.id]"
          ><ChevronUp :size="16" /><VoteTallyCount
        /></VoteTallyTrigger>
        <div>
          <VoteTallyTitle>{{ option.name }}</VoteTallyTitle><VoteTallyDescription>{{
            option.detail
          }}</VoteTallyDescription>
        </div>
      </VoteTallyItem>
    </VoteTallyGroup>
  </VoteTally>
</template>
```

## 组件源码 · `vote-tally.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { createTally } from '../shared/tally'
const group = createTally('VoteTally')
export const VoteTallyRoot = group.Root
export const VoteTallyGroup = group.Group
export const VoteTallyItem = group.Item
export const VoteTallyTrigger = group.Trigger
export const VoteTallyCount = group.Count
export const VoteTallyTitle = group.Title
export const VoteTallyDescription = group.Description
export const useVoteTally = group.useTally
export const VoteTally = Object.assign(group.Root, {
  Root: group.Root,
  Group: group.Group,
  Item: group.Item,
  Trigger: group.Trigger,
  Count: group.Count,
  Title: group.Title,
  Description: group.Description,
})
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
