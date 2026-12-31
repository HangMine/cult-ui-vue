# Halo Button · Cult UI Vue

在本地模拟一次部署，查看前置图标、加载文字动画和完成状态。

只需要组件时安装 halo-button.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（halo-button-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/halo-button/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-button.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-button-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-button.json
```

`src/cult-ui/items/halo-button.ts`

Vite · `src/App.vue`

```ts
import { HaloButton } from './cult-ui/items/halo-button'
```

```vue
<script setup lang="ts">
import { HaloButton } from './cult-ui/items/halo-button'
</script>

<template>
  <HaloButton>Deploy project</HaloButton>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloButton } from '~~/src/cult-ui/items/halo-button'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-button`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloButton } from 'cult-ui-vue/halo-button'
import 'cult-ui-vue/styles/halo-button.css'
```

```vue
<script setup lang="ts">
import { HaloButton } from 'cult-ui-vue/halo-button'
import 'cult-ui-vue/styles/halo-button.css'
</script>

<template>
  <HaloButton>Deploy project</HaloButton>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-button-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./halo-button-demo.json
```

`src/cult-ui/examples/halo-button.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloButtonDemo from './cult-ui/examples/halo-button.vue'
</script>

<template>
  <HaloButtonDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloButtonDemo from '~~/src/cult-ui/examples/halo-button.vue'
</script>

<template>
  <HaloButtonDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloButton`
- `translucent?: boolean`
- `isLoading?: boolean`
- `loadingText?: string`
- `staggerLabel?: boolean`
- `loadingStaggerSec?: number`
- `loadingCharDurationSec?: number`
- `disabled?: boolean`
- `label?: string`
- `type?: "reset" | "button" | "submit"`
- `@click (event: MouseEvent) => void`
- `#leading`
- `#default`
- `#trailing`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { HaloButton } from './cult-ui/items/halo-button'
import { ref, onUnmounted } from 'vue'
import { ArrowUpRight } from '@lucide/vue'
const busy = ref(false),
  done = ref(false)
let timer: ReturnType<typeof setTimeout>
function deploy() {
  busy.value = true
  timer = setTimeout(() => {
    busy.value = false
    done.value = !done.value
  }, 1650)
}
onUnmounted(() => clearTimeout(timer))
</script>
<template>
  <HaloButton :is-loading="busy" loading-text="Deploying…" @click="deploy">
    <template #leading><ArrowUpRight :size="16" /></template>{{ done ? 'Deployed' : 'Deploy project' }}
  </HaloButton>
</template>
```

## 组件源码 · `halo-button.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { computed, useSlots, Text } from 'vue'
const p = withDefaults(
  defineProps<{
    translucent?: boolean
    isLoading?: boolean
    loadingText?: string
    staggerLabel?: boolean
    loadingStaggerSec?: number
    loadingCharDurationSec?: number
    disabled?: boolean
    label?: string
    type?: 'button' | 'submit' | 'reset'
  }>(),
  {
    translucent: true,
    staggerLabel: true,
    loadingText: 'Working…',
    loadingStaggerSec: 0.038,
    loadingCharDurationSec: 0.36,
    type: 'button',
  },
)
const emit = defineEmits<{ click: [event: MouseEvent] }>()
const slots = useSlots()
const characters = computed(() => Array.from(p.isLoading ? p.loadingText : (p.label ?? '')))
// A text slot can be animated without flattening icons, markup or scoped slots.
function textContent() {
  const nodes = slots.default?.()
  if (nodes?.length === 1 && nodes[0]?.type === Text) return String(nodes[0].children)
  return ''
}
</script>
<template>
  <button
    @click="emit('click', $event)"
    :type="type"
    :aria-busy="isLoading"
    :disabled="disabled || isLoading"
    class="cu-halo cu-halo-button"
    :data-solid="!translucent"
  >
    <slot v-if="!isLoading" name="leading" />
    <Transition name="cu-halo-label" mode="out-in">
      <span v-if="characters.length" :key="isLoading ? 'progress' : 'label'" class="cu-stagger">
        <span class="cu-sr-only">{{ characters.join('') }}</span>
        <span
          v-for="(letter, i) in characters"
          :key="i"
          aria-hidden="true"
          :style="{
            animationDelay: i * (isLoading ? loadingStaggerSec : 0.018) + 's',
            animationDuration: (isLoading ? loadingCharDurationSec : 0.16) + 's',
            animationName: staggerLabel ? '' : 'none',
          }"
          >{{ letter }}</span
        >
      </span>
      <span v-else-if="staggerLabel && textContent()" key="text" class="cu-stagger">
        <span class="cu-sr-only">{{ textContent() }}</span><span
          aria-hidden="true"
          v-for="(c, i) in Array.from(textContent())"
          :key="i"
          :style="{ animationDelay: i * 0.018 + 's' }"
          >{{ c }}</span
        >
      </span>
      <span v-else key="slot" class="cu-inline"><slot /></span>
    </Transition>
    <span v-if="isLoading" class="cu-spinner" aria-hidden="true" /><slot v-else name="trailing" />
  </button>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
