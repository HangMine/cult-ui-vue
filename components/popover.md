# Popover · Cult UI Vue

Open a feedback popover, save a note and reopen it to edit the text.

Install popover.json to use the component in your own layout. Choose Include demo (popover-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/popover/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/popover.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/popover-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/popover.json
```

`src/cult-ui/items/popover.ts`

Vite · `src/App.vue`

```ts
import { PopoverRoot } from './cult-ui/items/popover'
```

```vue
<script setup lang="ts">
import { PopoverRoot, PopoverTrigger, PopoverContent } from './cult-ui/items/popover'
</script>

<template>
  <PopoverRoot>
    <PopoverTrigger title="Details">Details</PopoverTrigger>
    <PopoverContent>Synced just now</PopoverContent>
  </PopoverRoot>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { PopoverRoot } from '~~/src/cult-ui/items/popover'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/popover`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { PopoverRoot } from 'cult-ui-vue/popover'
import 'cult-ui-vue/styles/popover.css'
```

```vue
<script setup lang="ts">
import { PopoverRoot, PopoverTrigger, PopoverContent } from 'cult-ui-vue/popover'
import 'cult-ui-vue/styles/popover.css'
</script>

<template>
  <PopoverRoot>
    <PopoverTrigger title="Details">Details</PopoverTrigger>
    <PopoverContent>Synced just now</PopoverContent>
  </PopoverRoot>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/popover-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./popover-demo.json
```

`src/cult-ui/examples/popover.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import PopoverRootDemo from './cult-ui/examples/popover.vue'
</script>

<template>
  <PopoverRootDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import PopoverRootDemo from '~~/src/cult-ui/examples/popover.vue'
</script>

<template>
  <PopoverRootDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `PopoverRoot`
- `defaultOpen?: boolean`
- `open?: boolean`
- `modelValue?: string`
- `@update:modelValue (...args: any[]) => void`
- `@update:open (...args: any[]) => void`
- `@openChange (...args: any[]) => void`
- `#default { note, open }`

### `PopoverTrigger`
- `asChild?: boolean`
- `title?: string`

### `PopoverNoteForm`
- `@submit (...args: any[]) => void`
- `#default { note }`

### `PopoverLabel`
- `htmlFor?: string`
- `#default`

### `PopoverTextarea`
- `modelValue?: string`
- `@update:modelValue (...args: any[]) => void`

### `PopoverHeader`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `PopoverBody`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `PopoverFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `PopoverCloseButton`
- `#default`

### `PopoverSubmitButton`
- `#default`

### `PopoverButton`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { PopoverRoot, PopoverTrigger, PopoverContent, PopoverNoteForm, PopoverTextarea, PopoverHeader, PopoverBody, PopoverFooter, PopoverCloseButton, PopoverSubmitButton } from './cult-ui/items/popover'
import { MessageSquare } from '@lucide/vue'
import { ref } from 'vue'
const note = ref('')
</script>
<template>
  <PopoverRoot>
    <PopoverTrigger title="Feedback"
      ><MessageSquare :size="16" /> {{ note ? 'Edit note' : 'Feedback' }}</PopoverTrigger
    >
    <PopoverContent>
      <PopoverNoteForm @submit="note = $event">
        <PopoverHeader><strong>Feedback</strong><PopoverCloseButton /></PopoverHeader>
        <PopoverBody
          ><PopoverTextarea placeholder="What can we improve?" aria-label="Note" required
        /></PopoverBody>
        <PopoverFooter
          ><small>Ctrl + Enter</small><PopoverSubmitButton>Save</PopoverSubmitButton></PopoverFooter
        >
      </PopoverNoteForm>
    </PopoverContent>
  </PopoverRoot>
  <small v-if="note" role="status" style="margin-left: 10px">Saved locally</small>
</template>
```

## Component source · `popover.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { createNotePanel } from '../shared/note-panel'
const panel = createNotePanel('Popover')
export const PopoverRoot = panel.Root
export const PopoverTrigger = panel.Trigger
export const PopoverContent = panel.Content
export const PopoverNoteForm = panel.Form
export const PopoverLabel = panel.Label
export const PopoverTextarea = panel.Textarea
export const PopoverHeader = panel.Header
export const PopoverBody = panel.Body
export const PopoverFooter = panel.Footer
export const PopoverCloseButton = panel.CloseButton
export const PopoverSubmitButton = panel.SubmitButton
export const PopoverButton = panel.Button
export const PopoverForm = panel.Form
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
