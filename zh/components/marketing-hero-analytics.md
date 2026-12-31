# Marketing Hero Analytics · Cult UI Vue

在分析产品的首屏上移动鼠标或按方向键，逐点查看流量曲线。

只需要组件时安装 marketing-hero-analytics.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（marketing-hero-analytics-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/marketing-hero-analytics/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/marketing-hero-analytics.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/marketing-hero-analytics-demo.json)

## 安装与依赖

在 Vite 中安装这份源码时，请把 jsx() 加入 vite.config.ts 的 plugins，保留已有配置。

```sh
npm install -D @vitejs/plugin-vue-jsx
```

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'

export default defineConfig({ plugins: [vue(), jsx()] })
```

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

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

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/marketing-hero-analytics`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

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

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/marketing-hero-analytics-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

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

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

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
- `cols: number`（必填）
- `rows: number`（必填）

### `AnalyticsHeroChart`
- `data: AnalyticsHeroChartDatum[]`（必填）
- `hovered?: number | null`
- `@hover (index: number | null) => void`

### `AnalyticsHeroTooltip`
- `data: AnalyticsHeroChartDatum[]`（必填）
- `index: number | null`（必填）
- `containerRef?: HTMLElement | null`
- `sectionRef?: HTMLElement | null`

### `AnalyticsHeroAppLogs`
- `logs: AnalyticsHeroLog[]`（必填）
- `timestamp?: string`

### `AnalyticsHeroTopSources`
- `sources: AnalyticsHeroSource[]`（必填）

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
- `logs: AnalyticsHeroLog[]`（必填）
- `sources: AnalyticsHeroSource[]`（必填）
- `logsTimestamp?: string`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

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

## 组件源码 · `marketing-hero-analytics.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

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

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
