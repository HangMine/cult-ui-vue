# Feature Poll · Cult UI Vue

Select several features in one poll and see the results for each option.

Install feature-poll.json to use the component in your own layout. Choose Include demo (feature-poll-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/feature-poll/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/feature-poll.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/feature-poll-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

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

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/feature-poll`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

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

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/feature-poll-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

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

These demos provide UI and local interactions. Connect your own services in the host app.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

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
- `value: string` (required)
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

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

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

## Component source · `feature-poll.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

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

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
