# Bg Media Hero · Cult UI Vue

Overlay a caption on a looping local video and use the playback control to pause it.

Install bg-media.json to use the component in your own layout. Choose Include demo (bg-media-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/bg-media/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/bg-media.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/bg-media-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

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

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/bg-media`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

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

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-media-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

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

The example uses local assets. Install the demo JSON to include them.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `BackgroundMedia`
- `src: string` (required)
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

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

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

## Component source · `bg-media.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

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

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
