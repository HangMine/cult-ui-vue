var e=`<script setup lang="ts">
import { useId } from 'vue'
withDefaults(
  defineProps<{ className?: string; frequency?: number; scale?: number; opacity?: number }>(),
  { frequency: 0.12, scale: 30, opacity: 1 },
)
const id = 'cu-warp-' + useId()
<\/script>
<template>
  <div class="cu-overlay cu-distortion" :class="className" :style="{ opacity }" aria-hidden="true">
    <svg width="0" height="0">
      <defs>
        <filter :id="id" color-interpolation-filters="sRGB">
          <feTurbulence
            type="fractalNoise"
            :baseFrequency="frequency + ' ' + frequency"
            :numOctaves="1"
            result="warp"
          />
          <feDisplacementMap
            xChannelSelector="R"
            yChannelSelector="G"
            :scale="scale"
            in="SourceGraphic"
            in2="warp"
          />
        </filter>
      </defs>
    </svg>
    <div class="cu-glass-noise" :style="{ filter: 'url(#' + id + ')' }" />
  </div>
</template>
`;export{e as default};