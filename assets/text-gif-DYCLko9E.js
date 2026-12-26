var e=`<script setup lang="ts">
import { TextGif } from 'cult-ui-vue'
import { computed, ref, onMounted } from 'vue'
import { usePreferredReducedMotion } from '@vueuse/core'
const motion = usePreferredReducedMotion()
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})
const texture = computed(() => {
  const shift =
    !mounted.value || motion.value === 'reduce'
      ? ''
      : '<animateTransform attributeName="gradientTransform" type="translate" values="-1 0;0 0;1 0" dur="4s" repeatCount="indefinite"/>'
  return (
    'data:image/svg+xml,' +
    encodeURIComponent(
      \`<svg viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient spreadMethod="repeat" x2=".55" y2=".25" id="g"><stop stop-color="#1b47d9"/><stop offset=".23" stop-color="#38d6bf"/><stop offset=".48" stop-color="#a941cc"/><stop offset=".69" stop-color="#fd5f66"/><stop offset="1" stop-color="#1b47d9"/>\${shift}</linearGradient></defs><rect width="300" height="110" fill="url(#g)"/></svg>\`,
    )
  )
})
<\/script>
<template>
  <TextGif :gif-url="texture" text="WAVE" size="xxl" weight="black" />
</template>
`;export{e as default};