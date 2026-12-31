# Direction Aware Tabs · Cult UI Vue

来回切换标签，观察内容随切换方向从左右两侧进入。

只需要组件时安装 direction-aware-tabs.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（direction-aware-tabs-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/direction-aware-tabs/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/direction-aware-tabs.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/direction-aware-tabs-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/direction-aware-tabs.json
```

`src/cult-ui/items/direction-aware-tabs.ts`

Vite · `src/App.vue`

```ts
import { DirectionAwareTabs } from './cult-ui/items/direction-aware-tabs'
```

```vue
<script setup lang="ts">
import { DirectionAwareTabs } from './cult-ui/items/direction-aware-tabs'
const tabs = [
  { id: 1, label: 'Today', content: '1,248 visits' },
  { id: 2, label: 'Week', content: '8,302 visits' },
  { id: 3, label: 'Month', content: '31,568 visits' },
]
</script>
<template>
  <DirectionAwareTabs :tabs="tabs">
    <template #default="{ tab }"
      ><strong>{{ tab.content }}</strong></template
    >
  </DirectionAwareTabs>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { DirectionAwareTabs } from '~~/src/cult-ui/items/direction-aware-tabs'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/direction-aware-tabs`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { DirectionAwareTabs } from 'cult-ui-vue/direction-aware-tabs'
import 'cult-ui-vue/styles/direction-aware-tabs.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/direction-aware-tabs.css'
import { DirectionAwareTabs } from 'cult-ui-vue/direction-aware-tabs'
const tabs = [
  { id: 1, label: 'Today', content: '1,248 visits' },
  { id: 2, label: 'Week', content: '8,302 visits' },
  { id: 3, label: 'Month', content: '31,568 visits' },
]
</script>
<template>
  <DirectionAwareTabs :tabs="tabs">
    <template #default="{ tab }"
      ><strong>{{ tab.content }}</strong></template
    >
  </DirectionAwareTabs>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/direction-aware-tabs-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./direction-aware-tabs-demo.json
```

`src/cult-ui/examples/direction-aware-tabs.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import DirectionAwareTabsDemo from './cult-ui/examples/direction-aware-tabs.vue'
</script>

<template>
  <DirectionAwareTabsDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import DirectionAwareTabsDemo from '~~/src/cult-ui/examples/direction-aware-tabs.vue'
</script>

<template>
  <DirectionAwareTabsDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `DirectionAwareTabs`
- `tabs: { id: Id; label: string; content?: string; disabled?: boolean; }[]`（必填）
- `rounded?: string`
- `roundedInner?: string`
- `modelValue?: Id`
- `defaultValue?: Id`
- `@change (id: Id) => void`
- `@update:modelValue (id: Id) => void`
- `#default { tab }`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { DirectionAwareTabs } from './cult-ui/items/direction-aware-tabs'
const tabs = [
  { id: 1, label: 'Today', content: '1,248 visits' },
  { id: 2, label: 'Week', content: '8,302 visits' },
  { id: 3, label: 'Month', content: '31,568 visits' },
]
</script>
<template>
  <DirectionAwareTabs :tabs="tabs">
    <template #default="{ tab }"
      ><strong>{{ tab.content }}</strong></template
    >
  </DirectionAwareTabs>
</template>
```

## 组件源码 · `direction-aware-tabs.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { ref, watch } from 'vue'
import { TabsRoot, TabsList, TabsTrigger, TabsContent, TabsIndicator } from 'reka-ui'
import { useControllable } from '../shared/model'
type Id = number | string
const p = defineProps<{
  tabs: { id: Id; label: string; content?: string; disabled?: boolean }[]
  rounded?: string
  roundedInner?: string
  modelValue?: Id
  defaultValue?: Id
}>()
const emit = defineEmits<{ 'update:modelValue': [id: Id]; change: [id: Id] }>()
const current = useControllable(
  () => p.modelValue,
  p.defaultValue ?? p.tabs[0]?.id ?? '',
  (v) => {
    emit('update:modelValue', v)
    emit('change', v)
  },
)
const direction = ref(1)
const index = (id: Id) => p.tabs.findIndex((t) => t.id === id)
watch(current, (v, old) => {
  direction.value = index(v) >= index(old) ? 1 : -1
})
watch(
  () => p.tabs.map((t) => t.id),
  (ids) => {
    if (!ids.includes(current.value) && ids.length) current.value = ids[0]!
  },
)
</script>
<template>
  <TabsRoot
    v-model="current"
    class="cu-dir-tabs"
    :class="rounded"
    :style="{ '--cu-direction': direction }"
  >
    <TabsList class="cu-tab-list" data-variant="pill" aria-label="Sections">
      <TabsIndicator class="cu-tab-indicator" />
      <TabsTrigger
        v-for="t of tabs"
        :key="t.id"
        :value="t.id"
        class="cu-tab-trigger"
        :disabled="t.disabled"
        >{{ t.label }}</TabsTrigger
      >
    </TabsList>
    <div class="cu-dir-clip">
      <TabsContent
        v-for="t of tabs"
        :key="t.id"
        :value="t.id"
        class="cu-dir-content"
        :class="roundedInner"
        ><slot :name="String(t.id)" :tab="t"
          ><slot :tab="t">{{ t.content }}</slot></slot
        ></TabsContent
      >
    </div></TabsRoot
  >
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
