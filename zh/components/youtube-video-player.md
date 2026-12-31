# YouTube Video Player · Cult UI Vue

展开本地视频预览，也可以输入 YouTube 链接或视频 ID 按需播放。

只需要组件时安装 youtube-video-player.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（youtube-video-player-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/youtube-video-player/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/youtube-video-player.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/youtube-video-player-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/youtube-video-player.json
```

`src/cult-ui/items/youtube-video-player.ts`

Vite · `src/App.vue`

```ts
import { YouTubePlayer } from './cult-ui/items/youtube-video-player'
```

```vue
<script setup lang="ts">
import { YouTubePlayer } from './cult-ui/items/youtube-video-player'
import { ref } from 'vue'

const id = ref('')
</script>

<template>
  <input v-model.trim="id" placeholder="YouTube video ID" />
  <YouTubePlayer v-if="id" :video-id="id" title="Video" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { YouTubePlayer } from '~~/src/cult-ui/items/youtube-video-player'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/youtube-video-player`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { YouTubePlayer } from 'cult-ui-vue/youtube-video-player'
import 'cult-ui-vue/styles/youtube-video-player.css'
```

```vue
<script setup lang="ts">
import { YouTubePlayer } from 'cult-ui-vue/youtube-video-player'
import 'cult-ui-vue/styles/youtube-video-player.css'
import { ref } from 'vue'

const id = ref('')
</script>

<template>
  <input v-model.trim="id" placeholder="YouTube video ID" />
  <YouTubePlayer v-if="id" :video-id="id" title="Video" />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/youtube-video-player-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./youtube-video-player-demo.json
```

`src/cult-ui/examples/youtube-video-player.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import YouTubePlayerDemo from './cult-ui/examples/youtube-video-player.vue'
</script>

<template>
  <YouTubePlayerDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import YouTubePlayerDemo from '~~/src/cult-ui/examples/youtube-video-player.vue'
</script>

<template>
  <YouTubePlayerDemo />
</template>
```

示例引用本地素材。使用含示例的 JSON 一起导入。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `YouTubePlayer`
- `videoId: string`（必填）
- `title?: string`
- `defaultExpanded?: boolean`
- `customThumbnail?: string`
- `className?: string`
- `containerClassName?: string`
- `expandedClassName?: string`
- `thumbnailClassName?: string`
- `thumbnailImageClassName?: string`
- `playButtonClassName?: string`
- `playIconClassName?: string`
- `titleClassName?: string`
- `controlsClassName?: string`
- `expandButtonClassName?: string`
- `backdropClassName?: string`
- `playerClassName?: string`
- `@play (id: string) => void`
- `@expandChange (expanded: boolean) => void`
- `@invalidId (id: string) => void`
- `#player { videoId, url, expanded }`

### `YouTubePlayerControls`
- `playing?: boolean`
- `isHovered?: boolean`
- `expanded?: boolean`
- `videoId?: string`
- `controlsClassName?: string`
- `expandButtonClassName?: string`
- `@toggleExpand (...args: any[]) => void`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import './cult-ui/styles/lens.css'
import './cult-ui/styles/steps.css'

import { YouTubePlayer } from './cult-ui/items/youtube-video-player'
import { ref } from 'vue'
import { twilight, twilightPoster } from './cult-ui/demo/demo-media'
const id = ref(''),
  input = ref(''),
  invalid = ref(false)
function setVideo() {
  invalid.value = false
  id.value = input.value.trim()
}
</script>
<template>
  <div style="width: min(100%, 530px); display: grid; gap: 14px">
    <YouTubePlayer
      :video-id="id"
      :title="id ? 'YouTube' : 'Twilight · Local preview'"
      :custom-thumbnail="twilightPoster"
      @invalid-id="invalid = true"
    >
      <template v-if="!id" #player
        ><video :src="twilight" autoplay muted playsinline loop controls
      /></template>
    </YouTubePlayer>
    <form class="cu-inline" @submit.prevent="setVideo">
      <input
        class="cu-flow-input"
        v-model="input"
        placeholder="YouTube URL or ID"
        aria-label="YouTube URL or ID"
        style="flex: 1; min-width: 0"
      />
      <button class="cu-action">Apply</button>
    </form>
    <small v-if="invalid" role="alert">Check the video URL or ID.</small>
  </div>
</template>
```

## 组件源码 · `youtube-video-player.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export { YouTubePlayerControls } from '../shared/video-controls'
</script>
<script setup lang="ts">
import { computed, ref, watch, onMounted, onBeforeUnmount, useTemplateRef, nextTick } from 'vue'
import { Play } from '@lucide/vue'
import { youtubeId } from '../shared/video'
import { YouTubePlayerControls } from '../shared/video-controls'
const p = withDefaults(
  defineProps<{
    videoId: string
    title?: string
    defaultExpanded?: boolean
    customThumbnail?: string
    className?: string
    containerClassName?: string
    expandedClassName?: string
    thumbnailClassName?: string
    thumbnailImageClassName?: string
    playButtonClassName?: string
    playIconClassName?: string
    titleClassName?: string
    controlsClassName?: string
    expandButtonClassName?: string
    backdropClassName?: string
    playerClassName?: string
  }>(),
  { title: 'YouTube video' },
)
const emit = defineEmits<{
  play: [id: string]
  expandChange: [expanded: boolean]
  invalidId: [id: string]
}>()
const container = useTemplateRef('container'),
  expanded = ref(false),
  playing = ref(false),
  hovered = ref(false)
const id = computed(() => youtubeId(p.videoId))
const poster = computed(
  () => p.customThumbnail || (id.value ? 'https://i.ytimg.com/vi/' + id.value + '/hqdefault.jpg' : ''),
)
const url = computed(() =>
  id.value
    ? 'https://www.youtube-nocookie.com/embed/' + id.value + '?autoplay=1&rel=0&playsinline=1'
    : '',
)
watch(
  () => p.videoId,
  () => (playing.value = false),
)
function play() {
  if (!id.value && p.videoId) {
    emit('invalidId', p.videoId)
    return
  }
  playing.value = true
  emit('play', id.value)
}
async function toggle() {
  const el = container.value
  if (!el) return
  const old = document.activeElement
  if (el.open) el.close()
  if (!expanded.value) el.showModal()
  else el.show()
  expanded.value = !expanded.value
  emit('expandChange', expanded.value)
  await nextTick()
  if (old instanceof HTMLElement && el.contains(old)) old.focus({ preventScroll: true })
}
function outside(e: MouseEvent) {
  if (!expanded.value || e.target !== container.value || !container.value) return
  const b = container.value.getBoundingClientRect()
  if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
    void toggle()
}
onMounted(() => {
  if (p.defaultExpanded) void toggle()
})
onBeforeUnmount(() => {
  if (expanded.value) container.value?.close()
})
defineExpose({ play, toggle, expanded, playing })
</script>
<template>
  <div class="cu-youtube" :class="className">
    <dialog
      open
      ref="container"
      class="cu-youtube-dialog"
      :aria-label="title"
      :class="[containerClassName, expanded && expandedClassName, expanded && backdropClassName]"
      @cancel.prevent="toggle"
      @mousedown="outside"
      @pointerenter="hovered = true"
      @pointerleave="hovered = false"
    >
      <button
        v-if="!playing"
        type="button"
        class="cu-youtube-thumb"
        :class="thumbnailClassName"
        :aria-label="'Play ' + title"
        @click="play"
      >
        <img v-if="poster" :src="poster" alt="" :class="thumbnailImageClassName" />
        <span class="cu-youtube-play" :class="playButtonClassName"
          ><Play :class="playIconClassName" :size="23" fill="currentColor"
        /></span>
        <strong :class="titleClassName">{{ title }}</strong>
      </button>
      <slot v-else name="player" :video-id="id" :url="url" :expanded="expanded">
        <iframe
          v-if="url"
          :title="title"
          :src="url"
          :class="playerClassName"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowfullscreen
          referrerpolicy="strict-origin-when-cross-origin"
        />
        <span v-else role="status">Invalid video ID</span>
      </slot>
      <YouTubePlayerControls
        :video-id="id"
        :is-hovered="hovered"
        :expanded="expanded"
        :playing="playing"
        :controls-class-name="controlsClassName"
        :expand-button-class-name="expandButtonClassName"
        @toggle-expand="toggle"
      />
    </dialog>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
