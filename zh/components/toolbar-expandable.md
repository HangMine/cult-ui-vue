# Toolbar Expandable · Cult UI Vue

在工具栏中修改文字颜色和字号，再切到预览面板查看结果。

只需要组件时安装 toolbar-expandable.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（toolbar-expandable-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/toolbar-expandable/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/toolbar-expandable.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/toolbar-expandable-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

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

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/toolbar-expandable`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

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

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/toolbar-expandable-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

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

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `ToolbarExpandable`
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

### `DynamicToolbarExpandable`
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

## 组件源码 · `toolbar-expandable.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { createSteps } from '../shared/steps'
export const ToolbarExpandable = createSteps(false)
export const DynamicToolbarExpandable = ToolbarExpandable
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
