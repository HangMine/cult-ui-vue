# Animated Gradient · Cult UI Vue

Place an animated radial gradient behind a title to create an aurora effect.

Install bg-animated-gradient.json to use the component in your own layout. Choose Include demo (bg-animated-gradient-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/bg-animated-gradient/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/bg-animated-gradient.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/bg-animated-gradient-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-animated-gradient.json
```

`src/cult-ui/items/bg-animated-gradient.ts`

Vite · `src/App.vue`

```ts
import { GradientAnimation } from './cult-ui/items/bg-animated-gradient'
```

```vue
<script setup lang="ts">
import { GradientAnimation } from './cult-ui/items/bg-animated-gradient'
</script>

<template>
  <div style="position: relative; width: min(100%, 480px); height: 240px; overflow: hidden">
    <GradientAnimation :animation-duration="5" />
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { GradientAnimation } from '~~/src/cult-ui/items/bg-animated-gradient'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/bg-animated-gradient`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { GradientAnimation } from 'cult-ui-vue/bg-animated-gradient'
import 'cult-ui-vue/styles/bg-animated-gradient.css'
```

```vue
<script setup lang="ts">
import { GradientAnimation } from 'cult-ui-vue/bg-animated-gradient'
import 'cult-ui-vue/styles/bg-animated-gradient.css'
</script>

<template>
  <div style="position: relative; width: min(100%, 480px); height: 240px; overflow: hidden">
    <GradientAnimation :animation-duration="5" />
  </div>
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-animated-gradient-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./bg-animated-gradient-demo.json
```

`src/cult-ui/examples/bg-animated-gradient.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import GradientAnimationDemo from './cult-ui/examples/bg-animated-gradient.vue'
</script>

<template>
  <GradientAnimationDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import GradientAnimationDemo from '~~/src/cult-ui/examples/bg-animated-gradient.vue'
</script>

<template>
  <GradientAnimationDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `GradientAnimation`
- `gradients?: GradientType[]`
- `animationDuration?: number`
- `className?: string`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import './cult-ui/styles/fields.css'

import { GradientAnimation } from './cult-ui/items/bg-animated-gradient'
</script>
<template>
  <div class="cu-fx-scene" style="background: #fff5da">
    <GradientAnimation :animation-duration="5" /><strong style="color: #453254">Aurora</strong>
  </div>
</template>
```

## Component source · `bg-animated-gradient.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { useTemplateRef, watch } from 'vue'
import { defaultGradients, type GradientType } from '../shared/gradients'
import { useFrame } from '../shared/motion'
const p = withDefaults(
  defineProps<{ gradients?: GradientType[]; animationDuration?: number; className?: string }>(),
  { gradients: () => defaultGradients, animationDuration: 20 },
)
const root = useTemplateRef('root')
function gradient(g: GradientType) {
  return (
    'radial-gradient(circle at ' +
    g.centerX +
    '% ' +
    g.centerY +
    '%, ' +
    g.stops.map((stop) => stop.color + ' ' + stop.position + '%').join(', ') +
    ')'
  )
}
function paint(ms: number) {
  const phases = p.gradients.length - 1
  const duration = Math.max(1, p.animationDuration * 1000)
  const at =
    p.animationDuration > 0 ? Math.max(0, phases) * (1 - Math.abs(((ms / duration) % 2) - 1)) : 0
  if (!root.value) return
  for (const [i, node] of Array.from(root.value.children).entries()) {
    ;(node as HTMLElement).style.opacity = String(Math.max(0, 1 - Math.abs(at - i)))
  }
}
useFrame(root, paint, () => p.gradients.length > 1 && p.animationDuration > 0)
watch(
  () => p.gradients,
  () => paint(0),
  { flush: 'post' },
)
</script>
<template>
  <div ref="root" class="cu-overlay cu-gradient-frames" :class="className" aria-hidden="true">
    <div
      v-for="(g, i) in gradients"
      class="cu-overlay"
      :key="i"
      :style="{ background: gradient(g), opacity: i ? 0 : 1 }"
    />
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
