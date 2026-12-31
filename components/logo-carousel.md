# Logo Carousel · Cult UI Vue

Rotate logos independently in four columns while keeping the grid in place.

Install logo-carousel.json to use the component in your own layout. Choose Include demo (logo-carousel-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/logo-carousel/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/logo-carousel.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/logo-carousel-demo.json)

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
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/logo-carousel.json
```

`src/cult-ui/items/logo-carousel.ts`

Vite · `src/App.vue`

```ts
import { LogoCarousel } from './cult-ui/items/logo-carousel'
```

```vue
<script setup lang="ts">
import { LogoCarousel } from './cult-ui/items/logo-carousel'
</script>
<template>
  <LogoCarousel :column-count="4" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { LogoCarousel } from '~~/src/cult-ui/items/logo-carousel'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/logo-carousel`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { LogoCarousel } from 'cult-ui-vue/logo-carousel'
import 'cult-ui-vue/styles/logo-carousel.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/logo-carousel.css'
import { LogoCarousel } from 'cult-ui-vue/logo-carousel'
</script>
<template>
  <LogoCarousel :column-count="4" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/logo-carousel-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./logo-carousel-demo.json
```

`src/cult-ui/examples/logo-carousel.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import LogoCarouselDemo from './cult-ui/examples/logo-carousel.vue'
</script>

<template>
  <LogoCarouselDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import LogoCarouselDemo from '~~/src/cult-ui/examples/logo-carousel.vue'
</script>

<template>
  <LogoCarouselDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `LogoCarousel`
- `columnCount?: number`
- `logos?: CarouselLogo[]`
- `interval?: number`
- `autoPlay?: boolean`
- `#default { logo }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { LogoCarousel } from './cult-ui/items/logo-carousel'
</script>
<template>
  <LogoCarousel :column-count="4" />
</template>
```

## Component source · `logo-carousel.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { ref, computed, watch, toRaw } from 'vue'
import { Pause, Play } from '@lucide/vue'
import { useVisible, useReducedMotion } from '../shared/motion'
import { brandLogos, type CarouselLogo } from '../shared/brand-logos'
const props = withDefaults(
  defineProps<{
    columnCount?: number
    logos?: CarouselLogo[]
    interval?: number
    autoPlay?: boolean
  }>(),
  { columnCount: 2, logos: () => brandLogos, interval: 2000, autoPlay: true },
)
const root = ref<HTMLElement | null>(null)
const visible = useVisible(root),
  reduced = useReducedMotion(),
  paused = ref(false),
  tick = ref(0)
const count = computed(() =>
  Math.min(props.logos.length, Math.max(1, Math.floor(props.columnCount) || 1)),
)
// Keep the initial frame deterministic for hydration, then stagger columns with CSS.
const columns = computed(() =>
  Array.from({ length: count.value }, (_, i) => props.logos.filter((_, j) => j % count.value === i)),
)
const current = computed(() =>
  columns.value.flatMap((column) => column[tick.value % column.length] ?? []),
)
const canPlay = computed(() => props.logos.length > count.value && props.autoPlay && !reduced.value)
watch([visible, paused, canPlay, () => props.interval], ([show, stop, play, interval], _, cleanup) => {
  if (!show || !play || stop) return
  const timer = window.setInterval(() => tick.value++, Math.max(700, interval))
  cleanup(() => window.clearInterval(timer))
})
</script>
<template>
  <div ref="root" class="cu-logo-rotator" aria-label="Logos" role="group">
    <!-- Keep a single accessible label per column while old and new logos overlap. -->
    <div
      v-for="(logo, i) in current"
      :key="i"
      role="img"
      :aria-label="logo.name"
      :style="{ '--delay': Math.min(i * 100, 350) + 'ms' }"
    >
      <Transition name="cu-logo-cycle">
        <span :key="logo.id" aria-hidden="true">
          <slot :logo="logo"
            ><img v-if="typeof logo.img === 'string'" :src="logo.img" alt="" /><component
              :is="toRaw(logo.img)"
              v-else
              aria-hidden="true"
          /></slot>
        </span>
      </Transition>
    </div>
    <button
      v-if="canPlay"
      type="button"
      class="cu-icon-btn"
      :aria-label="paused ? 'Resume logos' : 'Pause logos'"
      @click="paused = !paused"
    >
      <component :is="paused ? Play : Pause" :size="15" />
    </button>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
