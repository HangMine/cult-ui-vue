var e=`<script lang="ts">
export { NextLogo, VercelLogo } from '../shared/bubble-logos'
<\/script>
<script setup lang="ts">
import { computed, type Component } from 'vue'
import { NextLogo, VercelLogo, contour, sizeConfig } from '../shared/bubble-logos'
const props = withDefaults(
  defineProps<{
    size?: keyof typeof sizeConfig
    startIcon?: Component
    endIcon?: Component
    showPlus?: boolean
  }>(),
  { size: 'md', showPlus: true },
)
const config = computed(() => sizeConfig[props.size])
<\/script>
<template>
  <div
    class="cu-bubble-join"
    :style="{
      width: config.width + 'px',
      aspectRatio: config.width + '/' + config.height,
      '--icon': (config.iconSize / config.width) * 100 + '%',
    }"
  >
    <svg width="100%" height="100%" viewBox="-24 0 400 176" fill="none" aria-hidden="true">
      <path :d="contour" stroke="currentColor" stroke-opacity=".08" stroke-width="10" />
      <path :d="contour" fill="var(--cu-muted)" stroke="currentColor" stroke-opacity=".2" />
    </svg>
    <span v-if="showPlus" :style="{ fontSize: config.plusSize + 'px' }">+</span>
    <span
      ><slot name="start"><component :is="startIcon || NextLogo" /></slot
    ></span>
    <span
      ><slot name="end"><component :is="endIcon || VercelLogo" /></slot
    ></span>
  </div>
</template>
`;export{e as default};