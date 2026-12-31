# Feature Poll · Cult UI Vue

在本地勾选多项功能，模拟投票并查看各选项得票。

只需要组件时安装 feature-poll.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（feature-poll-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/feature-poll/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/feature-poll.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/feature-poll-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/feature-poll.json
```

`src/cult-ui/items/feature-poll.ts`

Vite · `src/App.vue`

```ts
import { FeaturePoll } from './cult-ui/items/feature-poll'
```

```vue
<script setup lang="ts">
import { FeaturePoll } from './cult-ui/items/feature-poll'
</script>

<template>
  <FeaturePoll
    question="Pick a layout"
    multiple
    :options="[{ id: 'grid', label: 'Grid' }, { id: 'list', label: 'List' }]"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { FeaturePoll } from '~~/src/cult-ui/items/feature-poll'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/feature-poll`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { FeaturePoll } from 'cult-ui-vue/feature-poll'
import 'cult-ui-vue/styles/feature-poll.css'
```

```vue
<script setup lang="ts">
import { FeaturePoll } from 'cult-ui-vue/feature-poll'
import 'cult-ui-vue/styles/feature-poll.css'
</script>

<template>
  <FeaturePoll
    question="Pick a layout"
    multiple
    :options="[{ id: 'grid', label: 'Grid' }, { id: 'list', label: 'List' }]"
  />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/feature-poll-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./feature-poll-demo.json
```

`src/cult-ui/examples/feature-poll.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import FeaturePollDemo from './cult-ui/examples/feature-poll.vue'
</script>

<template>
  <FeaturePollDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import FeaturePollDemo from '~~/src/cult-ui/examples/feature-poll.vue'
</script>

<template>
  <FeaturePollDemo />
</template>
```

这里只提供界面和本地交互。请在自己的应用里接入实际服务。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `FeaturePoll`
- `disabled?: boolean`
- `mode?: PollMode`
- `multiple?: boolean`
- `open?: boolean`
- `showResults?: boolean`
- `hasVoted?: boolean`
- `autoCollapseDelay?: number`
- `successDuration?: number`
- `successTitle?: string`
- `successDescription?: string`
- `modelValue?: PollSelection`
- `value?: PollSelection`
- `defaultValue?: PollSelection`
- `description?: string`
- `votes?: Record<string, number>`
- `question?: string`
- `options?: PollOption[]`
- `@update:modelValue (...args: any[]) => void`
- `@update:value (...args: any[]) => void`
- `@update:open (...args: any[]) => void`
- `@openChange (...args: any[]) => void`
- `@valueChange (...args: any[]) => void`
- `@vote (...args: any[]) => void`
- `#default { question, description, options, mode, open, setOpen, selected, multiple, votes, hasVoted, totalVotes, disabled, showResults, select, isSelected, getPercentage, canSubmit, submitVote, animationPhase, successTitle, successDescription }`

### `FeaturePollRoot`
- `disabled?: boolean`
- `mode?: PollMode`
- `multiple?: boolean`
- `open?: boolean`
- `showResults?: boolean`
- `hasVoted?: boolean`
- `autoCollapseDelay?: number`
- `successDuration?: number`
- `successTitle?: string`
- `successDescription?: string`
- `modelValue?: PollSelection`
- `value?: PollSelection`
- `defaultValue?: PollSelection`
- `description?: string`
- `votes?: Record<string, number>`
- `question?: string`
- `options?: PollOption[]`
- `@update:modelValue (...args: any[]) => void`
- `@update:value (...args: any[]) => void`
- `@update:open (...args: any[]) => void`
- `@openChange (...args: any[]) => void`
- `@valueChange (...args: any[]) => void`
- `@vote (...args: any[]) => void`
- `#default { question, description, options, mode, open, setOpen, selected, multiple, votes, hasVoted, totalVotes, disabled, showResults, select, isSelected, getPercentage, canSubmit, submitVote, animationPhase, successTitle, successDescription }`

### `FeaturePollHeader`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FeaturePollTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FeaturePollDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FeaturePollOptions`
- `#default { question, description, options, mode, open, setOpen, selected, multiple, votes, hasVoted, totalVotes, disabled, showResults, select, isSelected, getPercentage, canSubmit, submitVote, animationPhase, successTitle, successDescription }`

### `FeaturePollOption`
- `value: string`（必填）
- `disabled?: boolean`
- `#default { selected, percentage }`

### `FeaturePollIndicator`
- `#default`

### `FeaturePollLabel`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FeaturePollPercentage`
- `#default`

### `FeaturePollFooter`
- `totalVotes?: number`
- `#default { question, description, options, mode, open, setOpen, selected, multiple, votes, hasVoted, totalVotes, disabled, showResults, select, isSelected, getPercentage, canSubmit, submitVote, animationPhase, successTitle, successDescription }`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { FeaturePoll, FeaturePollHeader, FeaturePollTitle, FeaturePollDescription, FeaturePollOptions, FeaturePollOption, FeaturePollIndicator, FeaturePollLabel, FeaturePollProgress, FeaturePollPercentage, FeaturePollFooter } from './cult-ui/items/feature-poll'
import { ref } from 'vue'
const options = [
  { id: '0', label: 'Shared projects' },
  { id: '1', label: 'Team analytics' },
  { id: '2', label: 'Custom colors' },
]
const done = ref(false),
  votes = ref<Record<string, number>>({ '0': 41, '1': 28, '2': 9 })
const value = ref<string | string[]>([])
function submit(ids: string[]) {
  if (done.value) return
  for (const id of ids) {
    if (Object.hasOwn(votes.value, id)) votes.value[id] = (votes.value[id] ?? 0) + 1
  }
  done.value = true
}
</script>
<template>
  <FeaturePoll :multiple="true" :votes="votes" :has-voted="done" :show-results="done" v-model="value">
    <FeaturePollHeader
      ><FeaturePollTitle>Choose the next features</FeaturePollTitle
      ><FeaturePollDescription>Select all that apply.</FeaturePollDescription></FeaturePollHeader
    >
    <FeaturePollOptions aria-label="Options">
      <FeaturePollOption v-for="item in options" :key="item.id" :value="item.id">
        <FeaturePollProgress /><FeaturePollIndicator /><FeaturePollLabel>{{
          item.label
        }}</FeaturePollLabel
        ><FeaturePollPercentage />
      </FeaturePollOption>
    </FeaturePollOptions>
    <FeaturePollFooter v-if="done" />
    <button
      class="cu-action"
      v-else
      :disabled="!value.length"
      @click="submit(Array.isArray(value) ? value : [value])"
    >
      Vote
    </button>
  </FeaturePoll>
</template>
```

## 组件源码 · `feature-poll.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { createPoll } from '../shared/poll'
const group = createPoll('FeaturePoll')
export const FeaturePollRoot = group.Root
export const FeaturePollHeader = group.Header
export const FeaturePollTitle = group.Title
export const FeaturePollDescription = group.Description
export const FeaturePollOptions = group.Options
export const FeaturePollOption = group.Option
export const FeaturePollIndicator = group.Indicator
export const FeaturePollLabel = group.Label
export const FeaturePollProgress = group.Progress
export const FeaturePollPercentage = group.Percentage
export const FeaturePollFooter = group.Footer
export const useFeaturePoll = group.usePoll
export const FeaturePoll = Object.assign(group.Root, {
  Root: group.Root,
  Header: group.Header,
  Title: group.Title,
  Description: group.Description,
  Options: group.Options,
  Option: group.Option,
  Indicator: group.Indicator,
  Label: group.Label,
  Progress: group.Progress,
  Percentage: group.Percentage,
  Footer: group.Footer,
})
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
