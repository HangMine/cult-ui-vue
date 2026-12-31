# Browser Window · Cult UI Vue

Switch sidebar pages in a Safari-style mockup and watch its sample address update.

Install mock-browser-window.json to use the component in your own layout. Choose Include demo (mock-browser-window-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/mock-browser-window/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/mock-browser-window.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/mock-browser-window-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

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

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/mock-browser-window`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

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

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/mock-browser-window-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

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

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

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

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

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

## Component source · `mock-browser-window.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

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

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
