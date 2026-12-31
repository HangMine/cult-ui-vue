# Shift Card · Cult UI Vue

展开滑移卡片查看订阅方案和功能清单，再选择该方案。

只需要组件时安装 shift-card.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（shift-card-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/shift-card/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/shift-card.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/shift-card-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/shift-card.json
```

`src/cult-ui/items/shift-card.ts`

Vite · `src/App.vue`

```ts
import { ShiftCard } from './cult-ui/items/shift-card'
```

```vue
<script setup lang="ts">
import { ShiftCard } from './cult-ui/items/shift-card'
</script>

<template>
  <ShiftCard>
    <template #topContent>Subscription</template>
    <template #middleContent>Studio</template>
    <template #topAnimateContent>Unlimited projects</template>
    <template #bottomContent>Manage plan</template>
  </ShiftCard>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { ShiftCard } from '~~/src/cult-ui/items/shift-card'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/shift-card`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { ShiftCard } from 'cult-ui-vue/shift-card'
import 'cult-ui-vue/styles/shift-card.css'
```

```vue
<script setup lang="ts">
import { ShiftCard } from 'cult-ui-vue/shift-card'
import 'cult-ui-vue/styles/shift-card.css'
</script>

<template>
  <ShiftCard>
    <template #topContent>Subscription</template>
    <template #middleContent>Studio</template>
    <template #topAnimateContent>Unlimited projects</template>
    <template #bottomContent>Manage plan</template>
  </ShiftCard>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/shift-card-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./shift-card-demo.json
```

`src/cult-ui/examples/shift-card.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import ShiftCardDemo from './cult-ui/examples/shift-card.vue'
</script>

<template>
  <ShiftCardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import ShiftCardDemo from '~~/src/cult-ui/examples/shift-card.vue'
</script>

<template>
  <ShiftCardDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `ShiftCard`
- `topContent?: string`
- `middleContent?: string`
- `topAnimateContent?: string`
- `bottomContent?: string`
- `#topContent`
- `#middleContent`
- `#default`
- `#topAnimateContent`
- `#bottomContent`

### `ShiftCardHeader`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `ShiftCardContent`
- `isHovered?: boolean`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { ShiftCard } from './cult-ui/items/shift-card'
import { Layers, Check } from '@lucide/vue'
import { ref } from 'vue'
const selected = ref(false)
</script>
<template>
  <ShiftCard>
    <template #topContent
      ><span style="font-size: 14px; font-weight: 600">Your subscription</span></template
    >
    <template #middleContent
      ><div style="display: grid; place-items: center; gap: 12px">
        <Layers :size="56" color="#6b68e5" /><strong style="font-size: 26px">Studio</strong>
      </div></template
    >
    <template #topAnimateContent
      ><div style="display: grid; gap: 12px; font-size: 14px">
        <b>Studio includes</b
        ><span
          v-for="x in ['Unlimited projects', 'More storage', 'Shared team library']"
          :key="x"
          class="cu-inline"
          ><Check :size="16" color="#0f9f73" />{{ x }}</span
        >
      </div></template
    >
    <template #bottomContent
      ><button class="cu-action" style="width: 100%" @click="selected = !selected">
        {{ selected ? 'Selected' : 'Choose Studio' }}
      </button></template
    >
  </ShiftCard>
</template>
```

## 组件源码 · `shift-card.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
import { part } from '../shared/primitive'
import { defineComponent, h } from 'vue'
export const ShiftCardHeader = part('ShiftCardHeader', 'header', 'cu-shift-header')
export const ShiftCardContent = defineComponent({
  name: 'ShiftCardContent',
  props: { isHovered: Boolean },
  setup(p, { slots }) {
    return () => h('div', { class: 'cu-shift-content', 'data-hovered': p.isHovered }, slots.default?.())
  },
})
</script>
<script setup lang="ts">
import { ref } from 'vue'
defineProps<{
  topContent?: string
  middleContent?: string
  topAnimateContent?: string
  bottomContent?: string
}>()
const pointer = ref(false),
  focus = ref(false),
  locked = ref(false)
</script>
<template>
  <section
    class="cu-shift cu-surface"
    :data-active="pointer || focus || locked"
    tabindex="0"
    @pointerenter="pointer = $event.pointerType !== 'touch'"
    @pointerleave="pointer = false"
    @focusin="focus = true"
    @focusout="focus = false"
    @keydown.esc="locked = focus = pointer = false"
    @click.self="locked = !locked"
  >
    <div class="cu-shift-header">
      <slot name="topContent">{{ topContent }}</slot>
    </div>
    <div class="cu-shift-space">
      <div class="cu-shift-front" :inert="pointer || focus || locked">
        <slot name="middleContent"
          ><slot>{{ middleContent }}</slot></slot
        >
      </div>
      <div class="cu-shift-back" :inert="!(pointer || focus || locked)">
        <slot name="topAnimateContent">{{ topAnimateContent }}</slot>
      </div>
    </div>
    <footer>
      <slot name="bottomContent">{{ bottomContent }}</slot>
    </footer>
  </section>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
