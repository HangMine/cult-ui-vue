# Side Panel · Cult UI Vue

展开侧栏，在项目集合之间切换，观察勾选标记的位置。

只需要组件时安装 side-panel.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（side-panel-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/side-panel/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/side-panel.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/side-panel-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/side-panel.json
```

`src/cult-ui/items/side-panel.ts`

Vite · `src/App.vue`

```ts
import { SidePanel } from './cult-ui/items/side-panel'
```

```vue
<script setup lang="ts">
import { SidePanel } from './cult-ui/items/side-panel'
</script>

<template>
  <SidePanel>
    <template #renderButton="{ toggle }">
      <button class="cu-side-toggle" @click="toggle">Workspace</button>
    </template>
    Recent projects
  </SidePanel>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { SidePanel } from '~~/src/cult-ui/items/side-panel'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/side-panel`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { SidePanel } from 'cult-ui-vue/side-panel'
import 'cult-ui-vue/styles/side-panel.css'
```

```vue
<script setup lang="ts">
import { SidePanel } from 'cult-ui-vue/side-panel'
import 'cult-ui-vue/styles/side-panel.css'
</script>

<template>
  <SidePanel>
    <template #renderButton="{ toggle }">
      <button class="cu-side-toggle" @click="toggle">Workspace</button>
    </template>
    Recent projects
  </SidePanel>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/side-panel-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./side-panel-demo.json
```

`src/cult-ui/examples/side-panel.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import SidePanelDemo from './cult-ui/examples/side-panel.vue'
</script>

<template>
  <SidePanelDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import SidePanelDemo from '~~/src/cult-ui/examples/side-panel.vue'
</script>

<template>
  <SidePanelDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `SidePanel`
- `panelOpen?: boolean`
- `defaultOpen?: boolean`
- `handlePanelOpen?: (() => void)`
- `videoUrl?: string`
- `@openChange (v: boolean) => void`
- `@update:panelOpen (v: boolean) => void`
- `#renderButton { toggle, open, panelId }`
- `#default { toggle, open }`

### `ResizablePanel`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { SidePanel } from './cult-ui/items/side-panel'
import { ref } from 'vue'
import { ChevronRight, PanelsTopLeft, Check } from '@lucide/vue'
const open = ref(false),
  active = ref('App icons')
</script>
<template>
  <SidePanel v-model:panel-open="open">
    <template #renderButton="{ toggle, panelId }"
      ><button
        type="button"
        class="cu-side-toggle"
        :aria-expanded="open"
        :aria-controls="panelId"
        @click="toggle"
      >
        <PanelsTopLeft :size="17" />Workspace <ChevronRight :size="15" /></button
    ></template>
    <div style="display: grid; gap: 10px; padding-block: 10px">
      <b>Recently opened</b>
      <button
        class="cu-action cu-subtle"
        v-for="name in ['App icons', 'Mobile flows', 'Research notes']"
        :key="name"
        :aria-pressed="active === name"
        @click="active = name"
      >
        <Check v-if="active === name" :size="15" />{{ name }}
      </button>
    </div>
  </SidePanel>
</template>
```

## 组件源码 · `side-panel.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
import { part } from '../shared/primitive'
export const ResizablePanel = part('ResizablePanel', 'div', 'cu-side-frame')
</script>
<script setup lang="ts">
import { PanelLeft } from '@lucide/vue'
import { useId, useTemplateRef, watch } from 'vue'
import { useControllable } from '../shared/model'
const p = withDefaults(
  defineProps<{
    panelOpen?: boolean
    defaultOpen?: boolean
    handlePanelOpen?: () => void
    videoUrl?: string
  }>(),
  { panelOpen: undefined, defaultOpen: false },
)
const emit = defineEmits<{ 'update:panelOpen': [v: boolean]; openChange: [v: boolean] }>()
const open = useControllable(
  () => p.panelOpen,
  p.defaultOpen,
  (v) => {
    p.handlePanelOpen?.()
    emit('update:panelOpen', v)
    emit('openChange', v)
  },
)
const id = useId()
const panel = useTemplateRef('panel')
const drawer = useTemplateRef('drawer')
let trigger: HTMLElement | undefined
function toggle(event?: Event) {
  if (!open.value && event?.currentTarget instanceof HTMLElement) trigger = event.currentTarget
  open.value = !open.value
}
function dismiss(event: KeyboardEvent) {
  if (!open.value || event.defaultPrevented) return
  event.stopPropagation()
  open.value = false
}
// Move focus before the closed drawer becomes inert, including controlled closes.
watch(open, (visible) => {
  if (visible || !drawer.value?.contains(document.activeElement)) return
  const button = trigger?.isConnected
    ? trigger
    : panel.value?.querySelector<HTMLElement>('[aria-expanded]')
  button?.focus()
})
</script>
<template>
  <ResizablePanel>
    <section ref="panel" class="cu-side-panel" :data-open="open" @keydown.esc="dismiss">
      <slot name="renderButton" :toggle="toggle" :open="open" :panelId="id"
        ><button
          type="button"
          class="cu-side-toggle"
          @click="toggle"
          :aria-expanded="open"
          :aria-controls="id"
        >
          <PanelLeft :size="18" />{{ open ? 'Close' : 'Explore' }}
        </button></slot
      >
      <div ref="drawer" class="cu-side-drawer" :id="id" :inert="!open">
        <div>
          <div class="cu-side-content">
            <video v-if="videoUrl" :src="videoUrl" playsinline controls preload="none" /><slot
              :toggle="toggle"
              :open="open"
            />
          </div>
        </div>
      </div>
    </section>
  </ResizablePanel>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
