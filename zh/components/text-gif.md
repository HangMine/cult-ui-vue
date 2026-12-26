# Text Gif · Cult UI Vue

把动态 SVG 渐变裁切进大号文字，让颜色在字形内部流动。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/text-gif/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/text-gif.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/text-gif-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/text-gif.json
```

`src/cult-ui/items/text-gif.ts`

Vite · `src/App.vue`

```ts
import { TextGif } from './cult-ui/items/text-gif'
```

Nuxt 4 · `app/app.vue`

```ts
import { TextGif } from '~~/src/cult-ui/items/text-gif'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/text-gif`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { TextGif } from 'cult-ui-vue/text-gif'
import 'cult-ui-vue/styles/text-gif.css'
```

### 含示例的源码

`Vue ^3.5.22` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/text-gif-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./text-gif-demo.json
```

`src/cult-ui/examples/text-gif.vue`

## API

### `TextGif`
- `gifUrl: string`（必填）
- `text: string`（必填）
- `size?: Size`
- `weight?: Weight`
- `font?: "default" | "mono" | "serif"`
- `className?: string`
- `fallbackColor?: string`
- `transitionDuration?: number`
- `@error () => void`
- `@load () => void`

## 示例代码

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import { TextGif } from 'cult-ui-vue'
import { computed, ref, onMounted } from 'vue'
import { usePreferredReducedMotion } from '@vueuse/core'
const motion = usePreferredReducedMotion()
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})
const texture = computed(() => {
  const shift =
    !mounted.value || motion.value === 'reduce'
      ? ''
      : '<animateTransform attributeName="gradientTransform" type="translate" values="-1 0;0 0;1 0" dur="4s" repeatCount="indefinite"/>'
  return (
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient spreadMethod="repeat" x2=".55" y2=".25" id="g"><stop stop-color="#1b47d9"/><stop offset=".23" stop-color="#38d6bf"/><stop offset=".48" stop-color="#a941cc"/><stop offset=".69" stop-color="#fd5f66"/><stop offset="1" stop-color="#1b47d9"/>${shift}</linearGradient></defs><rect width="300" height="110" fill="url(#g)"/></svg>`,
    )
  )
})
</script>
<template>
  <TextGif :gif-url="texture" text="WAVE" size="xxl" weight="black" />
</template>
```

## 组件源码 · `text-gif.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { ref, watch, onMounted, useTemplateRef, computed } from 'vue'
import { type Size, type Weight } from '../shared/headings'
const p = withDefaults(
  defineProps<{
    gifUrl: string
    text: string
    size?: Size
    weight?: Weight
    font?: 'default' | 'mono' | 'serif'
    className?: string
    fallbackColor?: string
    transitionDuration?: number
  }>(),
  {
    fallbackColor: 'currentColor',
    transitionDuration: 300,
    size: 'default',
    weight: 'bold',
    font: 'default',
  },
)
const loaded = ref(false),
  image = useTemplateRef('image')
const emit = defineEmits<{ load: []; error: [] }>()
watch(
  () => p.gifUrl,
  () => (loaded.value = false),
)
const style = computed(() => ({
  backgroundImage: loaded.value ? 'url(' + JSON.stringify(p.gifUrl) + ')' : 'none',
  color: loaded.value ? 'transparent' : p.fallbackColor,
  transitionDuration: p.transitionDuration + 'ms',
}))
function show() {
  if (!loaded.value) {
    loaded.value = true
    emit('load')
  }
}
onMounted(() => {
  if (image.value?.complete && image.value.naturalWidth) show()
})
function fail() {
  loaded.value = false
  emit('error')
}
</script>
<template>
  <span class="cu-gif-wrap"
    ><img
      v-if="gifUrl"
      ref="image"
      :key="gifUrl"
      :src="gifUrl"
      width="1"
      height="1"
      alt=""
      aria-hidden="true"
      @load="show"
      @error="fail"
    /><span
      :class="['cu-text-gif', 'cu-text-' + size, 'cu-weight-' + weight, 'cu-type-' + font, className]"
      :style="style"
      >{{ text }}</span
    ></span
  >
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
