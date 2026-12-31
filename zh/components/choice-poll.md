# Choice Poll · Cult UI Vue

选择喜欢的布局，在本地模拟投票并查看结果。

只需要组件时安装 choice-poll.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（choice-poll-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/choice-poll/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/choice-poll.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/choice-poll-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/choice-poll.json
```

`src/cult-ui/items/choice-poll.ts`

Vite · `src/App.vue`

```ts
import { ChoicePoll } from './cult-ui/items/choice-poll'
```

```vue
<script setup lang="ts">
import { ChoicePoll } from './cult-ui/items/choice-poll'
</script>

<template>
  <ChoicePoll
    question="Pick a layout"
    :multiple="false"
    :options="[{ id: 'grid', label: 'Grid' }, { id: 'list', label: 'List' }]"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { ChoicePoll } from '~~/src/cult-ui/items/choice-poll'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/choice-poll`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { ChoicePoll } from 'cult-ui-vue/choice-poll'
import 'cult-ui-vue/styles/choice-poll.css'
```

```vue
<script setup lang="ts">
import { ChoicePoll } from 'cult-ui-vue/choice-poll'
import 'cult-ui-vue/styles/choice-poll.css'
</script>

<template>
  <ChoicePoll
    question="Pick a layout"
    :multiple="false"
    :options="[{ id: 'grid', label: 'Grid' }, { id: 'list', label: 'List' }]"
  />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/choice-poll-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./choice-poll-demo.json
```

`src/cult-ui/examples/choice-poll.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import ChoicePollDemo from './cult-ui/examples/choice-poll.vue'
</script>

<template>
  <ChoicePollDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import ChoicePollDemo from '~~/src/cult-ui/examples/choice-poll.vue'
</script>

<template>
  <ChoicePollDemo />
</template>
```

这里只提供界面和本地交互。请在自己的应用里接入实际服务。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `ChoicePoll`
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

### `ChoicePollRoot`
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

### `ChoicePollHeader`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `ChoicePollTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `ChoicePollDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `ChoicePollOptions`
- `#default { question, description, options, mode, open, setOpen, selected, multiple, votes, hasVoted, totalVotes, disabled, showResults, select, isSelected, getPercentage, canSubmit, submitVote, animationPhase, successTitle, successDescription }`

### `ChoicePollOption`
- `value: string`（必填）
- `disabled?: boolean`
- `#default { selected, percentage }`

### `ChoicePollIndicator`
- `#default`

### `ChoicePollLabel`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `ChoicePollPercentage`
- `#default`

### `ChoicePollFooter`
- `totalVotes?: number`
- `#default { question, description, options, mode, open, setOpen, selected, multiple, votes, hasVoted, totalVotes, disabled, showResults, select, isSelected, getPercentage, canSubmit, submitVote, animationPhase, successTitle, successDescription }`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { ChoicePoll, ChoicePollHeader, ChoicePollTitle, ChoicePollDescription, ChoicePollOptions, ChoicePollOption, ChoicePollIndicator, ChoicePollLabel, ChoicePollProgress, ChoicePollPercentage, ChoicePollFooter } from './cult-ui/items/choice-poll'
import { ref } from 'vue'
const options = [
  { id: '0', label: 'Grid' },
  { id: '1', label: 'List' },
  { id: '2', label: 'Compact' },
]
const done = ref(false),
  votes = ref<Record<string, number>>({ '0': 41, '1': 28, '2': 9 })
const value = ref<string | string[]>('')
function submit(ids: string[]) {
  if (done.value) return
  for (const id of ids) {
    if (Object.hasOwn(votes.value, id)) votes.value[id] = (votes.value[id] ?? 0) + 1
  }
  done.value = true
}
</script>
<template>
  <ChoicePoll :multiple="false" :votes="votes" :has-voted="done" :show-results="done" v-model="value">
    <ChoicePollHeader
      ><ChoicePollTitle>Pick a layout</ChoicePollTitle
      ><ChoicePollDescription>How do you prefer to browse?</ChoicePollDescription></ChoicePollHeader
    >
    <ChoicePollOptions aria-label="Options">
      <ChoicePollOption v-for="item in options" :key="item.id" :value="item.id">
        <ChoicePollProgress /><ChoicePollIndicator /><ChoicePollLabel>{{ item.label }}</ChoicePollLabel
        ><ChoicePollPercentage />
      </ChoicePollOption>
    </ChoicePollOptions>
    <ChoicePollFooter v-if="done" />
    <button
      class="cu-action"
      v-else
      :disabled="!value.length"
      @click="submit(Array.isArray(value) ? value : [value])"
    >
      Vote
    </button>
  </ChoicePoll>
</template>
```

## 组件源码 · `choice-poll.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { createPoll } from '../shared/poll'
const group = createPoll('ChoicePoll')
export const ChoicePollRoot = group.Root
export const ChoicePollHeader = group.Header
export const ChoicePollTitle = group.Title
export const ChoicePollDescription = group.Description
export const ChoicePollOptions = group.Options
export const ChoicePollOption = group.Option
export const ChoicePollIndicator = group.Indicator
export const ChoicePollLabel = group.Label
export const ChoicePollProgress = group.Progress
export const ChoicePollPercentage = group.Percentage
export const ChoicePollFooter = group.Footer
export const useChoicePoll = group.usePoll
export const ChoicePoll = Object.assign(group.Root, {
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
