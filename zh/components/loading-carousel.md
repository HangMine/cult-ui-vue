# Loading Carousel · Cult UI Vue

在渐变加载画面上轮换提示文字，也可以通过前后按钮手动浏览。

只需要组件时安装 loading-carousel.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（loading-carousel-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/loading-carousel/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/loading-carousel.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/loading-carousel-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/loading-carousel.json
```

`src/cult-ui/items/loading-carousel.ts`

Vite · `src/App.vue`

```ts
import { LoadingCarousel } from './cult-ui/items/loading-carousel'
```

```vue
<script setup lang="ts">
import { LoadingCarousel } from './cult-ui/items/loading-carousel'
</script>
<template>
  <LoadingCarousel show-navigation background-tips background-gradient />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { LoadingCarousel } from '~~/src/cult-ui/items/loading-carousel'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/loading-carousel`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { LoadingCarousel } from 'cult-ui-vue/loading-carousel'
import 'cult-ui-vue/styles/loading-carousel.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/loading-carousel.css'
import { LoadingCarousel } from 'cult-ui-vue/loading-carousel'
</script>
<template>
  <LoadingCarousel show-navigation background-tips background-gradient />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/loading-carousel-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./loading-carousel-demo.json
```

`src/cult-ui/examples/loading-carousel.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import LoadingCarouselDemo from './cult-ui/examples/loading-carousel.vue'
</script>

<template>
  <LoadingCarouselDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import LoadingCarouselDemo from '~~/src/cult-ui/examples/loading-carousel.vue'
</script>

<template>
  <LoadingCarouselDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `LoadingCarousel`
- `tips?: Tip[]`
- `className?: string`
- `autoplayInterval?: number`
- `showNavigation?: boolean`
- `showIndicators?: boolean`
- `showProgress?: boolean`
- `aspectRatio?: "video" | "square" | "wide"`
- `textPosition?: "top" | "bottom"`
- `backgroundTips?: boolean`
- `backgroundGradient?: boolean`
- `shuffleTips?: boolean`
- `@tipChange (index: number) => void`
- `#default { tip, index }`
- `#empty`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { LoadingCarousel } from './cult-ui/items/loading-carousel'
</script>
<template>
  <LoadingCarousel show-navigation background-tips background-gradient />
</template>
```

## 组件源码 · `loading-carousel.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export interface Tip {
  text: string
  image: string
  url?: string
}
</script>
<script setup lang="ts">
import { ref, useTemplateRef, computed, onMounted, watch } from 'vue'
import { ChevronLeft, ChevronRight, Pause, Play, ArrowUpRight } from '@lucide/vue'
import { useSlides } from '../shared/slides'
import { landscapes } from '../shared/scenery'
const p = withDefaults(
  defineProps<{
    tips?: Tip[]
    className?: string
    autoplayInterval?: number
    showNavigation?: boolean
    showIndicators?: boolean
    showProgress?: boolean
    aspectRatio?: 'video' | 'square' | 'wide'
    textPosition?: 'top' | 'bottom'
    backgroundTips?: boolean
    backgroundGradient?: boolean
    shuffleTips?: boolean
  }>(),
  {
    autoplayInterval: 4500,
    showIndicators: true,
    showProgress: true,
    aspectRatio: 'video',
    textPosition: 'bottom',
    tips: () =>
      [
        'Use the arrow keys to browse.',
        'Pause the carousel to read a tip.',
        'Make a copy before experimenting.',
        'Add your own photos and links.',
      ].map((text, i) => ({ text, image: landscapes[i]! })),
  },
)
const emit = defineEmits<{ tipChange: [index: number] }>()
const root = useTemplateRef('root')
const shuffled = ref<Tip[]>()
function shuffle() {
  if (!p.shuffleTips) {
    shuffled.value = undefined
    return
  }
  const copy = [...p.tips]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j]!, copy[i]!]
  }
  shuffled.value = copy
}
onMounted(() => {
  shuffle()
  watch([() => p.tips, () => p.shuffleTips], shuffle, { deep: true })
})
const slides = computed(() => shuffled.value ?? p.tips)
const { go, index, step, events, paused, running, reduced } = useSlides(
  root,
  () => slides.value.length,
  () => p.autoplayInterval,
  (i) => emit('tipChange', i),
)
const tip = computed(() => slides.value[index.value])
defineExpose({ go, step, paused })
</script>
<template>
  <div
    ref="root"
    class="cu-tips"
    :class="className"
    :data-overlay="backgroundTips"
    :data-position="textPosition"
    role="region"
    aria-roledescription="carousel"
    aria-label="Tips"
    v-on="events"
  >
    <template v-if="tip">
      <div
        class="cu-tip-image"
        :style="{ aspectRatio: { video: '16 / 9', square: '1', wide: '21 / 9' }[aspectRatio] }"
      >
        <Transition name="cu-photo-fade"
          ><img :key="tip.image" :src="tip.image" alt="" draggable="false"
        /></Transition>
        <div v-if="backgroundGradient || backgroundTips" class="cu-tip-gradient" />
      </div>
      <div class="cu-tips-footer">
        <div class="cu-tips-text" :aria-live="running ? 'off' : 'polite'">
          <slot :tip="tip" :index="index">
            <a v-if="tip.url" :href="tip.url" rel="noreferrer" target="_blank"
              >{{ tip.text }} <ArrowUpRight :size="13" /></a
            ><span v-else>{{ tip.text }}</span>
          </slot>
        </div>
        <div class="cu-tips-controls" v-if="slides.length > 1">
          <button
            v-if="showNavigation"
            type="button"
            class="cu-icon-btn"
            aria-label="Previous tip"
            @click="step(-1)"
          >
            <ChevronLeft :size="16" />
          </button>
          <div class="cu-tip-pips" v-if="showIndicators">
            <button
              v-for="(_, i) in slides"
              :key="i"
              :aria-pressed="i === index"
              :aria-label="'Show tip ' + (i + 1)"
              type="button"
              @click="go(i)"
            />
          </div>
          <button
            v-if="autoplayInterval > 0 && !reduced"
            class="cu-icon-btn"
            :aria-label="paused ? 'Resume rotation' : 'Pause rotation'"
            type="button"
            @click="paused = !paused"
          >
            <component :is="paused ? Play : Pause" :size="14" />
          </button>
          <button
            v-if="showNavigation"
            class="cu-icon-btn"
            type="button"
            aria-label="Next tip"
            @click="step(1)"
          >
            <ChevronRight :size="16" />
          </button>
        </div>
      </div>
      <div
        v-if="showProgress && running"
        class="cu-tip-progress"
        :key="index"
        :style="{ animationDuration: autoplayInterval + 'ms' }"
      />
    </template>
    <slot v-else name="empty" />
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
