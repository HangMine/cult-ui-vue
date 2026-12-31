# Typewriter · Cult UI Vue

Keep the start of a sentence fixed while the ending types and cycles through three phrases.

Install typewriter.json to use the component in your own layout. Choose Include demo (typewriter-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/typewriter/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/typewriter.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/typewriter-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/typewriter.json
```

`src/cult-ui/items/typewriter.ts`

Vite · `src/App.vue`

```ts
import { Typewriter } from './cult-ui/items/typewriter'
```

```vue
<script setup lang="ts">
import { Typewriter } from './cult-ui/items/typewriter'
</script>
<template>
  <Typewriter
    base-text="Make it "
    :texts="['delightful.', 'accessible.', 'yours.']"
    style="font-size: clamp(22px, 4vw, 38px); letter-spacing: -0.04em; font-weight: 580"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { Typewriter } from '~~/src/cult-ui/items/typewriter'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/typewriter`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { Typewriter } from 'cult-ui-vue/typewriter'
import 'cult-ui-vue/styles/typewriter.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/typewriter.css'
import { Typewriter } from 'cult-ui-vue/typewriter'
</script>
<template>
  <Typewriter
    base-text="Make it "
    :texts="['delightful.', 'accessible.', 'yours.']"
    style="font-size: clamp(22px, 4vw, 38px); letter-spacing: -0.04em; font-weight: 580"
  />
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/typewriter-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./typewriter-demo.json
```

`src/cult-ui/examples/typewriter.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import TypewriterDemo from './cult-ui/examples/typewriter.vue'
</script>

<template>
  <TypewriterDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import TypewriterDemo from '~~/src/cult-ui/examples/typewriter.vue'
</script>

<template>
  <TypewriterDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `Typewriter`
- `delay?: number`
- `texts?: string[]`
- `baseText?: string`
- `duration?: number`
- `hold?: number`
- `loop?: boolean`
- `@change (index: number) => void`
- `@complete () => void`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { Typewriter } from './cult-ui/items/typewriter'
</script>
<template>
  <Typewriter
    base-text="Make it "
    :texts="['delightful.', 'accessible.', 'yours.']"
    style="font-size: clamp(22px, 4vw, 38px); letter-spacing: -0.04em; font-weight: 580"
  />
</template>
```

## Component source · `typewriter.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { ref, computed, useTemplateRef, watch } from 'vue'
import { useFrame, useReducedMotion } from '../shared/motion'
import { splitGraphemes } from '../shared/text'
const p = withDefaults(
  defineProps<{
    delay?: number
    texts?: string[]
    baseText?: string
    duration?: number
    hold?: number
    loop?: boolean
  }>(),
  { delay: 0, texts: () => [], baseText: '', duration: 1, hold: 1, loop: true },
)
const emit = defineEmits<{ change: [index: number]; complete: [] }>()
const base = computed(() => splitGraphemes(p.baseText)),
  phrases = computed(() => p.texts.map(splitGraphemes))
const root = useTemplateRef('root'),
  reduced = useReducedMotion(),
  finished = ref(false),
  index = ref(0)
const content = ref('')
let elapsed = 0
watch([base, phrases, () => p.delay], () => {
  finished.value = false
  elapsed = 0
  index.value = 0
  content.value = ''
})
function complete() {
  if (!finished.value) {
    finished.value = true
    emit('complete')
  }
}
function draw(_t: number, delta: number) {
  if (finished.value || reduced.value) return
  elapsed += delta / 1000
  const t = elapsed - p.delay,
    duration = Math.max(0.04, p.duration)
  if (t < 0) return
  const pre = base.value.length ? duration : 0
  if (t < pre) {
    content.value = base.value.slice(0, Math.round((base.value.length * t) / duration)).join('')
    return
  }
  if (!phrases.value.length) {
    content.value = p.baseText
    complete()
    return
  }
  const span = duration * 2 + Math.max(0, p.hold),
    round = Math.floor((t - pre) / span),
    time = (t - pre) % span
  const next = round % phrases.value.length
  if (next !== index.value) {
    index.value = next
    emit('change', next)
  }
  const done = !p.loop && round >= phrases.value.length - 1 && time >= duration
  const chars = phrases.value[next] ?? []
  const ratio = done ? 1 : Math.min(1, time / duration, (span - time) / duration)
  content.value = p.baseText + chars.slice(0, Math.round(chars.length * ratio)).join('')
  if (done) complete()
}
useFrame(root, draw, () => !finished.value)
</script>
<template>
  <span ref="root" class="cu-typewriter"
    ><span class="cu-sr-only">{{ baseText }}{{ p.texts[index] }}</span
    ><span aria-hidden="true">{{ reduced ? baseText + (p.texts[0] || '') : content }}</span
    ><i class="cu-cursor" aria-hidden="true"
  /></span>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
