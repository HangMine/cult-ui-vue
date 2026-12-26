var e=`<script lang="ts">
export { TooltipProvider, TooltipRoot as Tooltip, TooltipTrigger } from 'reka-ui'
export { default as TooltipContent } from '../shared/TooltipContent.vue'
<\/script>
<script setup lang="ts">
import { TooltipRoot, TooltipTrigger, TooltipProvider } from 'reka-ui'
import Content from '../shared/TooltipContent.vue'
withDefaults(
  defineProps<{
    text?: string
    delayDuration?: number
    side?: 'top' | 'bottom' | 'left' | 'right'
    sideOffset?: number
    align?: 'start' | 'center' | 'end'
    alignOffset?: number
  }>(),
  { delayDuration: 200, side: 'top', sideOffset: 6 },
)
<\/script>
<template>
  <TooltipProvider :delay-duration="delayDuration">
    <TooltipRoot
      ><TooltipTrigger as-child><slot /></TooltipTrigger
      ><Content :side="side" :side-offset="sideOffset" :align="align" :align-offset="alignOffset"
        ><slot name="content">{{ text }}</slot></Content
      ></TooltipRoot
    >
  </TooltipProvider>
</template>
`;export{e as default};