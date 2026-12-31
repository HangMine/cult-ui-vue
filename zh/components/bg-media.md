# Bg Media Hero · Cult UI Vue

在循环播放的本地视频上叠加文字，使用播放控件暂停或继续观看。

只需要组件时安装 bg-media.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（bg-media-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/bg-media/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/bg-media.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/bg-media-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-media.json
```

`src/cult-ui/items/bg-media.ts`

Vite · `src/App.vue`

```ts
import { BackgroundMedia } from './cult-ui/items/bg-media'
```

```vue
<script setup lang="ts">
import { BackgroundMedia } from './cult-ui/items/bg-media'
import { ref, onBeforeUnmount } from 'vue'

const src = ref('')
function select(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  URL.revokeObjectURL(src.value)
  src.value = URL.createObjectURL(file)
}
onBeforeUnmount(() => URL.revokeObjectURL(src.value))
</script>

<template>
  <input type="file" accept="video/*" @change="select" />
  <BackgroundMedia v-if="src" type="video" :src="src" loop />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { BackgroundMedia } from '~~/src/cult-ui/items/bg-media'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/bg-media`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { BackgroundMedia } from 'cult-ui-vue/bg-media'
import 'cult-ui-vue/styles/bg-media.css'
```

```vue
<script setup lang="ts">
import { BackgroundMedia } from 'cult-ui-vue/bg-media'
import 'cult-ui-vue/styles/bg-media.css'
import { ref, onBeforeUnmount } from 'vue'

const src = ref('')
function select(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  URL.revokeObjectURL(src.value)
  src.value = URL.createObjectURL(file)
}
onBeforeUnmount(() => URL.revokeObjectURL(src.value))
</script>

<template>
  <input type="file" accept="video/*" @change="select" />
  <BackgroundMedia v-if="src" type="video" :src="src" loop />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-media-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./bg-media-demo.json
```

`src/cult-ui/examples/bg-media.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import BackgroundMediaDemo from './cult-ui/examples/bg-media.vue'
</script>

<template>
  <BackgroundMediaDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import BackgroundMediaDemo from '~~/src/cult-ui/examples/bg-media.vue'
</script>

<template>
  <BackgroundMediaDemo />
</template>
```

示例引用本地素材。使用含示例的 JSON 一起导入。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `BackgroundMedia`
- `src: string`（必填）
- `variant?: "none" | "dark" | "light"`
- `type?: "image" | "video"`
- `alt?: string`
- `poster?: string`
- `loop?: boolean`
- `autoPlay?: boolean`
- `@ended () => void`
- `@error (reason: unknown) => void`
- `@pause () => void`
- `@play () => void`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { BackgroundMedia } from './cult-ui/items/bg-media'
import { twilight, twilightPoster } from './cult-ui/demo/demo-media'
</script>
<template>
  <BackgroundMedia
    type="video"
    variant="dark"
    :src="twilight"
    :poster="twilightPoster"
    loop
    style="min-height: 300px; height: auto; aspect-ratio: 16/9"
    ><div style="padding: 8%; text-align: left; color: white">
      <small style="letter-spacing: 0.15em">FIELD NOTES · 01</small>
      <h2
        style="
          font-size: clamp(36px, 5vw, 74px);
          letter-spacing: -0.05em;
          line-height: 1.1;
          margin: 8px 0;
        "
      >
        After dusk.
      </h2>
    </div></BackgroundMedia
  >
</template>
```

## 组件源码 · `bg-media.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { Pause, Play } from '@lucide/vue'
import { useReducedMotion, useVisible } from '../shared/motion'
const props = withDefaults(
  defineProps<{
    variant?: 'light' | 'dark' | 'none'
    type?: 'image' | 'video'
    src: string
    alt?: string
    poster?: string
    loop?: boolean
    autoPlay?: boolean
  }>(),
  { variant: 'light', type: 'image', alt: '', loop: false, autoPlay: true },
)
const emit = defineEmits<{ play: []; pause: []; ended: []; error: [reason: unknown] }>()
const root = ref<HTMLElement | null>(null),
  video = ref<HTMLVideoElement | null>(null)
const visible = useVisible(root),
  reduced = useReducedMotion()
const playing = ref(false),
  choice = ref<boolean>()
watch(
  () => [props.src, props.type],
  () => {
    choice.value = undefined
    playing.value = false
  },
)
watch(reduced, (stop) => {
  if (stop) choice.value = false
})
watch(
  [video, visible, reduced, choice, () => props.autoPlay, () => props.src],
  async ([el, show, reduce, manual, auto], _, cleanup) => {
    if (!el) return
    let current = true
    cleanup(() => {
      current = false
    })
    if (!show || !(manual ?? (auto && !reduce))) {
      el.pause()
      return
    }
    await nextTick()
    if (!current) return
    try {
      el.muted = true
      await el.play()
    } catch (e) {
      if (current) {
        playing.value = false
        emit('error', e)
      }
    }
  },
  { flush: 'post' },
)
async function toggle() {
  const el = video.value
  if (!el) return
  if (!el.paused) {
    choice.value = false
    el.pause()
    return
  }
  if (choice.value)
    try {
      await el.play()
    } catch (e) {
      emit('error', e)
    }
  else choice.value = true
}
defineExpose({ video, toggle })
function onPlay() {
  playing.value = true
  emit('play')
}
function onPause() {
  playing.value = false
  emit('pause')
}
function onEnded() {
  choice.value = false
  playing.value = false
  emit('ended')
}
</script>
<template>
  <div ref="root" class="cu-media-backdrop" :data-overlay="variant">
    <video
      v-if="type === 'video'"
      ref="video"
      muted
      playsinline
      :loop="loop"
      :src="src"
      :poster="poster"
      aria-hidden="true"
      preload="metadata"
      @play="onPlay"
      @pause="onPause"
      @ended="onEnded"
      @error="emit('error', $event)"
    />
    <img v-else :src="src" :alt="alt" loading="eager" @error="emit('error', $event)" />
    <div v-if="$slots.default" class="cu-media-content"><slot /></div>
    <button
      v-if="type === 'video'"
      class="cu-media-toggle"
      type="button"
      :aria-label="playing ? 'Pause video' : 'Play video'"
      @click="toggle"
    >
      <component :is="playing ? Pause : Play" :size="14" />{{ playing ? 'Pause' : 'Play' }}
    </button>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
