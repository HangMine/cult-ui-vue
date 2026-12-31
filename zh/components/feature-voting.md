# Feature Voting · Cult UI Vue

给功能需求投票，观察列表怎样按票数重新排序。

只需要组件时安装 feature-voting.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（feature-voting-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/feature-voting/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/feature-voting.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/feature-voting-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/feature-voting.json
```

`src/cult-ui/items/feature-voting.ts`

Vite · `src/App.vue`

```ts
import { FeatureVoting } from './cult-ui/items/feature-voting'
```

```vue
<script setup lang="ts">
import {
  FeatureVoting,
  FeatureVotingGroup,
  FeatureVotingItem,
  FeatureVotingTrigger,
  FeatureVotingCount,
  FeatureVotingTitle,
} from './cult-ui/items/feature-voting'
</script>

<template>
  <FeatureVoting>
    <FeatureVotingGroup>
      <FeatureVotingItem value="dark">
        <FeatureVotingTrigger>Vote <FeatureVotingCount /></FeatureVotingTrigger>
        <FeatureVotingTitle>Dark mode</FeatureVotingTitle>
      </FeatureVotingItem>
    </FeatureVotingGroup>
  </FeatureVoting>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { FeatureVoting } from '~~/src/cult-ui/items/feature-voting'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/feature-voting`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { FeatureVoting } from 'cult-ui-vue/feature-voting'
import 'cult-ui-vue/styles/feature-voting.css'
```

```vue
<script setup lang="ts">
import {
  FeatureVoting,
  FeatureVotingGroup,
  FeatureVotingItem,
  FeatureVotingTrigger,
  FeatureVotingCount,
  FeatureVotingTitle,
} from 'cult-ui-vue/feature-voting'
import 'cult-ui-vue/styles/feature-voting.css'
</script>

<template>
  <FeatureVoting>
    <FeatureVotingGroup>
      <FeatureVotingItem value="dark">
        <FeatureVotingTrigger>Vote <FeatureVotingCount /></FeatureVotingTrigger>
        <FeatureVotingTitle>Dark mode</FeatureVotingTitle>
      </FeatureVotingItem>
    </FeatureVotingGroup>
  </FeatureVoting>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/feature-voting-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./feature-voting-demo.json
```

`src/cult-ui/examples/feature-voting.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import FeatureVotingDemo from './cult-ui/examples/feature-voting.vue'
</script>

<template>
  <FeatureVotingDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import FeatureVotingDemo from '~~/src/cult-ui/examples/feature-voting.vue'
</script>

<template>
  <FeatureVotingDemo />
</template>
```

这里只提供界面和本地交互。请在自己的应用里接入实际服务。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `FeatureVoting`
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

### `FeatureVotingRoot`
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

### `FeatureVotingGroup`
- `sortBy?: "votes-asc" | "votes-desc" | "none"`
- `#default { votes, votedItems, votedFeatures, disabled, vote, unvote, toggleVote, hasVoted, getVoteCount }`

### `FeatureVotingItem`
- `value: string`（必填）
- `disabled?: boolean`
- `#default { voted, count }`

### `FeatureVotingTrigger`
- `#default { voted }`

### `FeatureVotingCount`
- `#default`

### `FeatureVotingTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FeatureVotingDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { FeatureVoting, FeatureVotingGroup, FeatureVotingItem, FeatureVotingTrigger, FeatureVotingCount, FeatureVotingTitle, FeatureVotingDescription } from './cult-ui/items/feature-voting'
import { ref } from 'vue'
import { ChevronUp } from '@lucide/vue'
const votes = ref<Record<string, number>>({ a: 34, b: 33, c: 17 })
const options = [
  { id: 'a', name: 'Theme builder', detail: 'Customize the color palette' },
  { id: 'b', name: 'Figma library', detail: 'Design with ready-to-use components' },
  { id: 'c', name: 'Mobile examples', detail: 'See touch patterns in action' },
]
</script>
<template>
  <FeatureVoting v-model="votes">
    <FeatureVotingGroup sort-by="votes-desc">
      <FeatureVotingItem v-for="option in options" :key="option.id" :value="option.id">
        <FeatureVotingTrigger :aria-label="'Vote for ' + option.name + ' · ' + votes[option.id]"
          ><ChevronUp :size="16" /><FeatureVotingCount
        /></FeatureVotingTrigger>
        <div>
          <FeatureVotingTitle>{{ option.name }}</FeatureVotingTitle><FeatureVotingDescription>{{
            option.detail
          }}</FeatureVotingDescription>
        </div>
      </FeatureVotingItem>
    </FeatureVotingGroup>
  </FeatureVoting>
</template>
```

## 组件源码 · `feature-voting.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { createTally } from '../shared/tally'
const group = createTally('FeatureVoting')
export const FeatureVotingRoot = group.Root
export const FeatureVotingGroup = group.Group
export const FeatureVotingItem = group.Item
export const FeatureVotingTrigger = group.Trigger
export const FeatureVotingCount = group.Count
export const FeatureVotingTitle = group.Title
export const FeatureVotingDescription = group.Description
export const useFeatureVoting = group.useTally
export const FeatureVoting = Object.assign(group.Root, {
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
