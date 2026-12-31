# Poll Widget · Cult UI Vue

在气泡弹窗中选择下一个示例，用本地数据体验投票。

只需要组件时安装 poll-widget.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（poll-widget-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/poll-widget/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/poll-widget.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/poll-widget-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/poll-widget.json
```

`src/cult-ui/items/poll-widget.ts`

Vite · `src/App.vue`

```ts
import { PollWidget } from './cult-ui/items/poll-widget'
```

```vue
<script setup lang="ts">
import { PollWidget } from './cult-ui/items/poll-widget'
</script>

<template>
  <PollWidget
    question="Pick a layout"
    mode="popover"
    :options="[{ id: 'grid', label: 'Grid' }, { id: 'list', label: 'List' }]"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { PollWidget } from '~~/src/cult-ui/items/poll-widget'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/poll-widget`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { PollWidget } from 'cult-ui-vue/poll-widget'
import 'cult-ui-vue/styles/poll-widget.css'
```

```vue
<script setup lang="ts">
import { PollWidget } from 'cult-ui-vue/poll-widget'
import 'cult-ui-vue/styles/poll-widget.css'
</script>

<template>
  <PollWidget
    question="Pick a layout"
    mode="popover"
    :options="[{ id: 'grid', label: 'Grid' }, { id: 'list', label: 'List' }]"
  />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/poll-widget-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./poll-widget-demo.json
```

`src/cult-ui/examples/poll-widget.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import PollWidgetDemo from './cult-ui/examples/poll-widget.vue'
</script>

<template>
  <PollWidgetDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import PollWidgetDemo from '~~/src/cult-ui/examples/poll-widget.vue'
</script>

<template>
  <PollWidgetDemo />
</template>
```

这里只提供界面和本地交互。请在自己的应用里接入实际服务。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `PollWidget`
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

### `PollWidgetRoot`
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

### `PollWidgetTrigger`
- `label?: string`
- `#default { question, description, options, mode, open, setOpen, selected, multiple, votes, hasVoted, totalVotes, disabled, showResults, select, isSelected, getPercentage, canSubmit, submitVote, animationPhase, successTitle, successDescription }`

### `PollWidgetContent`
- `#default { question, description, options, mode, open, setOpen, selected, multiple, votes, hasVoted, totalVotes, disabled, showResults, select, isSelected, getPercentage, canSubmit, submitVote, animationPhase, successTitle, successDescription }`

### `PollWidgetQuestion`
- `#default { question, description, options, mode, open, setOpen, selected, multiple, votes, hasVoted, totalVotes, disabled, showResults, select, isSelected, getPercentage, canSubmit, submitVote, animationPhase, successTitle, successDescription }`

### `PollWidgetOptions`
- `#default { question, description, options, mode, open, setOpen, selected, multiple, votes, hasVoted, totalVotes, disabled, showResults, select, isSelected, getPercentage, canSubmit, submitVote, animationPhase, successTitle, successDescription }`

### `PollWidgetOption`
- `value: string`（必填）
- `disabled?: boolean`
- `#default { selected, percentage }`

### `PollWidgetIndicator`
- `#default`

### `PollWidgetLabel`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `PollWidgetPercentage`
- `#default`

### `PollWidgetSubmit`
- `loadingText?: string`
- `#default { question, description, options, mode, open, setOpen, selected, multiple, votes, hasVoted, totalVotes, disabled, showResults, select, isSelected, getPercentage, canSubmit, submitVote, animationPhase, successTitle, successDescription }`

### `PollWidgetSuccess`
- `title?: string`
- `description?: string`
- `#default`

### `PollWidgetDialog`
- `#default { question, description, options, mode, open, setOpen, selected, multiple, votes, hasVoted, totalVotes, disabled, showResults, select, isSelected, getPercentage, canSubmit, submitVote, animationPhase, successTitle, successDescription }`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { PollWidget, PollWidgetTrigger, PollWidgetContent, PollWidgetQuestion, PollWidgetOptions, PollWidgetOption, PollWidgetResults, PollWidgetSubmit } from './cult-ui/items/poll-widget'
import { ref } from 'vue'
const options = [
  { id: '0', label: 'Dynamic island' },
  { id: '1', label: 'Animated dock' },
  { id: '2', label: 'Lightboard' },
]
const done = ref(false),
  votes = ref<Record<string, number>>({ '0': 41, '1': 28, '2': 9 })
function submit(ids: string[]) {
  if (done.value) return
  for (const id of ids) {
    if (Object.hasOwn(votes.value, id)) votes.value[id] = (votes.value[id] ?? 0) + 1
  }
  done.value = true
}
</script>
<template>
  <PollWidget
    question="Which demo should we publish?"
    description="Select one to vote."
    :options="options"
    :votes="votes"
    :has-voted="done"
    mode="popover"
    @vote="submit"
  >
    <PollWidgetTrigger>Take a quick poll</PollWidgetTrigger>
    <PollWidgetContent
      ><PollWidgetQuestion /><PollWidgetOptions /><PollWidgetResults /><PollWidgetSubmit
    /></PollWidgetContent>
  </PollWidget>
</template>
```

## 组件源码 · `poll-widget.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { createPoll } from '../shared/poll'
const group = createPoll('PollWidget')
export const PollWidgetRoot = group.Root
export const PollWidgetTrigger = group.Trigger
export const PollWidgetContent = group.Content
export const PollWidgetQuestion = group.Question
export const PollWidgetOptions = group.Options
export const PollWidgetOption = group.Option
export const PollWidgetIndicator = group.Indicator
export const PollWidgetLabel = group.Label
export const PollWidgetPercentage = group.Percentage
export const PollWidgetResults = group.Results
export const PollWidgetSubmit = group.Submit
export const PollWidgetSuccess = group.Success
export const PollWidgetDialog = group.Dialog
export const usePollWidget = group.usePoll
export const PollWidget = Object.assign(group.Root, {
  Root: group.Root,
  Trigger: group.Trigger,
  Content: group.Content,
  Question: group.Question,
  Options: group.Options,
  Option: group.Option,
  Indicator: group.Indicator,
  Label: group.Label,
  Percentage: group.Percentage,
  Results: group.Results,
  Submit: group.Submit,
  Success: group.Success,
  Dialog: group.Dialog,
})
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
