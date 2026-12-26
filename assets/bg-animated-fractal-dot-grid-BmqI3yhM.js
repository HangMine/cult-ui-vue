var e=`<script setup lang="ts">
import CanvasFractalGrid from './canvas-fractal-grid.vue'
import type { FractalGridProps } from '../shared/fractal'
const props = withDefaults(defineProps<FractalGridProps>(), {
  enableNoise: true,
  enableMouseGlow: true,
})
<\/script>
<template><CanvasFractalGrid v-bind="props" :enable-gradient="false" /></template>
`;export{e as default};