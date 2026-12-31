# Halo Badge · Cult UI Vue

对比在线状态和普通徽标，递增计数，查看数字变长时徽标怎样调整宽度。

只需要组件时安装 halo-badge.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（halo-badge-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/halo-badge/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-badge.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-badge-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-badge.json
```

`src/cult-ui/items/halo-badge.ts`

Vite · `src/App.vue`

```ts
import { HaloBadge } from './cult-ui/items/halo-badge'
```

```vue
<script setup lang="ts">
import { HaloBadge } from './cult-ui/items/halo-badge'
</script>

<template>
  <HaloBadge live variant="success">Online</HaloBadge>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloBadge } from '~~/src/cult-ui/items/halo-badge'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-badge`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloBadge } from 'cult-ui-vue/halo-badge'
import 'cult-ui-vue/styles/halo-badge.css'
```

```vue
<script setup lang="ts">
import { HaloBadge } from 'cult-ui-vue/halo-badge'
import 'cult-ui-vue/styles/halo-badge.css'
</script>

<template>
  <HaloBadge live variant="success">Online</HaloBadge>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-badge-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./halo-badge-demo.json
```

`src/cult-ui/examples/halo-badge.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloBadgeDemo from './cult-ui/examples/halo-badge.vue'
</script>

<template>
  <HaloBadgeDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloBadgeDemo from '~~/src/cult-ui/examples/halo-badge.vue'
</script>

<template>
  <HaloBadgeDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloBadge`
- `role?: string`
- `variant?: "default" | "ghost" | "outline" | "destructive" | "success" | "secondary" | "link"`
- `live?: boolean`
- `layout?: boolean`
- `tabularNums?: boolean`
- `translucent?: boolean`
- `interactive?: boolean`
- `pressScale?: boolean`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { HaloBadge } from './cult-ui/items/halo-badge'
import { ref } from 'vue'
import { Minus, Plus } from '@lucide/vue'
const count = ref(9)
</script>
<template>
  <div style="display: grid; gap: 18px; justify-items: center">
    <div style="display: flex; flex-wrap: wrap; gap: 12px; justify-content: center">
      <HaloBadge live variant="success">Live</HaloBadge>
      <HaloBadge>Preview</HaloBadge>
      <HaloBadge variant="destructive" tabular-nums role="status">{{ count }}</HaloBadge>
    </div>
    <div class="cu-inline">
      <button
        class="cu-icon-btn"
        type="button"
        aria-label="Decrease count"
        :disabled="count === 0"
        @click="count--"
      >
        <Minus :size="15" />
      </button>
      <button class="cu-action cu-subtle" type="button" @click="count = 9">Reset</button>
      <button class="cu-icon-btn" type="button" aria-label="Increase count" @click="count++">
        <Plus :size="15" />
      </button>
    </div>
  </div>
</template>
```

## 组件源码 · `halo-badge.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import {
  onBeforeUpdate,
  onUpdated,
  onBeforeUnmount,
  Text,
  useSlots,
  useTemplateRef,
  type HTMLAttributes,
} from 'vue'
import { useReducedMotion } from '../shared/motion'

const props = withDefaults(
  defineProps<{
    role?: HTMLAttributes['role']
    variant?: 'default' | 'success' | 'destructive' | 'secondary' | 'outline' | 'ghost' | 'link'
    live?: boolean
    layout?: boolean
    tabularNums?: boolean
    translucent?: boolean
    interactive?: boolean
    pressScale?: boolean
  }>(),
  { variant: 'default', layout: true, translucent: true, interactive: true, pressScale: true },
)
const slots = useSlots()
const root = useTemplateRef('root')
const reduced = useReducedMotion()
let oldWidth = 0
let transition: Animation | undefined
function numberShape() {
  if (!props.tabularNums || props.live) return
  const nodes = slots.default?.()
  if (nodes?.length !== 1 || nodes[0]?.type !== Text) return
  const text = String(nodes[0].children ?? '').trim()
  if (!text) return
  return Array.from(text).length === 1 ? 'single' : 'multi'
}
onBeforeUpdate(() => {
  const node = root.value
  if (!node) return
  oldWidth = transition ? parseFloat(getComputedStyle(node).width) : node.offsetWidth
  transition?.cancel()
  transition = undefined
})
onUpdated(() => {
  const node = root.value
  if (!node || !props.layout || reduced.value || !oldWidth || !node.animate) return
  const width = node.offsetWidth
  if (!width || Math.abs(width - oldWidth) < 1) return
  transition = node.animate([{ width: oldWidth + 'px' }, { width: width + 'px' }], {
    duration: 260,
    easing: 'cubic-bezier(.22,.84,.24,1)',
  })
})
onBeforeUnmount(() => transition?.cancel())
</script>
<template>
  <span
    ref="root"
    :role="role"
    class="cu-halo cu-halo-badge"
    :data-numeric="numberShape()"
    :data-variant="variant"
    :data-solid="!translucent"
    :data-interactive="interactive"
    :data-press="pressScale && interactive"
    :data-layout="layout"
    :style="{ fontVariantNumeric: tabularNums ? 'tabular-nums' : undefined }"
  >
    <i v-if="live" class="cu-live" aria-hidden="true" /><slot />
  </span>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
