# Dynamic Island · Cult UI Vue

点开航班卡片，切换灵动岛尺寸，查看展开和收起时的布局动画。

只需要组件时安装 dynamic-island.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（dynamic-island-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/dynamic-island/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/dynamic-island.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/dynamic-island-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/dynamic-island.json
```

`src/cult-ui/items/dynamic-island.ts`

Vite · `src/App.vue`

```ts
import { DynamicIsland } from './cult-ui/items/dynamic-island'
```

```vue
<script setup lang="ts">
import { DynamicIslandProvider, DynamicIsland } from './cult-ui/items/dynamic-island'
</script>

<template>
  <DynamicIslandProvider v-slot="{ state, setSize }" initial-size="large">
    <DynamicIsland id="flight">
      <button @click="setSize(state.size === 'large' ? 'medium' : 'large')">
        {{ state.size === 'large' ? 'Flight details' : 'SFO → JFK' }}
      </button>
    </DynamicIsland>
  </DynamicIslandProvider>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { DynamicIsland } from '~~/src/cult-ui/items/dynamic-island'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/dynamic-island`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { DynamicIsland } from 'cult-ui-vue/dynamic-island'
import 'cult-ui-vue/styles/dynamic-island.css'
```

```vue
<script setup lang="ts">
import { DynamicIslandProvider, DynamicIsland } from 'cult-ui-vue/dynamic-island'
import 'cult-ui-vue/styles/dynamic-island.css'
</script>

<template>
  <DynamicIslandProvider v-slot="{ state, setSize }" initial-size="large">
    <DynamicIsland id="flight">
      <button @click="setSize(state.size === 'large' ? 'medium' : 'large')">
        {{ state.size === 'large' ? 'Flight details' : 'SFO → JFK' }}
      </button>
    </DynamicIsland>
  </DynamicIslandProvider>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/dynamic-island-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./dynamic-island-demo.json
```

`src/cult-ui/examples/dynamic-island.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import DynamicIslandDemo from './cult-ui/examples/dynamic-island.vue'
</script>

<template>
  <DynamicIslandDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import DynamicIslandDemo from '~~/src/cult-ui/examples/dynamic-island.vue'
</script>

<template>
  <DynamicIslandDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `DynamicIsland`
- `id?: string`
- `size?: SizePresets`
- `#default { size, setSize, previousSize }`

### `DynamicIslandProvider`
- `initialSize?: SizePresets`
- `modelValue?: SizePresets`
- `initialAnimation?: IslandStep[]`
- `@change (...args: any[]) => void`
- `@update:modelValue (...args: any[]) => void`
- `@animationEnd (...args: any[]) => void`
- `#default { state, presets, setSize, scheduleAnimation, cancel }`

### `DynamicTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `DynamicDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `DynamicDiv`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `DynamicContainer`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { DynamicIslandProvider, DynamicIsland } from './cult-ui/items/dynamic-island'
import { Plane } from '@lucide/vue'
const sizes = ['default', 'large', 'medium'] as const
</script>
<template>
  <DynamicIslandProvider v-slot="{ state, setSize }" initial-size="large">
    <div
      style="
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        justify-items: center;
        gap: 18px;
        width: 100%;
        max-width: 380px;
      "
    >
      <DynamicIsland id="flight" aria-live="polite">
        <button
          class="flight"
          type="button"
          @click="setSize(state.size === 'medium' ? 'large' : 'medium')"
          :aria-expanded="state.size === 'medium'"
        >
          <span style="display: flex; align-items: center; gap: 10px; width: 100%"
            ><span class="jet"><Plane :size="20" /></span>
            <span style="flex: auto"
              ><b>CX 830</b><small v-if="state.size !== 'default'">In flight · On time</small></span
            >
            <strong v-if="state.size !== 'default'">2h 14m</strong>
          </span>
          <template v-if="state.size === 'medium'">
            <span style="display: flex; align-items: center; width: 100%; gap: 14px; font-size: 24px"
              >HKG<span class="path"><Plane :size="19" /></span>JFK</span
            >
            <span
              style="
                display: flex;
                justify-content: space-between;
                width: 100%;
                font-size: 13px;
                color: #b1b1b5;
              "
              ><span>Hong Kong</span><span>New York</span></span
            >
          </template>
        </button>
      </DynamicIsland>
      <div class="cu-inline">
        <button
          v-for="size in sizes"
          :key="size"
          class="cu-action cu-subtle"
          :aria-pressed="size === state.size"
          @click="setSize(size)"
        >
          {{ size }}
        </button>
      </div>
    </div>
  </DynamicIslandProvider>
</template>
<style scoped>
.flight {
  display: flex;
  width: 100%;
  height: 100%;
  padding: 0 20px;
  flex-direction: column;
  justify-content: center;
  gap: 18px;
  color: white;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.25;
}
.flight .jet {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #fc7226;
  color: white;
}
.flight small {
  display: block;
  margin-top: 3px;
  color: #aeafb3;
  font: 12px/1.3 sans-serif;
}
.flight strong {
  color: #75e093;
  font: 550 15px var(--cu-mono);
}
.flight .path {
  flex: 1;
  display: flex;
  align-items: center;
  color: #ff8837;
}
.path:before,
.path:after {
  content: '';
  flex: 2;
  border-top: 1px solid currentColor;
}
.path:after {
  flex: 1;
  border-top: 1px dashed #777;
}
.path svg {
  transform: rotate(45deg);
}
.cu-action[aria-pressed='true'] {
  box-shadow: inset 0 0 0 1px var(--cu-ink);
}
</style>
```

## 组件源码 · `dynamic-island.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export * from '../shared/island'
</script>
<script setup lang="ts">
import { computed, inject } from 'vue'
import { BlobContext, DynamicIslandSizePresets, type SizePresets } from '../shared/island'
const props = defineProps<{ id?: string; size?: SizePresets }>()
const context = inject(BlobContext, null)
const current = computed(() => props.size ?? context?.state.size ?? 'default')
const style = computed(() => {
  const s = DynamicIslandSizePresets[current.value] ?? DynamicIslandSizePresets.default
  const width = Math.min(s.width, 691)
  return {
    '--island-w': width + 'px',
    '--island-h': s.aspectRatio * width + 'px',
    borderRadius: s.borderRadius + 'px',
  }
})
</script>
<template>
  <div
    :id="id"
    class="cu-island"
    :style="style"
    :data-size="current"
    :aria-hidden="current === 'empty' || undefined"
    :inert="current === 'empty'"
  >
    <Transition name="cu-island-swap">
      <div :key="current" class="cu-island-pane">
        <slot
          :size="current"
          :set-size="context?.setSize"
          :previous-size="context?.state.previousSize"
        />
      </div>
    </Transition>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
