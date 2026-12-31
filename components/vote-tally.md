# Vote Tally · Cult UI Vue

Compare vote counts in a ranked list and upvote an item beside its description.

Install vote-tally.json to use the component in your own layout. Choose Include demo (vote-tally-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/vote-tally/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/vote-tally.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/vote-tally-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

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

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/vote-tally`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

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

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/vote-tally-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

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

These demos provide UI and local interactions. Connect your own services in the host app.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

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
- `value: string` (required)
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

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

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

## Component source · `vote-tally.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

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

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
