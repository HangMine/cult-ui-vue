# Poll Widget · Cult UI Vue

Open a compact poll and try voting for the next demo with local sample data.

Install poll-widget.json to use the component in your own layout. Choose Include demo (poll-widget-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/poll-widget/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/poll-widget.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/poll-widget-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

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

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/poll-widget`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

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

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/poll-widget-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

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

These demos provide UI and local interactions. Connect your own services in the host app.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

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
- `value: string` (required)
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

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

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

## Component source · `poll-widget.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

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

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
