var e=`<script lang="ts">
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
<\/script>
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
<\/script>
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
`;export{e as default};