var e=`<script lang="ts">
export { GridBeamCanvas, GridBeamDividers, GridBeamContent, useGridBeam } from '../shared/gridBeam'
export { PALETTES, resolveGridBeamPalette } from '../shared/beams'
<\/script>
<script setup lang="ts">
import { GridBeamDividers, GridBeamContent, useGridBeam } from '../shared/gridBeam'
import type { UseGridBeamOptions } from '../shared/beams'
const p = withDefaults(
  defineProps<
    UseGridBeamOptions & { borderRadius?: number; className?: string; dividerStroke?: string }
  >(),
  { active: true, breathe: true, theme: 'dark', duration: 3, colorVariant: 'colorful', strength: 1 },
)
const { rows: r, cols: c, canvasRef } = useGridBeam(p)
<\/script>
<template>
  <div
    class="cu-grid-beam"
    :class="className"
    :style="{ borderRadius: borderRadius + 'px' }"
    data-slot="grid-beam"
  >
    <GridBeamDividers :divider-stroke="dividerStroke" :rows="r" :cols="c" />
    <canvas ref="canvasRef" class="cu-artboard" aria-hidden="true" />
    <GridBeamContent><slot /></GridBeamContent>
  </div>
</template>
`;export{e as default};