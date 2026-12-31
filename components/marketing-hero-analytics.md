# Marketing Hero Analytics · Cult UI Vue

Inspect a traffic curve with the pointer or arrow keys in an analytics landing page.

Install marketing-hero-analytics.json to use the component in your own layout. Choose Include demo (marketing-hero-analytics-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/marketing-hero-analytics/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/marketing-hero-analytics.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/marketing-hero-analytics-demo.json)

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
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/marketing-hero-analytics.json
```

`src/cult-ui/items/marketing-hero-analytics.ts`

Vite · `src/App.vue`

```ts
import { AnalyticsHero } from './cult-ui/items/marketing-hero-analytics'
```

```vue
<script setup lang="ts">
import { AnalyticsHero } from './cult-ui/items/marketing-hero-analytics'
import { ref } from 'vue'

const message = ref('')
</script>

<template>
  <AnalyticsHero
    title="Your traffic this week"
    description="Use the arrow keys to explore hourly visits."
    deploy-label="Export"
    demo-label="Read logs"
    @deploy="message = 'Export requested'"
    @demo="message = 'Logs requested'"
  />
  <output>{{ message }}</output>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { AnalyticsHero } from '~~/src/cult-ui/items/marketing-hero-analytics'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/marketing-hero-analytics`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { AnalyticsHero } from 'cult-ui-vue/marketing-hero-analytics'
import 'cult-ui-vue/styles/marketing-hero-analytics.css'
```

```vue
<script setup lang="ts">
import { AnalyticsHero } from 'cult-ui-vue/marketing-hero-analytics'
import 'cult-ui-vue/styles/marketing-hero-analytics.css'
import { ref } from 'vue'

const message = ref('')
</script>

<template>
  <AnalyticsHero
    title="Your traffic this week"
    description="Use the arrow keys to explore hourly visits."
    deploy-label="Export"
    demo-label="Read logs"
    @deploy="message = 'Export requested'"
    @demo="message = 'Logs requested'"
  />
  <output>{{ message }}</output>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/marketing-hero-analytics-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./marketing-hero-analytics-demo.json
```

`src/cult-ui/examples/marketing-hero-analytics.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import AnalyticsHeroDemo from './cult-ui/examples/marketing-hero-analytics.vue'
</script>

<template>
  <AnalyticsHeroDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import AnalyticsHeroDemo from '~~/src/cult-ui/examples/marketing-hero-analytics.vue'
</script>

<template>
  <AnalyticsHeroDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `AnalyticsHero`
- `data?: AnalyticsHeroChartDatum[]`
- `sources?: AnalyticsHeroSource[]`
- `logs?: AnalyticsHeroLog[]`
- `logsTimestamp?: string`
- `title?: string`
- `description?: string`
- `deployLabel?: string`
- `demoLabel?: string`
- `@hover (i: number | null) => void`
- `@deploy () => void`
- `@demo () => void`
- `#actions`
- `#title`
- `#description`
- `#visual { logs, sources }`

### `AnalyticsHeroCrosshair`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `AnalyticsHeroGridLines`
- `cols: number` (required)
- `rows: number` (required)

### `AnalyticsHeroChart`
- `data: AnalyticsHeroChartDatum[]` (required)
- `hovered?: number | null`
- `@hover (index: number | null) => void`

### `AnalyticsHeroTooltip`
- `data: AnalyticsHeroChartDatum[]` (required)
- `index: number | null` (required)
- `containerRef?: HTMLElement | null`
- `sectionRef?: HTMLElement | null`

### `AnalyticsHeroAppLogs`
- `logs: AnalyticsHeroLog[]` (required)
- `timestamp?: string`

### `AnalyticsHeroTopSources`
- `sources: AnalyticsHeroSource[]` (required)

### `AnalyticsHeroCopy`
- `visible?: boolean`
- `title?: string`
- `description?: string`
- `deployLabel?: string`
- `demoLabel?: string`
- `@deploy () => void`
- `@demo () => void`
- `#title`
- `#description`
- `#actions`

### `AnalyticsHeroVisual`
- `logs: AnalyticsHeroLog[]` (required)
- `sources: AnalyticsHeroSource[]` (required)
- `logsTimestamp?: string`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { AnalyticsHero, ANALYTICS_HERO_LOGS } from './cult-ui/items/marketing-hero-analytics'
import { ref, useTemplateRef } from 'vue'
const container = useTemplateRef('container')
const message = ref('')
function showChart() {
  container.value?.querySelector<HTMLElement>('[data-slot="analytics-hero-chart"]')?.focus()
  message.value = 'Use the left and right arrows to inspect a sample.'
}
function showLogs() {
  message.value = ANALYTICS_HERO_LOGS.map((l) => l.method + ' ' + l.path + ' · ' + l.status).join(' / ')
}
</script>
<template>
  <div ref="container" style="width: 100%">
    <AnalyticsHero
      title="See where traffic comes from."
      description="Move across the chart or use the arrow keys to inspect hourly visitors."
      deploy-label="View chart"
      demo-label="Read logs"
      @deploy="showChart"
      @demo="showLogs"
    />
    <output
      v-if="message"
      style="display: block; text-align: center; margin-top: 12px; font-size: 13px"
      >{{ message }}</output
    >
  </div>
</template>
```

## Component source · `marketing-hero-analytics.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export {
  ANALYTICS_HERO_CHART_DATA,
  ANALYTICS_HERO_SOURCES,
  ANALYTICS_HERO_LOGS,
  ANALYTICS_HERO_STOPS,
  getAnalyticsHeroColor,
  AnalyticsHeroGoogleIcon,
  AnalyticsHeroVercelIcon,
  AnalyticsHeroXIcon,
  AnalyticsHeroYcIcon,
  AnalyticsHeroSplitbeeIcon,
  AnalyticsHeroLinearIcon,
  AnalyticsHeroGithubIcon,
  ANALYTICS_HERO_ICONS,
} from '../shared/analytics-hero-data'
export {
  AnalyticsHeroCrosshair,
  AnalyticsHeroGridLines,
  AnalyticsHeroChart,
  AnalyticsHeroTooltip,
  AnalyticsHeroAppLogs,
  AnalyticsHeroTopSources,
  AnalyticsHeroCopy,
  AnalyticsHeroVisual,
} from '../shared/analytics-hero-parts'
</script>
<script setup lang="ts">
import { ref } from 'vue'
import {
  ANALYTICS_HERO_CHART_DATA,
  ANALYTICS_HERO_SOURCES,
  ANALYTICS_HERO_LOGS,
  type AnalyticsHeroChartDatum,
  type AnalyticsHeroSource,
  type AnalyticsHeroLog,
} from '../shared/analytics-hero-data'
import {
  AnalyticsHeroGridLines,
  AnalyticsHeroChart,
  AnalyticsHeroTooltip,
  AnalyticsHeroVisual,
  AnalyticsHeroCopy,
} from '../shared/analytics-hero-parts'
const {
  data = ANALYTICS_HERO_CHART_DATA,
  sources = ANALYTICS_HERO_SOURCES,
  logs = ANALYTICS_HERO_LOGS,
  title,
  description,
  logsTimestamp,
  deployLabel,
  demoLabel,
} = defineProps<{
  data?: AnalyticsHeroChartDatum[]
  sources?: AnalyticsHeroSource[]
  logs?: AnalyticsHeroLog[]
  logsTimestamp?: string
  title?: string
  description?: string
  deployLabel?: string
  demoLabel?: string
}>()
const emit = defineEmits<{ hover: [i: number | null]; deploy: []; demo: [] }>()
const hovered = ref<number | null>(null)
function select(i: number | null) {
  hovered.value = i
  emit('hover', i)
}
</script>
<template>
  <section class="cu-dash" data-slot="analytics-hero">
    <AnalyticsHeroGridLines :cols="12" :rows="8" />
    <div class="cu-dash-plot">
      <AnalyticsHeroChart :data="data" :hovered="hovered" @hover="select" />
      <AnalyticsHeroTooltip :data="data" :index="hovered" />
    </div>
    <div class="cu-dash-foreground">
      <AnalyticsHeroCopy
        :title="title"
        :description="description"
        :deploy-label="deployLabel"
        :demo-label="demoLabel"
        @deploy="emit('deploy')"
        @demo="emit('demo')"
      >
        <template v-if="$slots.actions" #actions><slot name="actions" /></template>
        <template v-if="$slots.title" #title><slot name="title" /></template>
        <template v-if="$slots.description" #description><slot name="description" /></template>
      </AnalyticsHeroCopy>
      <slot name="visual" :logs="logs" :sources="sources"
        ><AnalyticsHeroVisual :logs="logs" :sources="sources" :logs-timestamp="logsTimestamp"
      /></slot>
    </div>
  </section>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
