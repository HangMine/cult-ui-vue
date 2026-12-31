# Intro Disclosure · Cult UI Vue

Open a guided tour of new features and move through its steps in a dialog.

Install intro-disclosure.json to use the component in your own layout. Choose Include demo (intro-disclosure-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/intro-disclosure/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/intro-disclosure.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/intro-disclosure-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/intro-disclosure.json
```

`src/cult-ui/items/intro-disclosure.ts`

Vite · `src/App.vue`

```ts
import { IntroDisclosure } from './cult-ui/items/intro-disclosure'
```

```vue
<script setup lang="ts">
import { IntroDisclosure } from './cult-ui/items/intro-disclosure'
import { ref } from 'vue'

const open = ref(false)
const steps = [{
  title: 'Search', short_description: 'Discover',
  full_description: 'Find components by name.',
}]
</script>

<template>
  <button @click="open = true">Tour</button>
  <IntroDisclosure v-model:open="open" :steps="steps" feature-id="search-tour" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { IntroDisclosure } from '~~/src/cult-ui/items/intro-disclosure'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/intro-disclosure`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { IntroDisclosure } from 'cult-ui-vue/intro-disclosure'
import 'cult-ui-vue/styles/intro-disclosure.css'
```

```vue
<script setup lang="ts">
import { IntroDisclosure } from 'cult-ui-vue/intro-disclosure'
import 'cult-ui-vue/styles/intro-disclosure.css'
import { ref } from 'vue'

const open = ref(false)
const steps = [{
  title: 'Search', short_description: 'Discover',
  full_description: 'Find components by name.',
}]
</script>

<template>
  <button @click="open = true">Tour</button>
  <IntroDisclosure v-model:open="open" :steps="steps" feature-id="search-tour" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@vueuse/core@^15.1.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/intro-disclosure-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./intro-disclosure-demo.json
```

`src/cult-ui/examples/intro-disclosure.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import IntroDisclosureDemo from './cult-ui/examples/intro-disclosure.vue'
</script>

<template>
  <IntroDisclosureDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import IntroDisclosureDemo from '~~/src/cult-ui/examples/intro-disclosure.vue'
</script>

<template>
  <IntroDisclosureDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `IntroDisclosure`
- `steps: IntroStep[]` (required)
- `featureId: string` (required)
- `open?: boolean`
- `modelValue?: boolean`
- `setOpen?: ((open: boolean) => void)`
- `showProgressBar?: boolean`
- `forceVariant?: "desktop" | "mobile"`
- `@update:modelValue (v: boolean) => void`
- `@update:open (v: boolean) => void`
- `@complete () => void`
- `@skip () => void`
- `@stepChange (n: number) => void`
- `#preview { step, index }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { IntroDisclosure } from './cult-ui/items/intro-disclosure'
import { ref, useTemplateRef } from 'vue'
import { Sparkles, Search, Bookmark, FileCode } from '@lucide/vue'
const intro = useTemplateRef('intro'),
  open = ref(false)
const icons = [Search, Bookmark, FileCode],
  colors = ['#c3cdf9', '#ffc39e', '#b1f4d5']
const steps = [
  {
    title: 'Find a component',
    short_description: 'Discover',
    full_description: 'Search by name, category, or exported component.',
  },
  {
    title: 'Make a shortlist',
    short_description: 'Save',
    full_description: 'Bookmark components to keep them in your local collection.',
  },
  {
    title: 'Open the code',
    short_description: 'Build',
    full_description: 'Copy a Vue example or inspect its source.',
  },
]
</script>
<template>
  <button class="cu-action" @click="intro?.showFeature()"><Sparkles :size="16" />What's new?</button>
  <IntroDisclosure ref="intro" v-model:open="open" :steps="steps" feature-id="studio-intro">
    <template #preview="{ index }"
      ><div
        :style="{
          display: 'grid',
          placeItems: 'center',
          height: '155px',
          borderRadius: '15px',
          background: colors[index],
          color: '#262432',
        }"
      >
        <component :is="icons[index]" :size="62" :stroke-width="1.4" /></div
    ></template>
  </IntroDisclosure>
</template>
```

## Component source · `intro-disclosure.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { computed, ref, onMounted, watch, watchEffect } from 'vue'
import { useMediaQuery } from '@vueuse/core'
import {
  DialogRoot,
  DialogPortal,
  DialogOverlay,
  DialogContent as Content,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from 'reka-ui'
import { ChevronLeft, Check, X } from '@lucide/vue'
import { useControllable } from '../shared/model'
import { withNativeAttrs } from '../shared/native-attrs'
const DialogContent = withNativeAttrs('div', Content)
export interface IntroStep {
  title: string
  short_description: string
  full_description: string
  action?: { label: string; onClick?: () => void; href?: string }
  media?: { type: 'image' | 'video'; src: string; alt?: string }
}
const props = withDefaults(
  defineProps<{
    steps: IntroStep[]
    featureId: string
    open?: boolean
    modelValue?: boolean
    setOpen?: (open: boolean) => void
    showProgressBar?: boolean
    forceVariant?: 'mobile' | 'desktop'
  }>(),
  { open: undefined, modelValue: undefined, showProgressBar: true },
)
const emit = defineEmits<{
  'update:open': [v: boolean]
  'update:modelValue': [v: boolean]
  complete: []
  skip: []
  stepChange: [n: number]
}>()
const mobile = useMediaQuery('(max-width:700px)')
const variant = computed(() => props.forceVariant ?? (mobile.value ? 'mobile' : 'desktop'))
const storageKey = computed(() => 'feature_' + props.featureId + '_' + variant.value)
const hidden = ref(false),
  index = ref(0),
  done = ref<number[]>([]),
  direction = ref(1)
const open = useControllable(
  () => props.open ?? props.modelValue,
  false,
  (v) => {
    props.setOpen?.(v)
    emit('update:open', v)
    emit('update:modelValue', v)
  },
)
const current = computed(() => props.steps[index.value])
function load() {
  try {
    hidden.value = localStorage.getItem(storageKey.value) === 'false'
  } catch {
    hidden.value = false
  }
}
onMounted(() => watch(storageKey, load, { immediate: true }))
function hideFeature() {
  try {
    localStorage.setItem(storageKey.value, 'false')
  } catch {
    /* Persistence is optional. */
  }
  hidden.value = true
  open.value = false
}
function showFeature() {
  try {
    localStorage.removeItem(storageKey.value)
  } catch {
    /* Optional. */
  }
  hidden.value = false
  open.value = true
}
function go(n: number) {
  if (n < 0 || n >= props.steps.length) return
  direction.value = n >= index.value ? 1 : -1
  index.value = n
  emit('stepChange', n)
}
function next() {
  if (!done.value.includes(index.value)) done.value.push(index.value)
  if (index.value + 1 < props.steps.length) go(index.value + 1)
  else {
    open.value = false
    emit('complete')
  }
}
function skip() {
  emit('skip')
  open.value = false
}
watch(
  () => props.featureId,
  () => {
    index.value = 0
    done.value = []
  },
)
watch(
  () => props.steps.length,
  (n) => {
    if (index.value >= n) index.value = 0
  },
)
let sx = 0,
  sy = 0
function start(e: TouchEvent) {
  const touch = e.touches[0]
  if (!touch) return
  sx = touch.clientX
  sy = touch.clientY
}
function end(e: TouchEvent) {
  const touch = e.changedTouches[0]
  if (!touch) return
  const dx = touch.clientX - sx,
    dy = touch.clientY - sy
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6) go(index.value + (dx > 0 ? -1 : 1))
}
defineExpose({ hideFeature, showFeature, go, next })
</script>
<template>
  <DialogRoot :open="open && !hidden && !!current" @update:open="(v) => (v ? (open = true) : skip())">
    <DialogPortal>
      <DialogOverlay class="cu-screen-overlay" />
      <DialogContent
        v-if="current"
        class="cu-intro"
        :data-variant="variant"
        @touchstart.passive="start"
        @touchend.passive="end"
      >
        <DialogClose class="cu-icon-btn cu-intro-close" aria-label="Close"
          ><X :size="16"
        /></DialogClose>
        <div class="cu-intro-tabs">
          <button
            v-for="(item, i) of steps"
            :key="i"
            type="button"
            :aria-current="index === i ? 'step' : undefined"
            @click="go(i)"
          >
            <span
              ><Check v-if="done.includes(i)" :size="13" /><template v-else>{{ i + 1 }}</template></span
            ><b>{{ item.short_description }}</b>
          </button>
        </div>
        <div class="cu-intro-main">
          <div :key="index" class="cu-intro-slide" :style="{ '--step-from': direction * 24 + 'px' }">
            <slot name="preview" :step="current" :index="index">
              <img
                v-if="current.media?.type === 'image'"
                :src="current.media.src"
                :alt="current.media.alt || ''"
              />
              <video
                v-if="current.media?.type === 'video'"
                :src="current.media.src"
                preload="metadata"
                controls
                playsinline
              />
            </slot>
            <DialogTitle class="cu-drawer-title">{{ current.title }}</DialogTitle>
            <DialogDescription class="cu-card-description">{{
              current.full_description
            }}</DialogDescription>
            <component
              v-if="current.action"
              :is="current.action.href ? 'a' : 'button'"
              :href="current.action.href"
              class="cu-action cu-subtle"
              @click="current.action.onClick?.()"
              >{{ current.action.label }}</component
            >
          </div>
          <progress
            v-if="showProgressBar"
            :value="index + 1"
            :max="steps.length"
            aria-label="Progress"
          />
          <div class="cu-step-actions">
            <button type="button" class="cu-action cu-subtle" @click="index ? go(index - 1) : skip()">
              <ChevronLeft v-if="index" :size="14" />{{ index ? 'Back' : 'Skip' }}
            </button>
            <button type="button" class="cu-action" @click="next">
              {{ index === steps.length - 1 ? 'Finish' : 'Next' }}
            </button>
          </div>
          <button type="button" class="cu-intro-hide" @click="hideFeature">Don't show again</button>
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
