# Gradient Button Group · Cult UI Vue

点击不同导航项，观察渐变高亮怎样跟随当前选项。

只需要组件时安装 gradient-button-group.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（gradient-button-group-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/gradient-button-group/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/gradient-button-group.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/gradient-button-group-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/gradient-button-group.json
```

`src/cult-ui/items/gradient-button-group.ts`

Vite · `src/App.vue`

```ts
import { GradientButtonGroup } from './cult-ui/items/gradient-button-group'
```

```vue
<script setup lang="ts">
import { GradientButtonGroup } from './cult-ui/items/gradient-button-group'
import { ref } from 'vue'
const active = ref('analytics')
</script>
<template>
  <GradientButtonGroup v-model="active" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { GradientButtonGroup } from '~~/src/cult-ui/items/gradient-button-group'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/gradient-button-group`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { GradientButtonGroup } from 'cult-ui-vue/gradient-button-group'
import 'cult-ui-vue/styles/gradient-button-group.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/gradient-button-group.css'
import { GradientButtonGroup } from 'cult-ui-vue/gradient-button-group'
import { ref } from 'vue'
const active = ref('analytics')
</script>
<template>
  <GradientButtonGroup v-model="active" />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/gradient-button-group-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./gradient-button-group-demo.json
```

`src/cult-ui/examples/gradient-button-group.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import GradientButtonGroupDemo from './cult-ui/examples/gradient-button-group.vue'
</script>

<template>
  <GradientButtonGroupDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import GradientButtonGroupDemo from '~~/src/cult-ui/examples/gradient-button-group.vue'
</script>

<template>
  <GradientButtonGroupDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `GradientButtonGroup`
- `items?: GradientNavigationItem[]`
- `modelValue?: string`
- `defaultValue?: string`
- `label?: string`
- `theme?: "dark" | "light" | "auto"`
- `showThemeToggle?: boolean`
- `@change (id: string) => void`
- `@update:modelValue (id: string) => void`
- `@themeChange (theme: "dark" | "light") => void`
- `@update:theme (theme: "dark" | "light") => void`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { GradientButtonGroup } from './cult-ui/items/gradient-button-group'
import { ref } from 'vue'
const active = ref('analytics')
</script>
<template>
  <GradientButtonGroup v-model="active" />
</template>
```

## 组件源码 · `gradient-button-group.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { ChartNoAxesCombined, PanelsTopLeft, Layers, Database, Moon, Sun } from '@lucide/vue'
import { ref, computed, useTemplateRef, type Component } from 'vue'
import { useEffectTheme } from '../shared/effect-theme'
import { useControllable } from '../shared/model'
export interface GradientNavigationItem {
  id: string
  label: string
  icon: Component
}
const p = withDefaults(
  defineProps<{
    items?: GradientNavigationItem[]
    modelValue?: string
    defaultValue?: string
    label?: string
    theme?: 'auto' | 'light' | 'dark'
    showThemeToggle?: boolean
  }>(),
  {
    label: 'Navigation',
    showThemeToggle: true,
    theme: 'auto',
    items: () => [
      { id: 'dashboard', label: 'Dashboard', icon: PanelsTopLeft },
      { id: 'analytics', label: 'Analytics', icon: ChartNoAxesCombined },
      { id: 'layers', label: 'Layers', icon: Layers },
      { id: 'storage', label: 'Storage', icon: Database },
    ],
  },
)
const emit = defineEmits<{
  'update:modelValue': [id: string]
  change: [id: string]
  themeChange: [theme: 'light' | 'dark']
  'update:theme': [theme: 'light' | 'dark']
}>()
const active = useControllable(
  () => p.modelValue,
  p.defaultValue ?? p.items[0]?.id ?? '',
  (v) => {
    emit('update:modelValue', v)
    emit('change', v)
  },
)
const root = useTemplateRef('root')
const override = ref<'dark' | 'light'>()
const theme = useEffectTheme(root, () => (p.theme === 'auto' ? override.value : p.theme))
const selected = computed(() => p.items.findIndex((item) => item.id === active.value))
const columns = computed(() => Math.max(1, p.items.length) + (p.showThemeToggle ? 1.25 : 0))
function toggleTheme() {
  const value = theme.value === 'dark' ? 'light' : 'dark'
  override.value = value
  emit('update:theme', value)
  emit('themeChange', value)
}
function key(e: KeyboardEvent, i: number) {
  const len = p.items.length
  const rtl = getComputedStyle(e.currentTarget as Element).direction === 'rtl'
  const forward = (i + 1) % len,
    back = (i - 1 + len) % len
  const next = (
    {
      ArrowRight: rtl ? back : forward,
      ArrowLeft: rtl ? forward : back,
      Home: 0,
      End: len - 1,
    } as Record<string, number>
  )[e.key]
  const item = next === undefined ? undefined : p.items[next]
  if (next === undefined || !item) return
  e.preventDefault()
  active.value = item.id
  root.value?.querySelectorAll<HTMLButtonElement>('.cu-gradient-key')[next]?.focus()
}
</script>
<template>
  <div
    ref="root"
    class="cu-gradient-group"
    :data-gradient-theme="theme"
    :style="{ width: 'min(100%, ' + (columns * 76 + 16) + 'px)', '--cu-nav-count': columns }"
  >
    <div class="cu-gradient-tray">
      <div class="cu-gradient-well" role="group" :aria-label="label">
        <span
          v-if="selected >= 0"
          class="cu-gradient-track"
          :style="{ '--cu-nav-position': selected }"
          aria-hidden="true"
        >
          <span class="cu-gradient-gold"><span /></span>
        </span>
        <button
          v-for="(item, i) in items"
          :key="item.id"
          type="button"
          class="cu-gradient-key"
          :title="item.label"
          :aria-label="item.label"
          :aria-pressed="active === item.id"
          :tabindex="i === Math.max(selected, 0) ? 0 : -1"
          @keydown="key($event, i)"
          @click="active = item.id"
        >
          <component :is="item.icon" :stroke-width="1.7" aria-hidden="true" />
        </button>
      </div>
      <button
        v-if="showThemeToggle"
        type="button"
        class="cu-gradient-theme"
        aria-label="Dark theme"
        :aria-pressed="theme === 'dark'"
        @click="toggleTheme"
      >
        <component :is="theme === 'dark' ? Moon : Sun" :stroke-width="1.7" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
