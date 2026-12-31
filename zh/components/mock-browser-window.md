# Browser Window · Cult UI Vue

在模拟浏览器侧栏选择不同页面，观察地址栏中的示例网址同步更新。

只需要组件时安装 mock-browser-window.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（mock-browser-window-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/mock-browser-window/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/mock-browser-window.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/mock-browser-window-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/mock-browser-window.json
```

`src/cult-ui/items/mock-browser-window.ts`

Vite · `src/App.vue`

```ts
import { BrowserWindow } from './cult-ui/items/mock-browser-window'
```

```vue
<script setup lang="ts">
import { BrowserWindow } from './cult-ui/items/mock-browser-window'
</script>

<template>
  <BrowserWindow variant="safari" url="studio.example">
    <div style="padding: 64px">Hello Vue</div>
  </BrowserWindow>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { BrowserWindow } from '~~/src/cult-ui/items/mock-browser-window'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/mock-browser-window`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { BrowserWindow } from 'cult-ui-vue/mock-browser-window'
import 'cult-ui-vue/styles/mock-browser-window.css'
```

```vue
<script setup lang="ts">
import { BrowserWindow } from 'cult-ui-vue/mock-browser-window'
import 'cult-ui-vue/styles/mock-browser-window.css'
</script>

<template>
  <BrowserWindow variant="safari" url="studio.example">
    <div style="padding: 64px">Hello Vue</div>
  </BrowserWindow>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/mock-browser-window-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./mock-browser-window-demo.json
```

`src/cult-ui/examples/mock-browser-window.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import BrowserWindowDemo from './cult-ui/examples/mock-browser-window.vue'
</script>

<template>
  <BrowserWindowDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import BrowserWindowDemo from '~~/src/cult-ui/examples/mock-browser-window.vue'
</script>

<template>
  <BrowserWindowDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `BrowserWindow`
- `size?: "md" | "sm" | "lg" | "xl"`
- `showSidebar?: boolean`
- `sidebarPosition?: "top" | "bottom" | "right" | "left"`
- `headerStyle?: "minimal" | "full"`
- `variant?: "generic" | "chrome" | "safari"`
- `theme?: "dark" | "light" | "auto"`
- `url?: string`
- `sidebarItems?: SidebarItem[]`
- `className?: string`
- `@select (item: SidebarItem, index: number) => void`
- `#actions`
- `#sidebar`
- `#default`

### `MockBrowserWindow`
- `size?: "md" | "sm" | "lg" | "xl"`
- `showSidebar?: boolean`
- `sidebarPosition?: "top" | "bottom" | "right" | "left"`
- `headerStyle?: "minimal" | "full"`
- `variant?: "generic" | "chrome" | "safari"`
- `theme?: "dark" | "light" | "auto"`
- `url?: string`
- `sidebarItems?: SidebarItem[]`
- `className?: string`
- `@select (item: SidebarItem, index: number) => void`
- `#actions`
- `#sidebar`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { BrowserWindow } from './cult-ui/items/mock-browser-window'
import { ref } from 'vue'
const pages = ['Explore', 'Journal', 'Studio'],
  active = ref(pages[0] ?? '')
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#bfeaff"/><stop offset="1" stop-color="#b0bcff"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#f8f0e7"/><path fill="#9287ed" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#516fe3" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#293886" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <BrowserWindow
    variant="safari"
    header-style="full"
    :url="'studio.example/' + active.toLowerCase()"
    show-sidebar
    :sidebar-items="pages.map((label) => ({ label, active: label === active }))"
    @select="active = $event.label"
  >
    <div
      style="
        position: relative;
        min-height: 235px;
        height: 100%;
        background-size: cover;
        background-position: center;
        display: grid;
        place-items: center;
      "
      :style="{ backgroundImage: 'url(' + JSON.stringify(art) + ')' }"
    >
      <strong
        style="
          color: white;
          font-size: clamp(17px, 3vw, 34px);
          letter-spacing: -0.04em;
          text-shadow: 0 2px 10px #232c541f;
        "
        >{{ active }}</strong
      >
    </div>
  </BrowserWindow>
</template>
```

## 组件源码 · `mock-browser-window.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import {
  ChevronLeft,
  ChevronRight,
  LockKeyhole,
  RotateCw,
  MoreHorizontal,
  PanelLeft,
} from '@lucide/vue'
import { type Component } from 'vue'
interface SidebarItem {
  icon?: Component
  label: string
  active?: boolean
  badge?: string | number
}
withDefaults(
  defineProps<{
    size?: 'sm' | 'md' | 'lg' | 'xl'
    showSidebar?: boolean
    sidebarPosition?: 'left' | 'right' | 'top' | 'bottom'
    headerStyle?: 'minimal' | 'full'
    variant?: 'chrome' | 'safari' | 'generic'
    theme?: 'light' | 'dark' | 'auto'
    url?: string
    sidebarItems?: SidebarItem[]
    className?: string
  }>(),
  {
    size: 'md',
    showSidebar: false,
    sidebarPosition: 'left',
    headerStyle: 'minimal',
    variant: 'generic',
    theme: 'auto',
    sidebarItems: () => [
      { label: 'Dashboard', active: true },
      { label: 'Analytics', badge: 3 },
      { label: 'Settings' },
      { label: 'Profile' },
    ],
  },
)
const emit = defineEmits<{ select: [item: SidebarItem, index: number] }>()
const widths = { sm: 510, md: 720, lg: 960, xl: 1280 }
</script>
<template>
  <div
    class="cu-browser"
    :class="className"
    :data-theme="theme"
    :data-browser="variant"
    :style="{ maxWidth: widths[size] + 'px' }"
  >
    <header class="cu-browser-bar">
      <span class="cu-browser-buttons" :data-minimal="headerStyle === 'minimal'" aria-hidden="true"
        ><i /><i /><i
      /></span>
      <div v-if="headerStyle === 'full'" class="cu-browser-icons">
        <PanelLeft v-if="variant === 'safari'" :size="14" /><ChevronLeft :size="14" /><ChevronRight
          :size="14"
        /><RotateCw v-if="variant === 'chrome'" :size="13" />
      </div>
      <div v-if="url || headerStyle === 'full'" class="cu-address">
        <LockKeyhole v-if="!url?.startsWith('http:')" :size="11" /><span>{{
          url || 'https://example.com'
        }}</span>
      </div>
      <MoreHorizontal v-if="headerStyle === 'full'" :size="16" style="flex: none" />
      <slot name="actions" />
    </header>
    <div class="cu-browser-main" :data-position="sidebarPosition">
      <div v-if="showSidebar" class="cu-browser-side">
        <slot name="sidebar">
          <button
            v-for="(item, i) in sidebarItems"
            :key="item.label"
            type="button"
            :aria-pressed="item.active ?? false"
            @click="emit('select', item, i)"
          >
            <component v-if="item.icon" :is="item.icon" :size="14" />{{ item.label
            }}<b v-if="item.badge != null">{{ item.badge }}</b>
          </button>
        </slot>
      </div>
      <div class="cu-browser-content"><slot /></div>
    </div>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
