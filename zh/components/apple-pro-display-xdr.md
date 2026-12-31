# Apple Pro Display XDR · Cult UI Vue

切换显示器模型的画面内容，在桌面程序坞中选择应用。

只需要组件时安装 apple-pro-display-xdr.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（apple-pro-display-xdr-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/apple-pro-display-xdr/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/apple-pro-display-xdr.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/apple-pro-display-xdr-demo.json)

## 安装与依赖

在 Vite 中安装这份源码时，请把 jsx() 加入 vite.config.ts 的 plugins，保留已有配置。

```sh
npm install -D @vitejs/plugin-vue-jsx
```

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'

export default defineConfig({ plugins: [vue(), jsx()] })
```

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/apple-pro-display-xdr.json
```

`src/cult-ui/items/apple-pro-display-xdr.ts`

Vite · `src/App.vue`

```ts
import { AppleProDisplayXDR } from './cult-ui/items/apple-pro-display-xdr'
```

```vue
<script setup lang="ts">
import { AppleProDisplayXDR } from './cult-ui/items/apple-pro-display-xdr'
import { ref } from 'vue'
const modes = ['grading', 'wallpaper', 'photo', 'gradient'] as const
const mode = ref<(typeof modes)[number]>('wallpaper'),
  app = ref('')
</script>
<template>
  <div style="width: min(100%, 760px); display: grid; justify-items: center; gap: 18px">
    <AppleProDisplayXDR :initial-mode="mode" @mode-change="mode = $event" @app="app = $event" />
    <div class="cu-inline">
      <select aria-label="Screen content" class="cu-action cu-subtle" v-model="mode">
        <option v-for="name in modes" :key="name">{{ name }}</option></select
      ><small v-if="app && ['wallpaper', 'gradient'].includes(mode)">Selected · {{ app }}</small>
    </div>
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { AppleProDisplayXDR } from '~~/src/cult-ui/items/apple-pro-display-xdr'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/apple-pro-display-xdr`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { AppleProDisplayXDR } from 'cult-ui-vue/apple-pro-display-xdr'
import 'cult-ui-vue/styles/apple-pro-display-xdr.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/apple-pro-display-xdr.css'
import { AppleProDisplayXDR } from 'cult-ui-vue/apple-pro-display-xdr'
import { ref } from 'vue'
const modes = ['grading', 'wallpaper', 'photo', 'gradient'] as const
const mode = ref<(typeof modes)[number]>('wallpaper'),
  app = ref('')
</script>
<template>
  <div style="width: min(100%, 760px); display: grid; justify-items: center; gap: 18px">
    <AppleProDisplayXDR :initial-mode="mode" @mode-change="mode = $event" @app="app = $event" />
    <div class="cu-inline">
      <select aria-label="Screen content" class="cu-action cu-subtle" v-model="mode">
        <option v-for="name in modes" :key="name">{{ name }}</option></select
      ><small v-if="app && ['wallpaper', 'gradient'].includes(mode)">Selected · {{ app }}</small>
    </div>
  </div>
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/apple-pro-display-xdr-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./apple-pro-display-xdr-demo.json
```

`src/cult-ui/examples/apple-pro-display-xdr.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import AppleProDisplayXDRDemo from './cult-ui/examples/apple-pro-display-xdr.vue'
</script>

<template>
  <AppleProDisplayXDRDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import AppleProDisplayXDRDemo from '~~/src/cult-ui/examples/apple-pro-display-xdr.vue'
</script>

<template>
  <AppleProDisplayXDRDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `AppleProDisplayXDR`
- `initialMode?: StudioScreenMode`
- `screenContent?: Component`
- `className?: string`
- `@modeChange (mode: StudioScreenMode) => void`
- `@app (name: string) => void`
- `#screenContent`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { AppleProDisplayXDR } from './cult-ui/items/apple-pro-display-xdr'
import { ref } from 'vue'
const modes = ['grading', 'wallpaper', 'photo', 'gradient'] as const
const mode = ref<(typeof modes)[number]>('wallpaper'),
  app = ref('')
</script>
<template>
  <div style="width: min(100%, 760px); display: grid; justify-items: center; gap: 18px">
    <AppleProDisplayXDR :initial-mode="mode" @mode-change="mode = $event" @app="app = $event" />
    <div class="cu-inline">
      <select aria-label="Screen content" class="cu-action cu-subtle" v-model="mode">
        <option v-for="name in modes" :key="name">{{ name }}</option></select
      ><small v-if="app && ['wallpaper', 'gradient'].includes(mode)">Selected · {{ app }}</small>
    </div>
  </div>
</template>
```

## 组件源码 · `apple-pro-display-xdr.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export type StudioScreenMode = 'grading' | 'wallpaper' | 'photo' | 'gradient'
</script>
<script setup lang="ts">
import { ref, useId, onBeforeUnmount, watch, useSlots, type Component } from 'vue'
import wallpaper from '../assets/glass-ridge.webp'
import { makeDockIcons } from '../shared/studioIcons'
import { useReducedMotion } from '../shared/motion'
const p = withDefaults(
  defineProps<{ initialMode?: StudioScreenMode; screenContent?: Component; className?: string }>(),
  { initialMode: 'wallpaper' },
)
const emit = defineEmits<{ modeChange: [mode: StudioScreenMode]; app: [name: string] }>()
const modes = ['grading', 'wallpaper', 'photo', 'gradient'] as const
const tints = ['#3680c2', '#43d4ac', '#e4a05a', '#ec4b56']
const mode = ref(p.initialMode),
  led = ref(false),
  dock = ref<number | null>(null),
  slots = useSlots()
const reduced = useReducedMotion()
const icons = makeDockIcons(useId())
let off: ReturnType<typeof setTimeout>
function pulse() {
  led.value = true
  clearTimeout(off)
  off = setTimeout(() => (led.value = false), 700)
}
onBeforeUnmount(() => clearTimeout(off))
watch(
  () => p.initialMode,
  (value) => (mode.value = value),
)
function cycle() {
  if (slots.default || slots.screenContent || p.screenContent) return
  mode.value = modes[modes.indexOf(mode.value) + 1] ?? modes[0]
  emit('modeChange', mode.value)
}
function magnify(i: number) {
  return !reduced.value && dock.value !== null
    ? 1 + 0.44 * Math.exp(-((dock.value - i) ** 2) / 1.75)
    : 1
}
defineExpose({ cycle, mode })
</script>
<template>
  <div
    class="cu-studio"
    :class="className"
    role="group"
    aria-label="Studio display"
    :style="{ '--glow': tints[modes.indexOf(mode)] }"
  >
    <div class="cu-studio-frame">
      <div class="cu-studio-glass">
        <div class="cu-studio-camera" :data-led="led" @pointerenter="pulse"><i /></div>
        <div class="cu-studio-screen" :data-mode="mode">
          <slot name="screenContent"
            ><slot>
              <component v-if="screenContent" :is="screenContent" />
              <template v-else>
                <Transition name="cu-screen-switch">
                  <div class="cu-studio-view" :key="mode">
                    <img v-if="mode === 'wallpaper'" :src="wallpaper" alt="" draggable="false" />
                    <div v-else-if="mode === 'gradient'" class="cu-studio-gradient" />
                    <div v-else-if="mode === 'photo'" class="cu-studio-photo">
                      <header>Library <span>All Photos</span><span>Adjust</span></header>
                      <aside><i v-for="n in 7" :key="n" :style="{ width: 35 + n * 6 + '%' }" /></aside>
                      <img :src="wallpaper" alt="" />
                      <aside>
                        <span>Light</span
                        ><i
                          v-for="n in 9"
                          :key="n"
                          :style="{ width: 54 + Math.sin(n * 5) * 29 + '%' }"
                        /><span>Color</span>
                      </aside>
                    </div>
                    <div v-else class="cu-studio-grading">
                      <header>
                        <span
                          v-for="s in ['File', 'Edit', 'Trim', 'Color', 'Audio', 'Deliver']"
                          :key="s"
                          >{{ s }}</span><b>5K</b>
                      </header>
                      <div class="cu-studio-canvas">
                        <img :src="wallpaper" alt="" />
                        <div><i v-for="n in 3" :key="n" /></div>
                      </div>
                      <div class="cu-studio-timeline">
                        <span
                          v-for="i in 36"
                          :key="i"
                          :style="{
                            flexGrow: 1 + (i % 4),
                            background: 'hsl(' + (184 + (i % 7) * 18) + ' 44% 46%)',
                          }"
                        />
                      </div>
                    </div>
                  </div>
                </Transition>
                <button
                  type="button"
                  class="cu-studio-cycle"
                  aria-label="Cycle demo screen content"
                  @click="cycle"
                />
                <div
                  v-if="mode === 'wallpaper' || mode === 'gradient'"
                  class="cu-studio-dock"
                  role="group"
                  aria-label="Applications"
                  @pointerleave="dock = null"
                >
                  <button
                    v-for="(app, i) in icons"
                    :key="app.name"
                    :aria-label="app.name"
                    type="button"
                    :style="{ '--app': app.color, '--scale': magnify(i) }"
                    @click="emit('app', app.name)"
                    @pointerenter="dock = i"
                    @focus="dock = i"
                    @blur="dock = null"
                  >
                    <component :is="app.icon" aria-hidden="true" /><span>{{ app.name }}</span>
                  </button>
                </div>
              </template>
            </slot></slot
          >
        </div>
      </div>
    </div>
    <div class="cu-studio-neck" />
    <div class="cu-studio-foot" />
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
