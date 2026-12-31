# Feature Carousel · Cult UI Vue

浏览四步产品导览，暂停自动轮播，查看两张截图间的切换效果。

只需要组件时安装 feature-carousel.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（feature-carousel-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/feature-carousel/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/feature-carousel.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/feature-carousel-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/feature-carousel.json
```

`src/cult-ui/items/feature-carousel.ts`

Vite · `src/App.vue`

```ts
import { FeatureCarousel } from './cult-ui/items/feature-carousel'
```

```vue
<script setup lang="ts">
import { FeatureCarousel } from './cult-ui/items/feature-carousel'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
const slides = {
  step1light1: image, step1light2: image, step2light1: image,
  step2light2: image, step3light: image, step4light: image,
  alt: 'Mint circle',
}
</script>

<template>
  <FeatureCarousel title="Gallery" description="A quick tour" :image="slides" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { FeatureCarousel } from '~~/src/cult-ui/items/feature-carousel'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/feature-carousel`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { FeatureCarousel } from 'cult-ui-vue/feature-carousel'
import 'cult-ui-vue/styles/feature-carousel.css'
```

```vue
<script setup lang="ts">
import { FeatureCarousel } from 'cult-ui-vue/feature-carousel'
import 'cult-ui-vue/styles/feature-carousel.css'
const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)
const slides = {
  step1light1: image, step1light2: image, step2light1: image,
  step2light2: image, step3light: image, step4light: image,
  alt: 'Mint circle',
}
</script>

<template>
  <FeatureCarousel title="Gallery" description="A quick tour" :image="slides" />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/feature-carousel-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./feature-carousel-demo.json
```

`src/cult-ui/examples/feature-carousel.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import FeatureCarouselDemo from './cult-ui/examples/feature-carousel.vue'
</script>

<template>
  <FeatureCarouselDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import FeatureCarouselDemo from '~~/src/cult-ui/examples/feature-carousel.vue'
</script>

<template>
  <FeatureCarouselDemo />
</template>
```

示例引用本地素材。使用含示例的 JSON 一起导入。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `FeatureCarousel`
- `title: string`（必填）
- `description: string`（必填）
- `image: FeatureImageSet`（必填）
- `bgClass?: string`
- `step1img1Class?: string`
- `step1img2Class?: string`
- `step2img1Class?: string`
- `step2img2Class?: string`
- `step3imgClass?: string`
- `step4imgClass?: string`
- `steps?: FeatureStep[]`
- `interval?: number`
- `autoPlay?: boolean`
- `@change (step: number) => void`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { FeatureCarousel } from './cult-ui/items/feature-carousel'
import { featureImages } from './cult-ui/demo/feature-images'
const steps = [
  {
    name: 'Capture',
    title: 'Signal & motion.',
    description: 'Explore the collection in Vue 3.',
  },
  {
    name: 'Compose',
    title: 'Make it your own',
    description: 'Pick a region and place it on a globe.',
  },
  {
    name: 'Connect',
    title: 'Around the world.',
    description: 'Drag the planet to follow connections across six cities.',
  },
  {
    name: 'Polish',
    title: 'Light & form.',
    description: 'Set the glow, then try the loading and success states.',
  },
]
</script>
<template>
  <FeatureCarousel
    title="From prototype to product"
    description="A tour of the component collection"
    :interval="6000"
    :steps="steps"
    :image="featureImages"
  />
</template>
```

## 组件源码 · `feature-carousel.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export interface FeatureImageSet {
  step1light1: string
  step1light2: string
  step2light1: string
  step2light2: string
  step3light: string
  step4light: string
  step1dark1?: string
  step1dark2?: string
  step2dark1?: string
  step2dark2?: string
  step3dark?: string
  step4dark?: string
  alt: string
}
export interface FeatureStep {
  name: string
  title: string
  description: string
}
</script>
<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { Check, Play, Pause } from '@lucide/vue'
import { useSlides } from '../shared/slides'
const props = withDefaults(
  defineProps<{
    title: string
    description: string
    image: FeatureImageSet
    bgClass?: string
    step1img1Class?: string
    step1img2Class?: string
    step2img1Class?: string
    step2img2Class?: string
    step3imgClass?: string
    step4imgClass?: string
    steps?: FeatureStep[]
    interval?: number
    autoPlay?: boolean
  }>(),
  { interval: 3000, autoPlay: true },
)
const emit = defineEmits<{ change: [step: number] }>()
const root = ref<HTMLElement | null>(null)
const { index, paused, running, reduced, go, step, events } = useSlides(
  root,
  () => 4,
  () => (props.autoPlay ? props.interval : 0),
  (i) => emit('change', i),
)
const slides = computed(() => {
  const p = props.image
  return [
    [
      [p.step1light1, p.step1dark1, props.step1img1Class],
      [p.step1light2, p.step1dark2, props.step1img2Class],
    ],
    [
      [p.step2light1, p.step2dark1, props.step2img1Class],
      [p.step2light2, p.step2dark2, props.step2img2Class],
    ],
    [[p.step3light, p.step3dark, props.step3imgClass]],
    [[p.step4light, p.step4dark, props.step4imgClass]],
  ]
})
function highlight(e: PointerEvent) {
  if (!root.value || e.pointerType !== 'mouse' || reduced.value) return
  const rect = root.value.getBoundingClientRect()
  root.value.style.setProperty('--spot-x', e.clientX - rect.left + 'px')
  root.value.style.setProperty('--spot-y', e.clientY - rect.top + 'px')
}
function navigate(e: KeyboardEvent) {
  if (e.key === 'Home') go(0)
  else if (e.key === 'End') go(3)
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') events.keydown(e)
  else return
  e.preventDefault()
  nextTick(() =>
    root.value?.querySelector<HTMLButtonElement>('[aria-current=step]')?.focus({ preventScroll: true }),
  )
}
defineExpose({ go, step, index, paused })
</script>
<template>
  <section
    ref="root"
    :class="['cu-feature-cycle', bgClass]"
    :aria-label="title"
    aria-roledescription="carousel"
    :data-step="index + 1"
    @pointermove="highlight"
    v-on="{ ...events, keydown: navigate }"
  >
    <div class="cu-feature-caption" :aria-live="running ? 'off' : 'polite'">
      <header :key="index">
        <h2>{{ steps?.[index]?.title ?? title }}</h2>
        <p>{{ steps?.[index]?.description ?? description }}</p>
      </header>
      <button
        v-if="autoPlay && interval > 0 && !reduced"
        type="button"
        :aria-label="paused ? 'Play slides' : 'Pause slides'"
        @click="paused = !paused"
      >
        <component :is="paused ? Play : Pause" :size="15" />
      </button>
    </div>
    <Transition name="cu-step" mode="out-in">
      <div :key="index" class="cu-feature-pictures" :data-layout="index + 1">
        <slot :name="'step' + (index + 1)" :index="index" :images="slides[index]">
          <div
            v-for="([light, dark, classes], i) in slides[index]"
            :key="i"
            :class="['cu-step-image', classes]"
          >
            <img
              :class="{ 'cu-step-light': dark }"
              :alt="i === 0 ? image.alt : ''"
              :src="light"
              draggable="false"
            />
            <img
              v-if="dark"
              class="cu-step-dark"
              :alt="i === 0 ? image.alt : ''"
              :src="dark"
              draggable="false"
            />
          </div>
        </slot>
      </div>
    </Transition>
    <nav aria-label="Steps">
      <button
        v-for="i in 4"
        :key="i"
        type="button"
        :aria-current="index === i - 1 ? 'step' : undefined"
        @click="go(i - 1)"
      >
        <i aria-hidden="true"
          ><Check v-if="i - 1 < index" :size="13" /><template v-else>{{ i }}</template></i
        >
        <span>{{ steps?.[i - 1]?.name ?? 'Step ' + i }}</span>
      </button>
    </nav>
  </section>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
