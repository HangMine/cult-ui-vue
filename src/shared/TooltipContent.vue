<script setup lang="ts">
import { TooltipPortal, TooltipContent, TooltipArrow } from 'reka-ui'
defineOptions({ inheritAttrs: false })
withDefaults(
  defineProps<{
    side?: 'top' | 'bottom' | 'left' | 'right'
    sideOffset?: number
    align?: 'start' | 'center' | 'end'
    alignOffset?: number
  }>(),
  { side: 'top', sideOffset: 6 },
)
</script>
<template>
  <TooltipPortal
    ><TooltipContent
      v-bind="$attrs"
      class="cu-tooltip"
      :side="side"
      :align="align"
      :align-offset="alignOffset"
      :side-offset="sideOffset"
      :collision-padding="8"
      ><slot /><TooltipArrow class="cu-tooltip-arrow" :width="11" :height="5" /></TooltipContent
  ></TooltipPortal>
</template>
