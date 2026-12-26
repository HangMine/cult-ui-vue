var e=`<script lang="ts">
import { landscapes } from '../shared/scenery'
export const defaultFlutedGlassProps = {
  width: 1280,
  height: 720,
  image: landscapes[1],
  colorBack: '#00000000',
  colorShadow: '#000',
  colorHighlight: '#fff',
  size: 0.5,
  shadows: 0.25,
  highlights: 0.1,
  shape: 'lines',
  angle: 0,
  distortionShape: 'prism',
  distortion: 0.5,
  shift: 0,
  stretch: 0,
  blur: 0,
  edges: 0.25,
  margin: 0,
  grainMixer: 0,
  grainOverlay: 0,
  fit: 'cover',
} as const
<\/script>
<script setup lang="ts">
import { ref, computed, onMounted, shallowRef, watch } from 'vue'
import {
  flutedGlassFragmentShader,
  GlassDistortionShapes,
  GlassGridShapes,
  type GlassDistortionShape,
  type GlassGridShape,
} from '@paper-design/shaders'
import ShaderLayer from '../shared/ShaderLayer.vue'
import { sizing, shaderColor } from '../shared/shader'
const p = withDefaults(
  defineProps<{
    width?: number
    height?: number
    image?: string | HTMLImageElement
    colorBack?: string
    colorShadow?: string
    colorHighlight?: string
    size?: number
    shadows?: number
    highlights?: number
    shape?: GlassGridShape
    angle?: number
    distortionShape?: GlassDistortionShape
    distortion?: number
    shift?: number
    stretch?: number
    blur?: number
    edges?: number
    grainMixer?: number
    grainOverlay?: number
    fit?: 'none' | 'cover' | 'contain'
    scale?: number
    rotation?: number
    originX?: number
    originY?: number
    offsetX?: number
    offsetY?: number
    worldWidth?: number
    worldHeight?: number
    margin?: number
    marginLeft?: number
    marginRight?: number
    marginTop?: number
    marginBottom?: number
    className?: string
    maxPixelCount?: number
  }>(),
  defaultFlutedGlassProps,
)
const emit = defineEmits<{ load: []; error: [reason: unknown] }>()
const source = shallowRef<HTMLImageElement>(),
  ready = ref(false)
const imageSrc = computed(() => (typeof p.image === 'string' ? p.image : p.image.src))
onMounted(() =>
  watch(
    () => p.image,
    (value, _, cleanup) => {
      source.value = undefined
      ready.value = false
      let alive = true
      cleanup(() => (alive = false))
      const image = typeof value === 'string' ? new Image() : value
      if (typeof value === 'string') {
        image.crossOrigin = 'anonymous'
        image.src = value
      }
      void image
        .decode()
        .then(() => {
          if (alive) source.value = image
        })
        .catch((e) => {
          if (alive) emit('error', e)
        })
    },
    { immediate: true },
  ),
)
const uniforms = computed(() => ({
  ...sizing(p),
  u_image: source.value,
  u_colorBack: shaderColor(p.colorBack),
  u_colorShadow: shaderColor(p.colorShadow),
  u_colorHighlight: shaderColor(p.colorHighlight),
  u_shadows: p.shadows,
  u_size: p.size,
  u_angle: p.angle,
  u_distortion: p.distortion,
  u_shift: p.shift,
  u_blur: p.blur,
  u_edges: p.edges,
  u_marginLeft: p.marginLeft ?? p.margin,
  u_marginRight: p.marginRight ?? p.margin,
  u_marginTop: p.marginTop ?? p.margin,
  u_marginBottom: p.marginBottom ?? p.margin,
  u_stretch: p.stretch,
  u_distortionShape: GlassDistortionShapes[p.distortionShape],
  u_shape: GlassGridShapes[p.shape],
  u_highlights: p.highlights,
  u_grainMixer: p.grainMixer,
  u_grainOverlay: p.grainOverlay,
}))
function onReady() {
  ready.value = true
  emit('load')
}
function onFallback(reason: unknown) {
  ready.value = false
  emit('error', reason)
}
<\/script>
<template>
  <div
    class="cu-fluted-glass"
    :class="className"
    :style="{ width: 'min(100%, ' + width + 'px)', aspectRatio: width + '/' + height }"
  >
    <div
      v-if="!ready"
      aria-hidden="true"
      class="cu-overlay cu-fluted-fallback"
      :style="{
        backgroundImage:
          'repeating-linear-gradient(' +
          (90 + angle) +
          'deg,#fff2,transparent 3%,#0003 4%),url(' +
          JSON.stringify(imageSrc) +
          ')',
      }"
    />
    <ShaderLayer
      v-if="source"
      :fragment="flutedGlassFragmentShader"
      :uniforms="uniforms"
      :speed="0"
      :max-pixels="maxPixelCount"
      @ready="onReady"
      @fallback="onFallback"
    />
    <slot />
  </div>
</template>
`;export{e as default};