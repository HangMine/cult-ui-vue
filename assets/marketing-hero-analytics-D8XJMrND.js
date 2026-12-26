var e=`<script setup lang="ts">
import { AnalyticsHero, ANALYTICS_HERO_LOGS } from 'cult-ui-vue'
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
<\/script>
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
`;export{e as default};