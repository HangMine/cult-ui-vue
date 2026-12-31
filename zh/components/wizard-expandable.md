# Wizard Expandable · Cult UI Vue

在展开式向导里填写名称，查看输入校验如何控制下一步。

只需要组件时安装 wizard-expandable.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（wizard-expandable-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/wizard-expandable/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/wizard-expandable.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/wizard-expandable-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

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

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/wizard-expandable`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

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

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/wizard-expandable-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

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

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `WizardExpandable`
- `steps: WizardStep[]`（必填）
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

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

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

## 组件源码 · `wizard-expandable.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { createSteps } from '../shared/steps'
export { useWizardExpandable } from '../shared/steps'
export const WizardExpandable = createSteps(true)
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
