<script setup lang="ts">
import { computed, shallowRef, ref, watch } from 'vue'
import { useVisible } from './motion'
import { type HeroShader, type HeroShaderParams, prepareHeroMask } from './hero-shader'
import ShaderLayer from './ShaderLayer.vue'

const props = defineProps<{ shader: HeroShader; options: HeroShaderParams }>()
const root = ref<HTMLDivElement | null>(null)
const visible = useVisible(root)
const mask = shallowRef<HTMLImageElement>()
const source = computed(() => {
  if (!props.shader.process || props.options.shape) return ''
  const image = props.options.image
  return typeof image === 'string' ? image : (image?.src ?? '')
})
watch([source, visible, () => props.shader], async ([url, show, shader], old, cleanup) => {
  if (url !== old[0] || shader !== old[2]) mask.value = undefined
  if (!show || !url || mask.value || typeof WebGL2RenderingContext === 'undefined') return
  let live = true
  cleanup(() => {
    live = false
  })
  try {
    const image = await prepareHeroMask(shader, url)
    if (live) mask.value = image
  } catch {
    /* Keep the CSS fallback for malformed or inaccessible masks. */
  }
})
const ready = computed(() => !source.value || !!mask.value)
const uniforms = computed(() => props.shader.uniforms(props.options, mask.value))
// Keep the bundled silhouette while loading or when WebGL is unavailable.
const bundled = computed(() => !!source.value && source.value === props.shader.desktop.image)
const thermal = computed(() => bundled.value && props.shader.slug === 'hero-heatmap')
const size = computed(() => (props.options.scale ?? 0.93) * 100 + '%')
const polish = computed(
  () =>
    bundled.value &&
    props.shader.slug === 'hero-liquid-metal' &&
    !props.options.rotation &&
    !props.options.offsetX &&
    !props.options.offsetY &&
    props.options.fit === 'contain' &&
    props.options.colorBack === '#ffffff00',
)
const fallback = computed(() => {
  if (bundled.value) {
    if (thermal.value)
      return 'radial-gradient(ellipse, #1151ea6b, transparent 61%) ' + props.options.colorBack
    const backdrop = 'radial-gradient(ellipse 37% 4% at 50% 80%, #325e5157, transparent)'
    return (
      'url("' +
      source.value +
      '") center / ' +
      size.value +
      ' ' +
      size.value +
      ' no-repeat, ' +
      backdrop
    )
  }
  return props.options.colors?.length
    ? 'radial-gradient(circle,' + props.options.colors.join(',') + ')'
    : props.shader.fallback
})
</script>
<template>
  <div
    ref="root"
    class="cu-hero-canvas"
    :data-effect="shader.slug"
    :data-polish="polish || undefined"
    :style="[options.style, { background: !ready || polish ? fallback : undefined }]"
  >
    <ShaderLayer
      v-if="ready"
      :fragment="bundled && shader.bundledFragment ? shader.bundledFragment : shader.fragment"
      :uniforms="uniforms"
      :speed="options.speed ?? 0"
      :frame="options.frame"
      :fallback="fallback"
      :min-pixel-ratio="options.minPixelRatio"
      :max-pixels="options.maxPixelCount"
    />
    <div v-if="thermal" class="cu-hero-thermal" aria-hidden="true">
      <div :style="{ maskImage: 'url(&quot;' + source + '&quot;)', maskSize: size + ' ' + size }" />
    </div>
  </div>
</template>
