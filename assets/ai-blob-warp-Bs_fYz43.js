var e=`<script setup lang="ts">
import { computed } from 'vue'
import { warpFragmentShader, WarpPatterns, type WarpParams } from '@paper-design/shaders'
import ShaderLayer from '../shared/ShaderLayer.vue'
import { sizing, colorList } from '../shared/shader'
const p = withDefaults(
  defineProps<{
    warpProps?: WarpParams & { width?: number; height?: number; className?: string }
    pulseDurationSec?: number
    size?: number | string
  }>(),
  { pulseDurationSec: 5.2, size: 48 },
)
const size = computed(() => (typeof p.size === 'number' ? p.size + 'px' : p.size))
const config = computed(() => ({
  colors: ['#ff0080', '#7928ca', '#00d4ff', '#0070f3'],
  distortion: 0.25,
  proportion: 0.54,
  scale: 0.2,
  shape: 'checks' as const,
  shapeScale: 1,
  softness: 1,
  speed: 1,
  swirl: 0.8,
  swirlIterations: 10,
  ...p.warpProps,
}))
const uniforms = computed(() => {
  const w = config.value
  return {
    ...sizing(w),
    ...colorList(w.colors, 10),
    u_distortion: w.distortion,
    u_proportion: w.proportion,
    u_shape: WarpPatterns[w.shape],
    u_shapeScale: w.shapeScale,
    u_softness: w.softness,
    u_swirl: w.swirl,
    u_swirlIterations: w.swirlIterations,
  }
})
<\/script>
<template>
  <div
    class="cu-blob"
    :style="{ width: size, height: size, '--cu-blob-pulse': pulseDurationSec + 's' }"
  >
    <div class="cu-blob-lens">
      <ShaderLayer
        :class="warpProps?.className"
        :fragment="warpFragmentShader"
        :uniforms="uniforms"
        :speed="config.speed"
        :frame="config.frame"
        :fallback="
          'conic-gradient(from 50deg,' + config.colors.join(',') + ',' + config.colors[0] + ')'
        "
      />
    </div>
  </div>
</template>
`;export{e as default};