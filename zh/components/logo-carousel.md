# Logo Carousel · Cult UI Vue

查看四列标志各自轮换时的过渡，整个网格布局保持稳定。

只需要组件时安装 logo-carousel.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（logo-carousel-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/logo-carousel/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/logo-carousel.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/logo-carousel-demo.json)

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
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/logo-carousel.json
```

`src/cult-ui/items/logo-carousel.ts`

Vite · `src/App.vue`

```ts
import { LogoCarousel } from './cult-ui/items/logo-carousel'
```

```vue
<script setup lang="ts">
import { LogoCarousel } from './cult-ui/items/logo-carousel'
</script>
<template>
  <LogoCarousel :column-count="4" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { LogoCarousel } from '~~/src/cult-ui/items/logo-carousel'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/logo-carousel`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { LogoCarousel } from 'cult-ui-vue/logo-carousel'
import 'cult-ui-vue/styles/logo-carousel.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/logo-carousel.css'
import { LogoCarousel } from 'cult-ui-vue/logo-carousel'
</script>
<template>
  <LogoCarousel :column-count="4" />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/logo-carousel-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./logo-carousel-demo.json
```

`src/cult-ui/examples/logo-carousel.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import LogoCarouselDemo from './cult-ui/examples/logo-carousel.vue'
</script>

<template>
  <LogoCarouselDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import LogoCarouselDemo from '~~/src/cult-ui/examples/logo-carousel.vue'
</script>

<template>
  <LogoCarouselDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `LogoCarousel`
- `columnCount?: number`
- `logos?: CarouselLogo[]`
- `interval?: number`
- `autoPlay?: boolean`
- `#default { logo }`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { LogoCarousel } from './cult-ui/items/logo-carousel'
</script>
<template>
  <LogoCarousel :column-count="4" />
</template>
```

## 组件源码 · `logo-carousel.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { ref, computed, watch, toRaw } from 'vue'
import { Pause, Play } from '@lucide/vue'
import { useVisible, useReducedMotion } from '../shared/motion'
import { brandLogos, type CarouselLogo } from '../shared/brand-logos'
const props = withDefaults(
  defineProps<{
    columnCount?: number
    logos?: CarouselLogo[]
    interval?: number
    autoPlay?: boolean
  }>(),
  { columnCount: 2, logos: () => brandLogos, interval: 2000, autoPlay: true },
)
const root = ref<HTMLElement | null>(null)
const visible = useVisible(root),
  reduced = useReducedMotion(),
  paused = ref(false),
  tick = ref(0)
const count = computed(() =>
  Math.min(props.logos.length, Math.max(1, Math.floor(props.columnCount) || 1)),
)
// Keep the initial frame deterministic for hydration, then stagger columns with CSS.
const columns = computed(() =>
  Array.from({ length: count.value }, (_, i) => props.logos.filter((_, j) => j % count.value === i)),
)
const current = computed(() =>
  columns.value.flatMap((column) => column[tick.value % column.length] ?? []),
)
const canPlay = computed(() => props.logos.length > count.value && props.autoPlay && !reduced.value)
watch([visible, paused, canPlay, () => props.interval], ([show, stop, play, interval], _, cleanup) => {
  if (!show || !play || stop) return
  const timer = window.setInterval(() => tick.value++, Math.max(700, interval))
  cleanup(() => window.clearInterval(timer))
})
</script>
<template>
  <div ref="root" class="cu-logo-rotator" aria-label="Logos" role="group">
    <!-- Keep a single accessible label per column while old and new logos overlap. -->
    <div
      v-for="(logo, i) in current"
      :key="i"
      role="img"
      :aria-label="logo.name"
      :style="{ '--delay': Math.min(i * 100, 350) + 'ms' }"
    >
      <Transition name="cu-logo-cycle">
        <span :key="logo.id" aria-hidden="true">
          <slot :logo="logo"
            ><img v-if="typeof logo.img === 'string'" :src="logo.img" alt="" /><component
              :is="toRaw(logo.img)"
              v-else
              aria-hidden="true"
          /></slot>
        </span>
      </Transition>
    </div>
    <button
      v-if="canPlay"
      type="button"
      class="cu-icon-btn"
      :aria-label="paused ? 'Resume logos' : 'Pause logos'"
      @click="paused = !paused"
    >
      <component :is="paused ? Play : Pause" :size="15" />
    </button>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
