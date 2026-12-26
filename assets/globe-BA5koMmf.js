var e=`<script lang="ts">
export { default as DefaultShowcaseGlobe } from '../shared/DefaultShowcaseGlobe.vue'
export {
  showcaseDefaultMarkers,
  showcaseDefaultArcs,
  stickerMarkers,
  liveMarkers,
  interactiveMarkers,
  polaroidMarkers,
  pulseMarkers,
  barMarkers,
  analyticsMarkers,
  flightArcs,
  flightMarkers,
  labelMarkers,
  satelliteMarkers,
  cdnMarkers,
  cdnArcs,
  weatherMarkers,
  showcaseConfigs,
  showcases,
  getShowcaseMarkers,
  getShowcaseArcs,
} from '../shared/globe-presets'
<\/script>
<script setup lang="ts">
import DefaultShowcaseGlobe from '../shared/DefaultShowcaseGlobe.vue'
const {
  title = 'Cult Pro',
  headingSubtitle = 'Sections you can ship today.',
  globeSize = 460,
} = defineProps<{
  srTitle?: string
  title?: string
  headingSubtitle?: string
  subtitle?: string
  orbitPhrase?: string
  globeSize?: number
  hideEyebrow?: boolean
}>()
<\/script>
<template>
  <section class="cu-planet-hero" :aria-label="srTitle || title">
    <div class="cu-planet-layout">
      <div>
        <p v-if="!hideEyebrow" class="cu-planet-brow">
          <slot name="eyebrow">From the registry · globe hero</slot>
        </p>
        <h2 data-slot="marketing-hero-globe-heading">
          <span v-for="(line, n) in [title, headingSubtitle]" :key="n"
            ><span
              v-for="(word, i) in line.split(' ')"
              :key="i"
              :style="{ animationDelay: i * 0.07 + n * 0.14 + 's' }"
              >{{ word }}{{ ' ' }}</span
            ></span
          >
        </h2>
        <div v-if="subtitle || $slots.default" class="cu-planet-subtitle">
          <slot>{{ subtitle }}</slot>
        </div>
      </div>
      <DefaultShowcaseGlobe
        :globe-size="globeSize"
        hide-center-title
        :orbit-phrase="orbitPhrase"
        :title="title"
      />
    </div>
  </section>
</template>
`;export{e as default};