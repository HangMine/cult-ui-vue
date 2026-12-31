# Floating Panel · Cult UI Vue

Expand a floating note editor and return to an existing note from the same trigger.

Install floating-panel.json to use the component in your own layout. Choose Include demo (floating-panel-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/floating-panel/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/floating-panel.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/floating-panel-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/floating-panel.json
```

`src/cult-ui/items/floating-panel.ts`

Vite · `src/App.vue`

```ts
import { FloatingPanelRoot } from './cult-ui/items/floating-panel'
```

```vue
<script setup lang="ts">
import { FloatingPanelRoot, FloatingPanelTrigger, FloatingPanelContent } from './cult-ui/items/floating-panel'
</script>

<template>
  <FloatingPanelRoot>
    <FloatingPanelTrigger title="New note">New note</FloatingPanelTrigger>
    <FloatingPanelContent><textarea aria-label="Note" /></FloatingPanelContent>
  </FloatingPanelRoot>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { FloatingPanelRoot } from '~~/src/cult-ui/items/floating-panel'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/floating-panel`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { FloatingPanelRoot } from 'cult-ui-vue/floating-panel'
import 'cult-ui-vue/styles/floating-panel.css'
```

```vue
<script setup lang="ts">
import { FloatingPanelRoot, FloatingPanelTrigger, FloatingPanelContent } from 'cult-ui-vue/floating-panel'
import 'cult-ui-vue/styles/floating-panel.css'
</script>

<template>
  <FloatingPanelRoot>
    <FloatingPanelTrigger title="New note">New note</FloatingPanelTrigger>
    <FloatingPanelContent><textarea aria-label="Note" /></FloatingPanelContent>
  </FloatingPanelRoot>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/floating-panel-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./floating-panel-demo.json
```

`src/cult-ui/examples/floating-panel.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import FloatingPanelRootDemo from './cult-ui/examples/floating-panel.vue'
</script>

<template>
  <FloatingPanelRootDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import FloatingPanelRootDemo from '~~/src/cult-ui/examples/floating-panel.vue'
</script>

<template>
  <FloatingPanelRootDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `FloatingPanelRoot`
- `defaultOpen?: boolean`
- `open?: boolean`
- `modelValue?: string`
- `@update:modelValue (...args: any[]) => void`
- `@update:open (...args: any[]) => void`
- `@openChange (...args: any[]) => void`
- `#default { note, open }`

### `FloatingPanelTrigger`
- `asChild?: boolean`
- `title?: string`

### `FloatingPanelForm`
- `@submit (...args: any[]) => void`
- `#default { note }`

### `FloatingPanelLabel`
- `htmlFor?: string`
- `#default`

### `FloatingPanelTextarea`
- `modelValue?: string`
- `@update:modelValue (...args: any[]) => void`

### `FloatingPanelHeader`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FloatingPanelBody`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FloatingPanelFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FloatingPanelCloseButton`
- `#default`

### `FloatingPanelSubmitButton`
- `#default`

### `FloatingPanelButton`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FloatingPanelTitle`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { FloatingPanelRoot, FloatingPanelTrigger, FloatingPanelContent, FloatingPanelForm, FloatingPanelTextarea, FloatingPanelHeader, FloatingPanelBody, FloatingPanelFooter, FloatingPanelCloseButton, FloatingPanelSubmitButton } from './cult-ui/items/floating-panel'
import { StickyNote } from '@lucide/vue'
import { ref } from 'vue'
const note = ref('')
</script>
<template>
  <FloatingPanelRoot>
    <FloatingPanelTrigger title="New note"
      ><StickyNote :size="16" /> {{ note ? 'Edit note' : 'New note' }}</FloatingPanelTrigger
    >
    <FloatingPanelContent>
      <FloatingPanelForm @submit="note = $event">
        <FloatingPanelHeader
          ><strong>Add a note</strong><FloatingPanelCloseButton
        /></FloatingPanelHeader>
        <FloatingPanelBody
          ><FloatingPanelTextarea placeholder="Write a note…" aria-label="Note" required
        /></FloatingPanelBody>
        <FloatingPanelFooter
          ><small>Ctrl + Enter</small
          ><FloatingPanelSubmitButton>Save</FloatingPanelSubmitButton></FloatingPanelFooter
        >
      </FloatingPanelForm>
    </FloatingPanelContent>
  </FloatingPanelRoot>
  <small v-if="note" role="status" style="margin-left: 10px">Saved locally</small>
</template>
```

## Component source · `floating-panel.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { createNotePanel } from '../shared/note-panel'
const panel = createNotePanel('FloatingPanel')
export const FloatingPanelRoot = panel.Root
export const FloatingPanelTrigger = panel.Trigger
export const FloatingPanelContent = panel.Content
export const FloatingPanelForm = panel.Form
export const FloatingPanelLabel = panel.Label
export const FloatingPanelTextarea = panel.Textarea
export const FloatingPanelHeader = panel.Header
export const FloatingPanelBody = panel.Body
export const FloatingPanelFooter = panel.Footer
export const FloatingPanelCloseButton = panel.CloseButton
export const FloatingPanelSubmitButton = panel.SubmitButton
export const FloatingPanelButton = panel.Button
export const FloatingPanelTitle = panel.Title
export const FloatingPanel = panel
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
