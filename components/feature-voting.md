# Feature Voting · Cult UI Vue

Upvote feature requests and see how ordering by vote count changes their ranking.

Install feature-voting.json to use the component in your own layout. Choose Include demo (feature-voting-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/feature-voting/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/feature-voting.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/feature-voting-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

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

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/feature-voting`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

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

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/feature-voting-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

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

These demos provide UI and local interactions. Connect your own services in the host app.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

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
- `value: string` (required)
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

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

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

## Component source · `feature-voting.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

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

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
