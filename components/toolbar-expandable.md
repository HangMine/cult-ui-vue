# Toolbar Expandable · Cult UI Vue

Change the color and size of sample text, then inspect the result in the preview panel.

Install toolbar-expandable.json to use the component in your own layout. Choose Include demo (toolbar-expandable-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/toolbar-expandable/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/toolbar-expandable.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/toolbar-expandable-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/toolbar-expandable.json
```

`src/cult-ui/items/toolbar-expandable.ts`

Vite · `src/App.vue`

```ts
import { ToolbarExpandable } from './cult-ui/items/toolbar-expandable'
```

```vue
<script setup lang="ts">
import { ToolbarExpandable } from './cult-ui/items/toolbar-expandable'
</script>

<template>
  <ToolbarExpandable :steps="[{ id: 'color', title: 'Color' }]">
    <template #color><input type="color" aria-label="Color" /></template>
  </ToolbarExpandable>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { ToolbarExpandable } from '~~/src/cult-ui/items/toolbar-expandable'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/toolbar-expandable`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { ToolbarExpandable } from 'cult-ui-vue/toolbar-expandable'
import 'cult-ui-vue/styles/toolbar-expandable.css'
```

```vue
<script setup lang="ts">
import { ToolbarExpandable } from 'cult-ui-vue/toolbar-expandable'
import 'cult-ui-vue/styles/toolbar-expandable.css'
</script>

<template>
  <ToolbarExpandable :steps="[{ id: 'color', title: 'Color' }]">
    <template #color><input type="color" aria-label="Color" /></template>
  </ToolbarExpandable>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/toolbar-expandable-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./toolbar-expandable-demo.json
```

`src/cult-ui/examples/toolbar-expandable.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import ToolbarExpandableDemo from './cult-ui/examples/toolbar-expandable.vue'
</script>

<template>
  <ToolbarExpandableDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import ToolbarExpandableDemo from '~~/src/cult-ui/examples/toolbar-expandable.vue'
</script>

<template>
  <ToolbarExpandableDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `ToolbarExpandable`
- `steps: WizardStep[]` (required)
- `expanded?: boolean`
- `defaultExpanded?: boolean`
- `backLabel?: string`
- `nextLabel?: string`
- `completeLabel?: string`
- `canGoNext?: boolean`
- `activeStep?: string | null`
- `skipValidationForBackward?: boolean`
- `showNavigation?: boolean`
- `badgeText?: string`
- `canNavigateToStep?: ((ctx: WizardNavigateContext) => boolean)`
- `@complete (...args: any[]) => void`
- `@update:expanded (...args: any[]) => void`
- `@expandedChange (...args: any[]) => void`
- `@update:activeStep (...args: any[]) => void`
- `@activeStepChange (...args: any[]) => void`
- `@navigateBlocked (...args: any[]) => void`
- `#default { activeStepId, activeIndex, totalSteps, isLastStep, canGoBack, canGoNext, goNext, goBack, complete, step }`
- `#navigation { activeStepId, activeIndex, totalSteps, isLastStep, canGoBack, canGoNext, goNext, goBack, complete }`
- `#[step.id] { activeStepId, activeIndex, totalSteps, isLastStep, canGoBack, canGoNext, goNext, goBack, complete, step }`

### `DynamicToolbarExpandable`
- `steps: WizardStep[]` (required)
- `expanded?: boolean`
- `defaultExpanded?: boolean`
- `backLabel?: string`
- `nextLabel?: string`
- `completeLabel?: string`
- `canGoNext?: boolean`
- `activeStep?: string | null`
- `skipValidationForBackward?: boolean`
- `showNavigation?: boolean`
- `badgeText?: string`
- `canNavigateToStep?: ((ctx: WizardNavigateContext) => boolean)`
- `@complete (...args: any[]) => void`
- `@update:expanded (...args: any[]) => void`
- `@expandedChange (...args: any[]) => void`
- `@update:activeStep (...args: any[]) => void`
- `@activeStepChange (...args: any[]) => void`
- `@navigateBlocked (...args: any[]) => void`
- `#default { activeStepId, activeIndex, totalSteps, isLastStep, canGoBack, canGoNext, goNext, goBack, complete, step }`
- `#navigation { activeStepId, activeIndex, totalSteps, isLastStep, canGoBack, canGoNext, goNext, goBack, complete }`
- `#[step.id] { activeStepId, activeIndex, totalSteps, isLastStep, canGoBack, canGoNext, goNext, goBack, complete, step }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { ToolbarExpandable } from './cult-ui/items/toolbar-expandable'
import { ref } from 'vue'
import { Palette, Eye, Type } from '@lucide/vue'
const tools = [
  { id: 'color', title: 'Color', icon: Palette, description: 'Select a text color' },
  { id: 'size', title: 'Type', icon: Type, description: 'Adjust the label size' },
  { id: 'preview', title: 'Preview', icon: Eye, description: 'Try your settings' },
]
const color = ref('#8967ea'),
  size = ref(23)
</script>
<template>
  <ToolbarExpandable :steps="tools" badge-text="Editor">
    <template #color
      ><div class="cu-inline">
        <input type="color" aria-label="Color" v-model="color" /><code>{{ color }}</code>
      </div></template
    >
    <template #size
      ><div class="cu-inline">
        <input type="range" min="10" max="36" v-model="size" aria-label="Text size" />{{ size }}px
      </div></template
    >
    <template #preview><b :style="{ color, fontSize: size + 'px' }">A new idea.</b></template>
  </ToolbarExpandable>
</template>
```

## Component source · `toolbar-expandable.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { createSteps } from '../shared/steps'
export const ToolbarExpandable = createSteps(false)
export const DynamicToolbarExpandable = ToolbarExpandable
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
