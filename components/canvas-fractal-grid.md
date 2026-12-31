# Canvas Fractal Grid · Cult UI Vue

Layer a gradient across a canvas dot grid and watch waves travel between the points.

Install canvas-fractal-grid.json to use the component in your own layout. Choose Include demo (canvas-fractal-grid-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/canvas-fractal-grid/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/canvas-fractal-grid.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/canvas-fractal-grid-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/canvas-fractal-grid.json
```

`src/cult-ui/items/canvas-fractal-grid.ts`

Vite · `src/App.vue`

```ts
import { CanvasFractalGrid } from './cult-ui/items/canvas-fractal-grid'
```

```vue
<script setup lang="ts">
import { CanvasFractalGrid } from './cult-ui/items/canvas-fractal-grid'
</script>
<template>
  <div class="cu-fx-scene" style="background: #fff8f2">
    <CanvasFractalGrid
      enable-gradient
      :dot-opacity="0.55"
      dot-color="#ad374d"
      glow-color="#5f41aa"
      :dot-spacing="16"
      :dot-size="3"
      :wave-intensity="42"
    /><strong style="color: #452852">Pulse</strong>
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { CanvasFractalGrid } from '~~/src/cult-ui/items/canvas-fractal-grid'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/canvas-fractal-grid`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { CanvasFractalGrid } from 'cult-ui-vue/canvas-fractal-grid'
import 'cult-ui-vue/styles/canvas-fractal-grid.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/canvas-fractal-grid.css'
import { CanvasFractalGrid } from 'cult-ui-vue/canvas-fractal-grid'
</script>
<template>
  <div class="cu-fx-scene" style="background: #fff8f2">
    <CanvasFractalGrid
      enable-gradient
      :dot-opacity="0.55"
      dot-color="#ad374d"
      glow-color="#5f41aa"
      :dot-spacing="16"
      :dot-size="3"
      :wave-intensity="42"
    /><strong style="color: #452852">Pulse</strong>
  </div>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/canvas-fractal-grid-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./canvas-fractal-grid-demo.json
```

`src/cult-ui/examples/canvas-fractal-grid.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import CanvasFractalGridDemo from './cult-ui/examples/canvas-fractal-grid.vue'
</script>

<template>
  <CanvasFractalGridDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import CanvasFractalGridDemo from '~~/src/cult-ui/examples/canvas-fractal-grid.vue'
</script>

<template>
  <CanvasFractalGridDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `CanvasFractalGrid`
- `dotSize?: number`
- `dotSpacing?: number`
- `dotOpacity?: number`
- `gradientAnimationDuration?: number`
- `mouseTrackingStiffness?: number`
- `mouseTrackingDamping?: number`
- `waveIntensity?: number`
- `waveRadius?: number`
- `gradients?: GradientType[]`
- `dotColor?: string`
- `glowColor?: string`
- `enableNoise?: boolean`
- `noiseOpacity?: number`
- `enableMouseGlow?: boolean`
- `initialPerformance?: "medium" | "low" | "high"`
- `enableGradient?: boolean`
- `className?: string`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { CanvasFractalGrid } from './cult-ui/items/canvas-fractal-grid'
</script>
<template>
  <div class="cu-fx-scene" style="background: #fff8f2">
    <CanvasFractalGrid
      enable-gradient
      :dot-opacity="0.55"
      dot-color="#ad374d"
      glow-color="#5f41aa"
      :dot-spacing="16"
      :dot-size="3"
      :wave-intensity="42"
    /><strong style="color: #452852">Pulse</strong>
  </div>
</template>
```

## Component source · `canvas-fractal-grid.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { useTemplateRef, onMounted, onBeforeUnmount } from 'vue'
import { useCanvasFrame } from '../shared/canvas'
import { clamp } from '../shared/model'
import type { FractalGridProps } from '../shared/fractal'
import GradientAnimation from './bg-animated-gradient.vue'
const p = withDefaults(defineProps<FractalGridProps>(), {
  dotSize: 4,
  dotSpacing: 20,
  dotOpacity: 0.3,
  gradientAnimationDuration: 20,
  waveIntensity: 30,
  waveRadius: 200,
  dotColor: 'rgba(100,100,255,1)',
  glowColor: 'rgba(100,100,255,1)',
  enableNoise: true,
  noiseOpacity: 0.03,
  enableMouseGlow: true,
  initialPerformance: 'medium',
  enableGradient: false,
  mouseTrackingStiffness: 115,
  mouseTrackingDamping: 22,
})
const canvas = useTemplateRef('canvas'),
  root = useTemplateRef('root'),
  glow = useTemplateRef('glow')
const target = { x: 0.5, y: 0.5 },
  cursor = { x: 0.5, y: 0.5, vx: 0, vy: 0 }
function track(e: PointerEvent) {
  const box = root.value?.getBoundingClientRect()
  if (box && box.width && box.height) {
    target.x = clamp((e.clientX - box.left) / box.width, 0, 1)
    target.y = clamp((e.clientY - box.top) / box.height, 0, 1)
  }
}
let parent: HTMLElement | null | undefined
onMounted(() => {
  parent = root.value?.parentElement
  parent?.addEventListener('pointermove', track, { passive: true })
})
onBeforeUnmount(() => parent?.removeEventListener('pointermove', track))
let skip = 1,
  avg = 16,
  frames = 0
useCanvasFrame(canvas, ({ ctx, width, height, time, delta }) => {
  if (delta > 0) avg = avg * 0.92 + delta * 0.08
  if (frames++ % 100 === 0) skip = p.initialPerformance === 'low' || avg > 40 ? 2 : 1
  const dt = Math.min(0.03, delta * 0.001)
  const stiffness = clamp(p.mouseTrackingStiffness, 1, 900),
    damping = Math.max(0, 1 - p.mouseTrackingDamping * dt)
  cursor.vx = cursor.vx * damping + (target.x - cursor.x) * stiffness * dt
  cursor.vy = cursor.vy * damping + (target.y - cursor.y) * stiffness * dt
  cursor.x += cursor.vx * dt
  cursor.y += cursor.vy * dt
  const cx = cursor.x * width,
    cy = cursor.y * height
  if (glow.value)
    glow.value.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0) translate(-50%,-50%)'
  const spacing = Math.max(3, p.dotSpacing, Math.sqrt((width * height) / 36000)) * skip
  const radius = Math.max(0.1, p.dotSize * 0.5)
  for (let x = 0; x <= width; x += spacing) {
    for (let y = 0; y <= height; y += spacing) {
      const dx = x - cx,
        dy = y - cy,
        d = Math.hypot(dx, dy)
      const strength = d < p.waveRadius ? (1 - d / p.waveRadius) ** 2 : 0
      const offset = Math.sin(d * 0.05 - time * 0.005) * p.waveIntensity * strength
      const px = x + (dx / (d || 1)) * offset,
        py = y + (dy / (d || 1)) * offset
      ctx.fillStyle = strength > 0 ? p.glowColor : p.dotColor
      ctx.globalAlpha = clamp(p.dotOpacity * (1 + strength), 0, 1)
      ctx.beginPath()
      ctx.arc(px, py, radius, 0, Math.PI * 2)
      ctx.fill()
    }
  }
})
</script>
<template>
  <div ref="root" class="cu-overlay cu-dot-grid" :class="className" aria-hidden="true">
    <GradientAnimation
      v-if="enableGradient"
      :gradients="gradients"
      :animation-duration="gradientAnimationDuration"
    />
    <div v-if="enableNoise" class="cu-overlay cu-dot-noise" :style="{ opacity: noiseOpacity }" />
    <div
      v-if="enableMouseGlow"
      ref="glow"
      class="cu-dot-glow"
      :style="{
        width: waveRadius * 2 + 'px',
        background: 'radial-gradient(circle,' + glowColor + ',transparent 70%)',
      }"
    />
    <canvas class="cu-artboard" ref="canvas" />
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
