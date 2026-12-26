var e=`<script setup lang="ts">
import { computed, useId } from 'vue'
import { clamp } from '../shared/model'
const p = withDefaults(
  defineProps<{
    value?: number | null
    min?: number
    max?: number
    label?: string
    showValue?: boolean
    translucent?: boolean
    trackClassName?: string
    indicatorClassName?: string
  }>(),
  { min: 0, max: 100, translucent: true },
)
const id = useId()
const ratio = computed(() =>
  p.value == null ? null : clamp((p.value - p.min) / Math.max(0.00001, p.max - p.min), 0, 1),
)
<\/script>
<template>
  <div class="cu-progress">
    <div v-if="label || showValue || $slots.label" class="cu-progress-meta">
      <span :id="id"
        ><slot name="label">{{ label }}</slot></span
      >
      <span v-if="showValue && ratio !== null">{{ Math.round(ratio * 100) }}%</span>
    </div>
    <div
      class="cu-halo cu-progress-track"
      :data-solid="!translucent"
      :class="trackClassName"
      role="progressbar"
      :aria-valuemin="min"
      :aria-valuemax="max"
      :aria-valuenow="ratio !== null ? min + ratio * (max - min) : undefined"
      :aria-labelledby="label || $slots.label ? id : undefined"
      :aria-label="!label && !$slots.label ? 'Progress' : undefined"
    >
      <span
        class="cu-progress-meter"
        :class="indicatorClassName"
        :style="{ width: ratio === null ? '40%' : ratio * 100 + '%' }"
        :data-busy="ratio === null"
      />
    </div>
  </div>
</template>
`;export{e as default};