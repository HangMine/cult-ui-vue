# Stripe Bg Guides · Cult UI Vue

Place moving highlights on an eight-column layout with a mix of solid and dashed guides.

Install stripe-bg-guides.json to use the component in your own layout. Choose Include demo (stripe-bg-guides-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/stripe-bg-guides/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/stripe-bg-guides.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/stripe-bg-guides-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/stripe-bg-guides.json
```

`src/cult-ui/items/stripe-bg-guides.ts`

Vite · `src/App.vue`

```ts
import { StripeBgGuides } from './cult-ui/items/stripe-bg-guides'
```

```vue
<script setup lang="ts">
import { StripeBgGuides } from './cult-ui/items/stripe-bg-guides'
</script>
<template>
  <div class="cu-fx-scene" style="background: #0a0b12">
    <StripeBgGuides
      contained
      dark-mode
      :column-count="8"
      :randomize="false"
      :solid-lines="[2, 4, 6]"
      :animation-duration="3"
      :animation-delay="-0.44"
      glow-color="#91ffe6"
      glow-size="125px"
      :glow-opacity="0.95"
    />
    <strong style="color: #eefffa">Guides</strong>
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { StripeBgGuides } from '~~/src/cult-ui/items/stripe-bg-guides'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/stripe-bg-guides`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { StripeBgGuides } from 'cult-ui-vue/stripe-bg-guides'
import 'cult-ui-vue/styles/stripe-bg-guides.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/stripe-bg-guides.css'
import { StripeBgGuides } from 'cult-ui-vue/stripe-bg-guides'
</script>
<template>
  <div class="cu-fx-scene" style="background: #0a0b12">
    <StripeBgGuides
      contained
      dark-mode
      :column-count="8"
      :randomize="false"
      :solid-lines="[2, 4, 6]"
      :animation-duration="3"
      :animation-delay="-0.44"
      glow-color="#91ffe6"
      glow-size="125px"
      :glow-opacity="0.95"
    />
    <strong style="color: #eefffa">Guides</strong>
  </div>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/stripe-bg-guides-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./stripe-bg-guides-demo.json
```

`src/cult-ui/examples/stripe-bg-guides.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import StripeBgGuidesDemo from './cult-ui/examples/stripe-bg-guides.vue'
</script>

<template>
  <StripeBgGuidesDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import StripeBgGuidesDemo from '~~/src/cult-ui/examples/stripe-bg-guides.vue'
</script>

<template>
  <StripeBgGuidesDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `StripeBgGuides`
- `columnCount?: number`
- `className?: string`
- `solidLines?: number[]`
- `animated?: boolean`
- `animationDuration?: number`
- `animationDelay?: number`
- `glowColor?: string`
- `glowSize?: string`
- `glowOpacity?: number`
- `randomize?: boolean`
- `randomInterval?: number`
- `direction?: "both" | "random" | "top-to-bottom" | "bottom-to-top"`
- `easing?: "spring" | "easeInOut" | "easeIn" | "easeOut" | "linear"`
- `responsive?: boolean`
- `minColumnWidth?: string`
- `maxActiveColumns?: number`
- `darkMode?: boolean`
- `contained?: boolean`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { StripeBgGuides } from './cult-ui/items/stripe-bg-guides'
</script>
<template>
  <div class="cu-fx-scene" style="background: #0a0b12">
    <StripeBgGuides
      contained
      dark-mode
      :column-count="8"
      :randomize="false"
      :solid-lines="[2, 4, 6]"
      :animation-duration="3"
      :animation-delay="-0.44"
      glow-color="#91ffe6"
      glow-size="125px"
      :glow-opacity="0.95"
    />
    <strong style="color: #eefffa">Guides</strong>
  </div>
</template>
```

## Component source · `stripe-bg-guides.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { computed, useTemplateRef, watch, ref } from 'vue'
import { useElementSize } from '@vueuse/core'
import { useReducedMotion, useVisible } from '../shared/motion'
const p = withDefaults(
  defineProps<{
    columnCount?: number
    className?: string
    solidLines?: number[]
    animated?: boolean
    animationDuration?: number
    animationDelay?: number
    glowColor?: string
    glowSize?: string
    glowOpacity?: number
    randomize?: boolean
    randomInterval?: number
    direction?: 'top-to-bottom' | 'bottom-to-top' | 'both' | 'random'
    easing?: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'spring'
    responsive?: boolean
    minColumnWidth?: string
    maxActiveColumns?: number
    darkMode?: boolean
    contained?: boolean
  }>(),
  {
    columnCount: 4,
    solidLines: () => [],
    animated: true,
    animationDuration: 62,
    animationDelay: 0.8,
    glowColor: '#85d7a0',
    glowSize: '10vh',
    glowOpacity: 0.4,
    randomize: true,
    randomInterval: 9000,
    direction: 'both',
    easing: 'spring',
    minColumnWidth: '4rem',
    maxActiveColumns: 3,
  },
)
const root = useTemplateRef('root'),
  measure = useTemplateRef('measure')
const visible = useVisible(root),
  reduced = useReducedMotion()
const { width } = useElementSize(root),
  col = useElementSize(measure)
const count = computed(() =>
  Math.max(
    1,
    Math.min(
      120,
      Math.floor(p.responsive && col.width.value ? width.value / col.width.value : p.columnCount),
    ),
  ),
)
const active = ref<number[]>([]),
  reversed = ref<number[]>([])
const timings = {
  linear: 'linear',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
  spring: 'cubic-bezier(.25,.7,.22,1)',
}
function choose() {
  const all = Array.from({ length: count.value }, (_, i) => i + 1)
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[all[i], all[j]] = [all[j]!, all[i]!]
  }
  active.value = all.slice(0, Math.max(0, p.maxActiveColumns))
  reversed.value = all.filter(() => Math.random() < 0.5)
}
watch(
  [
    visible,
    count,
    () => p.randomize,
    () => p.randomInterval,
    () => p.maxActiveColumns,
    reduced,
    () => p.animated,
  ],
  ([view], _, clear) => {
    if (!view || !p.animated || reduced.value) return
    choose()
    if (p.randomize) {
      const id = setInterval(choose, Math.max(100, p.randomInterval))
      clear(() => clearInterval(id))
    }
  },
  { immediate: true },
)
function direction(i: number) {
  if (p.direction === 'both') return 'alternate'
  if (p.direction === 'bottom-to-top' || (p.direction === 'random' && reversed.value.includes(i)))
    return 'reverse'
  return 'normal'
}
</script>
<template>
  <div
    ref="root"
    aria-hidden="true"
    class="cu-guides"
    :class="className"
    :data-dark="darkMode"
    :style="{ position: contained ? 'absolute' : 'fixed', zIndex: contained ? 0 : -1 }"
  >
    <span
      ref="measure"
      style="position: absolute; visibility: hidden"
      :style="{ width: minColumnWidth }"
    />
    <div v-for="i in count" :key="i" class="cu-guide" :data-solid="solidLines.includes(i)">
      <i
        v-if="animated && (!randomize || active.includes(i))"
        :style="{
          height: glowSize,
          opacity: glowOpacity,
          '--guide-light': glowColor,
          animationDuration: animationDuration + 's',
          animationDelay: (i - 1) * animationDelay + 's',
          animationDirection: direction(i),
          animationTimingFunction: timings[easing],
        }"
      />
    </div>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
