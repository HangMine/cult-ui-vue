# Tabs Illustration Vercel · Cult UI Vue

Switch between generation demos and pause the illustration to inspect each stage.

Install tabs-illustration-vercel.json to use the component in your own layout. Choose Include demo (tabs-illustration-vercel-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/tabs-illustration-vercel/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/tabs-illustration-vercel.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/tabs-illustration-vercel-demo.json)

## Installation and dependencies

For source installs in Vite, add jsx() to the plugins in vite.config.ts. Keep your existing settings.

```sh
npm install -D @vitejs/plugin-vue-jsx
```

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'

export default defineConfig({ plugins: [vue(), jsx()] })
```

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/tabs-illustration-vercel.json
```

`src/cult-ui/items/tabs-illustration-vercel.ts`

Vite · `src/App.vue`

```ts
import { GenerateAnything } from './cult-ui/items/tabs-illustration-vercel'
```

```vue
<script setup lang="ts">
import { GenerateAnything } from './cult-ui/items/tabs-illustration-vercel'
</script>
<template>
  <GenerateAnything />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { GenerateAnything } from '~~/src/cult-ui/items/tabs-illustration-vercel'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/tabs-illustration-vercel`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { GenerateAnything } from 'cult-ui-vue/tabs-illustration-vercel'
import 'cult-ui-vue/styles/tabs-illustration-vercel.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/tabs-illustration-vercel.css'
import { GenerateAnything } from 'cult-ui-vue/tabs-illustration-vercel'
</script>
<template>
  <GenerateAnything />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/tabs-illustration-vercel-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./tabs-illustration-vercel-demo.json
```

`src/cult-ui/examples/tabs-illustration-vercel.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import GenerateAnythingDemo from './cult-ui/examples/tabs-illustration-vercel.vue'
</script>

<template>
  <GenerateAnythingDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import GenerateAnythingDemo from '~~/src/cult-ui/examples/tabs-illustration-vercel.vue'
</script>

<template>
  <GenerateAnythingDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `GenerateAnything`
- `title?: string`
- `features?: GenerateFeature[]`
- `interval?: number`
- `autoPlay?: boolean`
- `@change (id: string) => void`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { GenerateAnything } from './cult-ui/items/tabs-illustration-vercel'
</script>
<template>
  <GenerateAnything />
</template>
```

## Component source · `tabs-illustration-vercel.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { computed, nextTick, ref, useId, watch } from 'vue'
import { Pause, Play } from '@lucide/vue'
import {
  FEATURES,
  OpenAIIcon,
  XIcon,
  BubbleTail,
  TrailGrid,
  textSample,
  type GenerateFeature,
} from '../shared/generate-visuals'
import { useFrame, useReducedMotion } from '../shared/motion'
const props = withDefaults(
  defineProps<{
    title?: string
    features?: GenerateFeature[]
    interval?: number
    autoPlay?: boolean
  }>(),
  { title: 'Generate anything', features: () => FEATURES, interval: 6000, autoPlay: true },
)
const emit = defineEmits<{ change: [id: string] }>()
const uid = useId()
const root = ref<HTMLElement | null>(null)
const reduce = useReducedMotion()
const index = ref(0)
const active = computed(() => props.features[index.value])
const paused = ref(false)
const focusWithin = ref(false)
const elapsed = ref(0)
const duration = computed(() => Math.max(1000, props.interval))
const progress = computed(() => Math.min(1, elapsed.value / duration.value))
const sampleLength = computed(() => (reduce.value ? textSample.length : Math.floor(elapsed.value / 8)))
const elapsedVideo = computed(() => (reduce.value ? 4 : (elapsed.value / 1000) % 12))
const cycle = computed(() => props.autoPlay && !focusWithin.value && props.features.length > 1)
function select(i: number) {
  if (!props.features.length) return
  const next = (i + props.features.length) % props.features.length
  const feature = props.features[next]
  if (!feature || index.value === next) return
  index.value = next
  elapsed.value = 0
  emit('change', feature.id)
}
function move(e: KeyboardEvent) {
  const i = {
    ArrowRight: index.value + 1,
    ArrowDown: index.value + 1,
    ArrowLeft: index.value - 1,
    ArrowUp: index.value - 1,
    Home: 0,
    End: props.features.length - 1,
  }[e.key]
  if (i === undefined) return
  e.preventDefault()
  select(i)
  nextTick(() => root.value?.querySelector<HTMLElement>('[aria-selected=true]')?.focus())
}
watch(
  () => props.features.map((f) => f.id),
  () => {
    index.value = 0
    elapsed.value = 0
  },
)
useFrame(
  root,
  (_, delta) => {
    if (paused.value || !active.value || reduce.value) return
    elapsed.value += delta
    if (progress.value === 1 && cycle.value) select(index.value + 1)
  },
  () =>
    !paused.value &&
    !!active.value &&
    (progress.value < 1 || cycle.value || active.value?.id === 'video'),
)
</script>
<template>
  <section ref="root" class="cu-generate" data-generate-anything>
    <div class="cu-generate-grid">
      <div class="cu-generate-intro">
        <header>
          <h2>{{ title }}</h2>
          <button
            v-if="active && !reduce"
            type="button"
            class="cu-icon-btn"
            :aria-label="paused ? 'Resume animation' : 'Pause animation'"
            @click="paused = !paused"
          >
            <component :is="paused ? Play : Pause" :size="15" />
          </button>
        </header>
        <div
          v-if="active"
          class="cu-generate-nav"
          role="tablist"
          aria-orientation="vertical"
          :aria-label="title"
          @keydown="move"
          @focusin="focusWithin = true"
          @focusout="focusWithin = false"
        >
          <div v-for="(feature, i) in features" :key="feature.id" role="presentation">
            <button
              :id="uid + '-tab-' + i"
              type="button"
              role="tab"
              :aria-selected="i === index"
              :aria-controls="uid + '-panel-' + i"
              :tabindex="i === index ? 0 : -1"
              @click="select(i)"
            >
              {{ feature.title }} <span v-if="feature.badge">{{ feature.badge }}</span>
              <i
                :style="{ transform: 'scaleX(' + (i === index ? (cycle ? 1 - progress : 1) : 0) + ')' }"
              />
            </button>
            <p v-if="i === index" aria-hidden="true">{{ feature.description }}</p>
          </div>
        </div>
      </div>
      <div class="cu-generated">
        <div
          v-for="(feature, i) in features"
          :id="uid + '-panel-' + i"
          :key="feature.id"
          :hidden="i !== index"
          role="tabpanel"
          :aria-labelledby="uid + '-tab-' + i"
          :tabindex="0"
        >
          <template v-if="i === index">
            <span class="cu-sr-only">{{ feature.description }}</span>
            <slot :name="feature.id" :feature="feature" :progress="progress">
              <div class="cu-gen-chat" aria-hidden="true">
                <div>
                  <XIcon v-if="feature.id === 'image'" /><Play
                    v-else-if="feature.id === 'video'"
                    :size="16"
                    fill="currentColor"
                  /><OpenAIIcon v-else />
                </div>
                <div>
                  <div class="cu-gen-bubble">
                    <template v-if="feature.id === 'image'"
                      ><TrailGrid :paused="paused" />
                      <div class="cu-gen-progress">
                        <i :style="{ width: (reduce ? 100 : progress * 100) + '%' }" /></div
                    ></template>
                    <div v-else-if="feature.id === 'video'" class="cu-gen-video">
                      <div>
                        <i
                          v-for="bar in 38"
                          :key="bar"
                          :style="{
                            height: 10 + Math.abs(Math.sin(elapsedVideo * 3 + bar * 0.3)) * 58 + '%',
                            background: 'hsl(' + ((bar * 11 + elapsedVideo * 30) % 360) + ' 65% 58%)',
                          }"
                        />
                      </div>
                      <footer>
                        0:{{ String(Math.floor(elapsedVideo)).padStart(2, '0') }}
                        <div class="cu-gen-progress">
                          <i :style="{ width: (elapsedVideo / 12) * 100 + '%' }" />
                        </div>
                        0:12
                      </footer>
                    </div>
                    <p v-else>
                      {{ textSample.slice(0, sampleLength)
                      }}<i
                        v-if="sampleLength < textSample.length"
                        :style="{ animationPlayState: paused ? 'paused' : 'running' }"
                      />
                    </p>
                  </div>
                  <BubbleTail />
                </div>
              </div>
            </slot>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
