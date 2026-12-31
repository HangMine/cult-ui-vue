# Prompt Library · Cult UI Vue

Search saved prompts, create a template and insert it into the current draft.

Install prompt-library.json to use the component in your own layout. Choose Include demo (prompt-library-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/prompt-library/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/prompt-library.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/prompt-library-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/prompt-library.json
```

`src/cult-ui/items/prompt-library.ts`

Vite · `src/App.vue`

```ts
import { PromptLibrary } from './cult-ui/items/prompt-library'
```

```vue
<script setup lang="ts">
import {
  PromptLibrary,
  PromptLibraryTrigger,
  PromptLibraryContent,
  PromptLibrarySearch,
  PromptLibraryList,
  PromptLibraryCreateTrigger,
  PromptLibraryCreateDialog,
} from './cult-ui/items/prompt-library'
</script>

<template>
  <PromptLibrary>
    <PromptLibraryTrigger />
    <PromptLibraryContent>
      <PromptLibrarySearch />
      <PromptLibraryList />
      <PromptLibraryCreateTrigger />
    </PromptLibraryContent>
    <PromptLibraryCreateDialog />
  </PromptLibrary>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { PromptLibrary } from '~~/src/cult-ui/items/prompt-library'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/prompt-library`

### Optional shadcn-vue block

Uses the host controls with Tailwind CSS v4. Decline overwrites to keep your customizations.

`button` · `command` · `dialog` · `input` · `popover` · `textarea`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/prompt-library-shadcn.json
```

`src/cult-ui/shadcn/PromptLibraryShadcn.vue`

```ts
import PromptLibraryShadcn from './cult-ui/shadcn/PromptLibraryShadcn.vue'
```

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { PromptLibrary } from 'cult-ui-vue/prompt-library'
import 'cult-ui-vue/styles/prompt-library.css'
```

```vue
<script setup lang="ts">
import {
  PromptLibrary,
  PromptLibraryTrigger,
  PromptLibraryContent,
  PromptLibrarySearch,
  PromptLibraryList,
  PromptLibraryCreateTrigger,
  PromptLibraryCreateDialog,
} from 'cult-ui-vue/prompt-library'
import 'cult-ui-vue/styles/prompt-library.css'
</script>

<template>
  <PromptLibrary>
    <PromptLibraryTrigger />
    <PromptLibraryContent>
      <PromptLibrarySearch />
      <PromptLibraryList />
      <PromptLibraryCreateTrigger />
    </PromptLibraryContent>
    <PromptLibraryCreateDialog />
  </PromptLibrary>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/prompt-library-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./prompt-library-demo.json
```

`src/cult-ui/examples/prompt-library.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import PromptLibraryDemo from './cult-ui/examples/prompt-library.vue'
</script>

<template>
  <PromptLibraryDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import PromptLibraryDemo from '~~/src/cult-ui/examples/prompt-library.vue'
</script>

<template>
  <PromptLibraryDemo />
</template>
```

These demos provide UI and local interactions. Connect your own services in the host app.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `PromptLibrary`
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

### `PromptLibraryTrigger`
- `asChild?: boolean`
- `label?: string`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `PromptLibraryContent`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `PromptLibrarySearch`
- `placeholder?: string`
- `@update:modelValue (...args: any[]) => void`

### `PromptLibraryList`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `PromptLibraryEmpty`
- `#default`

### `PromptLibraryGroup`
- `heading?: string`
- `#default`

### `PromptLibrarySeparator`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `PromptLibraryItem`
- `disabled?: boolean`
- `disablePreview?: boolean`
- `prompt?: LibraryEntry`
- `instruction?: LibraryEntry`
- `#default { entry, active }`

### `PromptLibraryItemTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `PromptLibraryItemDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `PromptLibraryHoverCard`
- `prompt?: LibraryEntry`
- `instruction?: LibraryEntry`
- `#default`

### `PromptLibraryFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `PromptLibraryCreateTrigger`
- `label?: string`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `PromptLibraryCreateDialog`
- `title?: string`
- `description?: string`
- `#default { prompts, instructions, items, activeIds, lastSelectedId, open, setOpen, query, createDialogOpen, setCreateDialogOpen, isActive, toggle, selectPrompt, addCustom, removeCustom, matches, preview, error }`

### `PromptLibraryWidget`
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
import { PromptLibrary, PromptLibraryTrigger, PromptLibraryContent, PromptLibrarySearch, PromptLibraryList, PromptLibraryFooter, PromptLibraryCreateTrigger, PromptLibraryCreateDialog } from './cult-ui/items/prompt-library'
import { ref } from 'vue'
const draft = ref('')
const prompts = ref([
  {
    id: 'summarize',
    title: 'Summarize',
    description: 'Find the key points',
    prompt: 'Summarize the following notes in three sentences.',
  },
  {
    id: 'translate',
    title: 'Translate',
    description: 'Translate into English',
    prompt: 'Translate this into clear English. Keep code unchanged.',
  },
  {
    id: 'review',
    title: 'Review code',
    description: 'Find maintenance issues',
    prompt: 'Review this Vue component for accessibility and performance.',
  },
])
</script>
<template>
  <div style="display: grid; gap: 14px; width: min(100%, 340px); justify-items: center">
    <PromptLibrary v-model:prompts="prompts" @insert="draft = $event">
      <PromptLibraryTrigger />
      <PromptLibraryContent>
        <PromptLibrarySearch /><PromptLibraryList /><PromptLibraryFooter
          ><PromptLibraryCreateTrigger
        /></PromptLibraryFooter>
      </PromptLibraryContent>
      <PromptLibraryCreateDialog />
    </PromptLibrary>
    <textarea
      class="cu-flow-input"
      rows="3"
      aria-label="Prompt"
      v-model="draft"
      placeholder="Insert a saved prompt…"
    />
  </div>
</template>
```

## Component source · `prompt-library.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { createLibrary } from '../shared/library'
const library = createLibrary('PromptLibrary')
export const PromptLibrary = library.Root
export const PromptLibraryTrigger = library.Trigger
export const PromptLibraryContent = library.Content
export const PromptLibrarySearch = library.Search
export const PromptLibraryList = library.List
export const PromptLibraryEmpty = library.Empty
export const PromptLibraryGroup = library.Group
export const PromptLibrarySeparator = library.Separator
export const PromptLibraryItem = library.Item
export const PromptLibraryItemTitle = library.ItemTitle
export const PromptLibraryItemDescription = library.ItemDescription
export const PromptLibraryHoverCard = library.HoverCard
export const PromptLibraryFooter = library.Footer
export const PromptLibraryCreateTrigger = library.CreateTrigger
export const PromptLibraryCreateDialog = library.CreateDialog
export const usePromptLibrary = library.useLibrary
export const PromptLibraryWidget = Object.assign(PromptLibrary, {
  Trigger: PromptLibraryTrigger,
  Content: PromptLibraryContent,
  Search: PromptLibrarySearch,
  List: PromptLibraryList,
  Empty: PromptLibraryEmpty,
  Group: PromptLibraryGroup,
  Separator: PromptLibrarySeparator,
  Item: PromptLibraryItem,
  ItemTitle: PromptLibraryItemTitle,
  ItemDescription: PromptLibraryItemDescription,
  HoverCard: PromptLibraryHoverCard,
  Footer: PromptLibraryFooter,
  CreateTrigger: PromptLibraryCreateTrigger,
  CreateDialog: PromptLibraryCreateDialog,
})
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
