# Halo Tabs · Cult UI Vue

切换不同设置面板，观察圆角标签下的选中指示器如何移动。

只需要组件时安装 halo-tabs.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（halo-tabs-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/halo-tabs/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-tabs.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-tabs-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-tabs.json
```

`src/cult-ui/items/halo-tabs.ts`

Vite · `src/App.vue`

```ts
import { HaloTabs } from './cult-ui/items/halo-tabs'
```

```vue
<script setup lang="ts">
import { HaloTabs, HaloTabsContent, HaloTabsIndicator, HaloTabsList, HaloTabsTrigger } from './cult-ui/items/halo-tabs'
const tabs = [
  { id: 'profile', label: 'Profile', text: 'Manage your public information.' },
  { id: 'security', label: 'Security', text: 'Control access to your account.' },
  { id: 'billing', label: 'Billing', text: 'Review invoices and payments.' },
]
</script>
<template>
  <HaloTabs default-value="profile" style="min-width: 220px">
    <HaloTabsList aria-label="Settings" variant="pill">
      <HaloTabsIndicator variant="pill" />
      <HaloTabsTrigger v-for="t in tabs" :key="t.id" :value="t.id">{{ t.label }}</HaloTabsTrigger>
    </HaloTabsList>
    <HaloTabsContent v-for="t in tabs" :key="t.id" :value="t.id">{{ t.text }}</HaloTabsContent>
  </HaloTabs>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloTabs } from '~~/src/cult-ui/items/halo-tabs'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-tabs`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloTabs } from 'cult-ui-vue/halo-tabs'
import 'cult-ui-vue/styles/halo-tabs.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/halo-tabs.css'
import { HaloTabs, HaloTabsContent, HaloTabsIndicator, HaloTabsList, HaloTabsTrigger } from 'cult-ui-vue/halo-tabs'
const tabs = [
  { id: 'profile', label: 'Profile', text: 'Manage your public information.' },
  { id: 'security', label: 'Security', text: 'Control access to your account.' },
  { id: 'billing', label: 'Billing', text: 'Review invoices and payments.' },
]
</script>
<template>
  <HaloTabs default-value="profile" style="min-width: 220px">
    <HaloTabsList aria-label="Settings" variant="pill">
      <HaloTabsIndicator variant="pill" />
      <HaloTabsTrigger v-for="t in tabs" :key="t.id" :value="t.id">{{ t.label }}</HaloTabsTrigger>
    </HaloTabsList>
    <HaloTabsContent v-for="t in tabs" :key="t.id" :value="t.id">{{ t.text }}</HaloTabsContent>
  </HaloTabs>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-tabs-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./halo-tabs-demo.json
```

`src/cult-ui/examples/halo-tabs.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloTabsDemo from './cult-ui/examples/halo-tabs.vue'
</script>

<template>
  <HaloTabsDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloTabsDemo from '~~/src/cult-ui/examples/halo-tabs.vue'
</script>

<template>
  <HaloTabsDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloTabs`
- `defaultValue?: T`
- `orientation?: DataOrientation`
- `dir?: Direction`
- `activationMode?: "automatic" | "manual"`
- `modelValue?: T`
- `unmountOnHide?: boolean`
- `asChild?: boolean`
- `as?: Component<any, any, any, ComputedOptions, MethodOptions, {}, any> | AsTag`
- `@update:modelValue (payload: T) => void`

### `HaloTabsList`
- `variant?: string`

### `HaloTabsIndicator`
- `variant?: string`

### `HaloTabsTrigger`
- `value: string | number`（必填）

### `HaloTabsContent`
- `value: string | number`（必填）

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { HaloTabs, HaloTabsContent, HaloTabsIndicator, HaloTabsList, HaloTabsTrigger } from './cult-ui/items/halo-tabs'
const tabs = [
  { id: 'profile', label: 'Profile', text: 'Manage your public information.' },
  { id: 'security', label: 'Security', text: 'Control access to your account.' },
  { id: 'billing', label: 'Billing', text: 'Review invoices and payments.' },
]
</script>
<template>
  <HaloTabs default-value="profile" style="min-width: 220px">
    <HaloTabsList aria-label="Settings" variant="pill">
      <HaloTabsIndicator variant="pill" />
      <HaloTabsTrigger v-for="t in tabs" :key="t.id" :value="t.id">{{ t.label }}</HaloTabsTrigger>
    </HaloTabsList>
    <HaloTabsContent v-for="t in tabs" :key="t.id" :value="t.id">{{ t.text }}</HaloTabsContent>
  </HaloTabs>
</template>
```

## 组件源码 · `halo-tabs.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { defineComponent, h, mergeProps } from 'vue'
import { TabsRoot, TabsList, TabsIndicator, TabsTrigger, TabsContent } from 'reka-ui'
export const HaloTabs = TabsRoot
export const HaloTabsList = defineComponent({
  name: 'HaloTabsList',
  inheritAttrs: false,
  props: { variant: { type: String, default: 'underline' } },
  setup(p, { slots, attrs }) {
    return () =>
      h(TabsList, mergeProps({ class: 'cu-tab-list', 'data-variant': p.variant }, attrs), slots)
  },
})
export const HaloTabsIndicator = defineComponent({
  name: 'HaloTabsIndicator',
  inheritAttrs: false,
  props: { variant: String },
  setup(_, { attrs }) {
    return () => h(TabsIndicator, mergeProps({ class: 'cu-tab-indicator' }, attrs))
  },
})
export const HaloTabsTrigger = defineComponent({
  name: 'HaloTabsTrigger',
  inheritAttrs: false,
  props: { value: { type: [String, Number], required: true } },
  setup(p, { attrs, slots }) {
    return () =>
      h(TabsTrigger, { ...attrs, class: ['cu-tab-trigger', attrs.class], value: p.value }, slots)
  },
})
export const HaloTabsContent = defineComponent({
  name: 'HaloTabsContent',
  inheritAttrs: false,
  props: { value: { type: [String, Number], required: true } },
  setup(p, { attrs, slots }) {
    return () =>
      h(TabsContent, { ...attrs, class: ['cu-tab-content', attrs.class], value: p.value }, slots)
  },
})
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
