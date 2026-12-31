# Analytics Chart · Cult UI Vue

Move along a gradient line chart to inspect individual values and follow the trend.

Install analytics-chart.json to use the component in your own layout. Choose Include demo (analytics-chart-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/analytics-chart/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/analytics-chart.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/analytics-chart-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/analytics-chart.json
```

`src/cult-ui/items/analytics-chart.ts`

Vite · `src/App.vue`

```ts
import { AnalyticsLineChart } from './cult-ui/items/analytics-chart'
```

```vue
<script setup lang="ts">
import { AnalyticsLineChart } from './cult-ui/items/analytics-chart'
</script>
<template>
  <AnalyticsLineChart style="max-width: 600px" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { AnalyticsLineChart } from '~~/src/cult-ui/items/analytics-chart'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/analytics-chart`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { AnalyticsLineChart } from 'cult-ui-vue/analytics-chart'
import 'cult-ui-vue/styles/analytics-chart.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/analytics-chart.css'
import { AnalyticsLineChart } from 'cult-ui-vue/analytics-chart'
</script>
<template>
  <AnalyticsLineChart style="max-width: 600px" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/analytics-chart-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./analytics-chart-demo.json
```

`src/cult-ui/examples/analytics-chart.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import AnalyticsLineChartDemo from './cult-ui/examples/analytics-chart.vue'
</script>

<template>
  <AnalyticsLineChartDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import AnalyticsLineChartDemo from '~~/src/cult-ui/examples/analytics-chart.vue'
</script>

<template>
  <AnalyticsLineChartDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `AnalyticsLineChart`
- `data?: AnalyticsDataPoint[]`
- `gradientStops?: AnalyticsGradientStop[]`
- `dotColors?: string[]`
- `gridLines?: number`
- `height?: number`
- `pinnedIndices?: number[]`
- `valueLabel?: string`
- `className?: string`
- `@select (index: number) => void`
- `@hover (index: number | null) => void`
- `#tooltip { point, show, index }`
- `#empty`

### `AnalyticsTooltip`
- `point: AnalyticsTooltipPoint` (required)
- `color: string` (required)
- `px: number` (required)
- `py: number` (required)
- `side: "top" | "bottom"` (required)
- `valueLabel: string` (required)
- `show: boolean` (required)
- `isHovered?: boolean`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { AnalyticsLineChart } from './cult-ui/items/analytics-chart'
</script>
<template>
  <AnalyticsLineChart style="max-width: 600px" />
</template>
```

## Component source · `analytics-chart.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export {
  DEFAULT_DATA,
  DEFAULT_GRADIENT,
  PALETTE,
  dotColor,
  fmtDate,
  fmtNum,
  EASE_OUT,
} from '../shared/analytics'
export { default as AnalyticsTooltip } from '../shared/AnalyticsTooltip.vue'
</script>
<script setup lang="ts">
import { ref, useId, useTemplateRef, computed } from 'vue'
import { useElementSize } from '@vueuse/core'
import {
  DEFAULT_DATA,
  DEFAULT_GRADIENT,
  fmtDate,
  dotColor,
  fmtNum,
  type AnalyticsLineChartProps,
} from '../shared/analytics'
import AnalyticsTooltip from '../shared/AnalyticsTooltip.vue'
const p = withDefaults(defineProps<AnalyticsLineChartProps>(), {
  height: 280,
  gridLines: 5,
  valueLabel: 'clicks',
  data: () => DEFAULT_DATA,
  gradientStops: () => DEFAULT_GRADIENT,
})
const emit = defineEmits<{ hover: [index: number | null]; select: [index: number] }>()
const container = useTemplateRef('container'),
  id = 'cu-gradient-' + useId()
const { width } = useElementSize(container, { width: 600, height: 280 })
const w = computed(() => Math.max(width.value || 600, 100)),
  h = computed(() => Math.max(120, p.height))
const active = ref<number | null>(null)
const points = computed(() => {
  const values = p.data.map((d) => d.value)
  const min = Math.min(...values),
    max = Math.max(...values)
  const pad = Math.min(w.value * 0.1, 48)
  return p.data.map((d, i) => ({
    ...d,
    x:
      values.length === 1
        ? w.value / 2
        : pad + (i / Math.max(1, values.length - 1)) * (w.value - pad * 2),
    y: 44 + (h.value - 80) * (max === min ? 0.5 : (max - d.value) / (max - min)),
    color: dotColor(i, values.length, p.dotColors),
    formattedDate: fmtDate(d.date),
  }))
})
const path = computed(() => points.value.map((v, i) => (i ? 'L' : 'M') + v.x + ',' + v.y).join(' '))
const pinned = computed(
  () => p.pinnedIndices ?? (points.value.length > 2 ? [2, points.value.length - 1] : [0, 1]),
)
function show(i: number) {
  if (active.value === i) return true
  if (w.value < 240) return active.value === null && pinned.value.at(-1) === i
  if (w.value < 400 && active.value !== null) return false
  const point = points.value[i],
    other = points.value[active.value ?? -1]
  if (point && other && Math.abs(other.x - point.x) < 165 && Math.abs(other.y - point.y) < 150)
    return false
  return pinned.value.includes(i)
}
function tooltipStyle(i: number) {
  if (active.value !== null || w.value < 240 || w.value >= 400 || pinned.value.length !== 2) return
  return { width: 'min(146px, 48%)', left: pinned.value.indexOf(i) === 0 ? '24.5%' : '75.5%' }
}
function hover(i: number | null) {
  if (i !== active.value) {
    active.value = i
    emit('hover', i)
  }
}
function move(e: PointerEvent) {
  const box = container.value?.getBoundingClientRect()
  if (!box) return
  const x = e.clientX - box.left
  let d = 48,
    index: number | null = null
  points.value.forEach((v, i) => {
    const dx = Math.abs(x - v.x)
    if (dx <= d) {
      index = i
      d = dx
    }
  })
  hover(index)
}
function selectPoint(index: number) {
  hover(index)
  emit('select', index)
}
</script>
<template>
  <div
    ref="container"
    class="cu-chart"
    :class="className"
    :style="{ height: h + 'px' }"
    @pointermove="move"
    @pointerleave="hover(null)"
    @keydown.esc="hover(null)"
  >
    <svg
      width="100%"
      height="100%"
      aria-hidden="true"
      @click="active !== null && emit('select', active)"
    >
      <defs>
        <linearGradient :id="id">
          <stop v-for="(s, i) in gradientStops" :key="i" :offset="s.offset" :stop-color="s.color" />
        </linearGradient>
      </defs>
      <line
        v-for="i in Math.max(0, Math.floor(gridLines))"
        :key="i"
        x1="5%"
        x2="95%"
        :y1="44 + ((h - 80) * (i - 1)) / Math.max(1, gridLines - 1)"
        :y2="44 + ((h - 80) * (i - 1)) / Math.max(1, gridLines - 1)"
        stroke="var(--cu-line)"
        stroke-dasharray="3 4"
      />
      <path
        v-if="path"
        class="cu-chart-path"
        :d="path"
        :stroke="'url(#' + id + ')'"
        stroke-width="2.5"
        stroke-linejoin="round"
        stroke-linecap="round"
        pathLength="1"
        fill="none"
      />
    </svg>
    <template v-for="(pt, i) in points" :key="i">
      <button
        class="cu-chart-hit"
        type="button"
        :data-open="show(i)"
        :style="{
          left: pt.x + 'px',
          top: pt.y + 'px',
          color: pt.color,
          width: Math.max(8, Math.min(38, (w / points.length) * 0.8)) + 'px',
        }"
        :aria-label="pt.label + ', ' + pt.formattedDate + ', ' + fmtNum(pt.value) + ' ' + valueLabel"
        @focus="hover(i)"
        @blur="hover(null)"
        @click="selectPoint(i)"
      />
      <slot name="tooltip" :point="pt" :show="show(i)" :index="i">
        <AnalyticsTooltip
          :style="tooltipStyle(i)"
          :point="pt"
          :px="pt.x"
          :py="pt.y"
          :color="pt.color"
          :side="pt.y < h * 0.48 ? 'bottom' : 'top'"
          :show="show(i)"
          :is-hovered="active === i"
          :value-label="valueLabel"
        />
      </slot>
    </template>
    <slot v-if="!points.length" name="empty" />
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
