# YouTube Video Player · Cult UI Vue

Expand a local video preview or enter a YouTube URL or ID to try playback on demand.

Install youtube-video-player.json to use the component in your own layout. Choose Include demo (youtube-video-player-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/youtube-video-player/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/youtube-video-player.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/youtube-video-player-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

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

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/youtube-video-player`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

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

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/youtube-video-player-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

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

The example uses local assets. Install the demo JSON to include them.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `YouTubePlayer`
- `videoId: string` (required)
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

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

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

## Component source · `youtube-video-player.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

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

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
