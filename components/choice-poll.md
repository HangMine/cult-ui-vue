# Choice Poll · Cult UI Vue

Choose a layout in a single-choice poll and reveal the results after voting.

Install choice-poll.json to use the component in your own layout. Choose Include demo (choice-poll-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/choice-poll/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/choice-poll.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/choice-poll-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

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

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/choice-poll`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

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

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/choice-poll-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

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

These demos provide UI and local interactions. Connect your own services in the host app.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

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
- `value: string` (required)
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

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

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

## Component source · `choice-poll.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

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

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
