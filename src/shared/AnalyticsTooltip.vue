<script setup lang="ts">
import { fmtNum, type AnalyticsTooltipProps } from './analytics'
defineProps<AnalyticsTooltipProps>()
</script>
<template>
  <Transition name="cu-tip">
    <div
      v-if="show"
      aria-hidden="true"
      class="cu-chart-tooltip"
      :data-hover="isHovered"
      :data-side="side"
      :style="{
        left: 'clamp(min(50%, 78px), ' + px + 'px, max(50%,100% - 78px))',
        top: py + 'px',
        '--dot': color,
      }"
    >
      <small>{{ point.formattedDate }}</small><strong>{{ point.label }}</strong
      ><span>{{ fmtNum(point.value) }} {{ valueLabel }}</span>
    </div>
  </Transition>
</template>
