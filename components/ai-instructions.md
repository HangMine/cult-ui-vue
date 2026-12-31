# AI Instructions · Cult UI Vue

Create and search reusable instructions, then toggle the rules shown under the menu.

Install ai-instructions.json to use the component in your own layout. Choose Include demo (ai-instructions-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/ai-instructions/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/ai-instructions.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/ai-instructions-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/ai-instructions.json
```

`src/cult-ui/items/ai-instructions.ts`

Vite · `src/App.vue`

```ts
import { Instructions } from './cult-ui/items/ai-instructions'
```

```vue
<script setup lang="ts">
import {
  Instructions,
  InstructionsTrigger,
  InstructionsContent,
  InstructionsList,
  InstructionsCreateTrigger,
  InstructionsCreateDialog,
} from './cult-ui/items/ai-instructions'
</script>

<template>
  <Instructions>
    <InstructionsTrigger />
    <InstructionsContent>
      <InstructionsList />
      <InstructionsCreateTrigger />
    </InstructionsContent>
    <InstructionsCreateDialog />
  </Instructions>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { Instructions } from '~~/src/cult-ui/items/ai-instructions'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/ai-instructions`

### Optional shadcn-vue block

Uses the host controls with Tailwind CSS v4. Decline overwrites to keep your customizations.

`button` · `command` · `dialog` · `input` · `popover` · `textarea`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/ai-instructions-shadcn.json
```

`src/cult-ui/shadcn/InstructionsShadcn.vue`

```ts
import InstructionsShadcn from './cult-ui/shadcn/InstructionsShadcn.vue'
```

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { Instructions } from 'cult-ui-vue/ai-instructions'
import 'cult-ui-vue/styles/ai-instructions.css'
```

```vue
<script setup lang="ts">
import {
  Instructions,
  InstructionsTrigger,
  InstructionsContent,
  InstructionsList,
  InstructionsCreateTrigger,
  InstructionsCreateDialog,
} from 'cult-ui-vue/ai-instructions'
import 'cult-ui-vue/styles/ai-instructions.css'
</script>

<template>
  <Instructions>
    <InstructionsTrigger />
    <InstructionsContent>
      <InstructionsList />
      <InstructionsCreateTrigger />
    </InstructionsContent>
    <InstructionsCreateDialog />
  </Instructions>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/ai-instructions-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./ai-instructions-demo.json
```

`src/cult-ui/examples/ai-instructions.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import InstructionsDemo from './cult-ui/examples/ai-instructions.vue'
</script>

<template>
  <InstructionsDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import InstructionsDemo from '~~/src/cult-ui/examples/ai-instructions.vue'
</script>

<template>
  <InstructionsDemo />
</template>
```

These demos provide UI and local interactions. Connect your own services in the host app.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `Instructions`
- `defaultOpen?: boolean`
- `open?: boolean`
- `modelValue?: string[]`
- `value?: string[]`
- `defaultValue?: string[]`
- `prompts?: LibraryEntry[]`
- `instructions?: LibraryEntry[]`
- `@update:modelValue (...args: any[]) => void`
- `@update:value (...args: any[]) => void`
- `@select (...args: any[]) => void`
- `@insert (...args: any[]) => void`
- `@update:open (...args: any[]) => void`
- `@openChange (...args: any[]) => void`
- `@valueChange (...args: any[]) => void`
- `@update:prompts (...args: any[]) => void`
- `@promptsChange (...args: any[]) => void`
- `@update:instructions (...args: any[]) => void`
- `@instructionsChange (...args: any[]) => void`
- `@copyError (...args: any[]) => void`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `InstructionsTrigger`
- `asChild?: boolean`
- `label?: string`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `InstructionsContent`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `InstructionsSearch`
- `placeholder?: string`
- `@update:modelValue (...args: any[]) => void`

### `InstructionsList`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `InstructionsEmpty`
- `#default`

### `InstructionsGroup`
- `heading?: string`
- `#default`

### `InstructionsSeparator`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `InstructionsItem`
- `disabled?: boolean`
- `disablePreview?: boolean`
- `prompt?: LibraryEntry`
- `instruction?: LibraryEntry`
- `#default { entry, active }`

### `InstructionsItemTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `InstructionsItemDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `InstructionsHoverCard`
- `prompt?: LibraryEntry`
- `instruction?: LibraryEntry`
- `#default`

### `InstructionsFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `InstructionsCreateTrigger`
- `label?: string`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `InstructionsCreateDialog`
- `title?: string`
- `description?: string`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `InstructionsWidget`
- `defaultOpen?: boolean`
- `open?: boolean`
- `modelValue?: string[]`
- `value?: string[]`
- `defaultValue?: string[]`
- `prompts?: LibraryEntry[]`
- `instructions?: LibraryEntry[]`
- `@update:modelValue (...args: any[]) => void`
- `@update:value (...args: any[]) => void`
- `@select (...args: any[]) => void`
- `@insert (...args: any[]) => void`
- `@update:open (...args: any[]) => void`
- `@openChange (...args: any[]) => void`
- `@valueChange (...args: any[]) => void`
- `@update:prompts (...args: any[]) => void`
- `@promptsChange (...args: any[]) => void`
- `@update:instructions (...args: any[]) => void`
- `@instructionsChange (...args: any[]) => void`
- `@copyError (...args: any[]) => void`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { Instructions, InstructionsTrigger, InstructionsContent, InstructionsSearch, InstructionsList, InstructionsFooter, InstructionsCreateTrigger, InstructionsCreateDialog } from './cult-ui/items/ai-instructions'
import { ref } from 'vue'
const selected = ref(['tone'])
const rules = ref([
  {
    id: 'tone',
    title: 'Keep it short',
    description: 'Use a concise writing style',
    content: 'Lead with the answer and give a concrete example.',
  },
  {
    id: 'language',
    title: 'Use TypeScript',
    description: 'Strict Vue examples',
    content: 'Use native Vue 3 with TypeScript and script setup.',
  },
  {
    id: 'examples',
    title: 'Add tests',
    description: 'Include executable tests',
    content: 'Supply a small test for edge cases.',
  },
])
</script>
<template>
  <div style="display: grid; gap: 14px; width: min(100%, 340px); justify-items: center">
    <Instructions v-model:instructions="rules" v-model="selected">
      <InstructionsTrigger />
      <InstructionsContent>
        <InstructionsSearch /><InstructionsList /><InstructionsFooter
          ><InstructionsCreateTrigger
        /></InstructionsFooter>
      </InstructionsContent>
      <InstructionsCreateDialog />
    </Instructions>
    <div class="cu-inline">
      <small
        v-for="item in rules.filter((i) => selected.includes(i.id))"
        :key="item.id"
        class="cu-subtle cu-action"
        >{{ item.title }}</small
      >
    </div>
  </div>
</template>
```

## Component source · `ai-instructions.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { createLibrary } from '../shared/library'
const library = createLibrary('Instructions')
export const Instructions = library.Root
export const InstructionsTrigger = library.Trigger
export const InstructionsContent = library.Content
export const InstructionsSearch = library.Search
export const InstructionsList = library.List
export const InstructionsEmpty = library.Empty
export const InstructionsGroup = library.Group
export const InstructionsSeparator = library.Separator
export const InstructionsItem = library.Item
export const InstructionsItemTitle = library.ItemTitle
export const InstructionsItemDescription = library.ItemDescription
export const InstructionsHoverCard = library.HoverCard
export const InstructionsFooter = library.Footer
export const InstructionsCreateTrigger = library.CreateTrigger
export const InstructionsCreateDialog = library.CreateDialog
export const useInstructions = library.useLibrary
export const InstructionsWidget = Object.assign(Instructions, {
  Trigger: InstructionsTrigger,
  Content: InstructionsContent,
  Search: InstructionsSearch,
  List: InstructionsList,
  Empty: InstructionsEmpty,
  Group: InstructionsGroup,
  Separator: InstructionsSeparator,
  Item: InstructionsItem,
  ItemTitle: InstructionsItemTitle,
  ItemDescription: InstructionsItemDescription,
  HoverCard: InstructionsHoverCard,
  Footer: InstructionsFooter,
  CreateTrigger: InstructionsCreateTrigger,
  CreateDialog: InstructionsCreateDialog,
})
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
