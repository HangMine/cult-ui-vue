# Wizard Expandable · Cult UI Vue

Try an expandable setup wizard that checks the current entry before moving forward.

Install wizard-expandable.json to use the component in your own layout. Choose Include demo (wizard-expandable-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/wizard-expandable/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/wizard-expandable.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/wizard-expandable-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/wizard-expandable.json
```

`src/cult-ui/items/wizard-expandable.ts`

Vite · `src/App.vue`

```ts
import { WizardExpandable } from './cult-ui/items/wizard-expandable'
```

```vue
<script setup lang="ts">
import { WizardExpandable } from './cult-ui/items/wizard-expandable'
</script>

<template>
  <WizardExpandable
    :steps="[{ id: 'team', title: 'Team' }, { id: 'done', title: 'Review' }]"
    :expanded="true"
  >
    <template #team>Choose your team</template>
    <template #done>Ready to save</template>
  </WizardExpandable>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { WizardExpandable } from '~~/src/cult-ui/items/wizard-expandable'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/wizard-expandable`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { WizardExpandable } from 'cult-ui-vue/wizard-expandable'
import 'cult-ui-vue/styles/wizard-expandable.css'
```

```vue
<script setup lang="ts">
import { WizardExpandable } from 'cult-ui-vue/wizard-expandable'
import 'cult-ui-vue/styles/wizard-expandable.css'
</script>

<template>
  <WizardExpandable
    :steps="[{ id: 'team', title: 'Team' }, { id: 'done', title: 'Review' }]"
    :expanded="true"
  >
    <template #team>Choose your team</template>
    <template #done>Ready to save</template>
  </WizardExpandable>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/wizard-expandable-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./wizard-expandable-demo.json
```

`src/cult-ui/examples/wizard-expandable.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import WizardExpandableDemo from './cult-ui/examples/wizard-expandable.vue'
</script>

<template>
  <WizardExpandableDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import WizardExpandableDemo from '~~/src/cult-ui/examples/wizard-expandable.vue'
</script>

<template>
  <WizardExpandableDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `WizardExpandable`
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
import './cult-ui/styles/lens.css'

import { WizardExpandable } from './cult-ui/items/wizard-expandable'
import { ref } from 'vue'
import { Box, Check, LockKeyhole, ScanEye } from '@lucide/vue'
const active = ref<string | null>('name'),
  name = ref(''),
  privateSpace = ref(true),
  done = ref(false),
  alert = ref(false)
const steps = [
  { id: 'name', title: 'Identity', description: 'Choose a workspace name.', icon: Box },
  { id: 'privacy', title: 'Access', description: 'Choose who can view it.', icon: LockKeyhole },
  { id: 'review', title: 'Review', description: 'Check your preferences.', icon: ScanEye },
]
function guard({ fromIndex, toIndex }: { fromIndex: number; toIndex: number }) {
  return toIndex <= fromIndex || Boolean(name.value.trim())
}
function restart() {
  done.value = false
  active.value = 'name'
}
</script>
<template>
  <WizardExpandable
    v-if="!done"
    v-model:active-step="active"
    :steps="steps"
    :expanded="true"
    :can-navigate-to-step="guard"
    :can-go-next="active !== 'name' || !!name.trim()"
    @complete="done = true"
    @navigate-blocked="alert = true"
    badge-text="Setup"
  >
    <template #name>
      <label style="display: grid; gap: 7px; font-size: 13px"
        >Workspace name<input
          v-model="name"
          class="cu-flow-input"
          placeholder="Studio"
          @input="alert = false"
      /></label>
      <small v-if="alert" role="alert" style="color: var(--cu-danger)">Enter a name first.</small>
    </template>
    <template #privacy
      ><label class="cu-inline"
        ><input type="checkbox" v-model="privateSpace" />Keep this workspace private</label
      ></template
    >
    <template #review
      ><div class="cu-inline">
        <Box :size="18" /><b>{{ name }}</b> · {{ privateSpace ? 'Private' : 'Public' }}
      </div></template
    >
  </WizardExpandable>
  <div v-else class="cu-surface" role="status">
    <Check :size="19" /> {{ name }} is ready.
    <button type="button" class="cu-action cu-subtle" @click="restart">Start over</button>
  </div>
</template>
```

## Component source · `wizard-expandable.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { createSteps } from '../shared/steps'
export { useWizardExpandable } from '../shared/steps'
export const WizardExpandable = createSteps(true)
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
