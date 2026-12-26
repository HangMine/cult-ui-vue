var e=`<script setup lang="ts">
import { HeroDithering } from 'cult-ui-vue'
<\/script>
<template>
  <HeroDithering
    title="Pixel signals."
    subtitle="Small details."
    description="Turn a quiet surface into a field of moving pixels. Tune the pattern, scale and color for your next Vue project."
    :desktop-shader-props="{ colorFront: '#36c9ff', shape: 'swirl' }"
    :tech-stack="[
      { name: 'Vue', version: '3' },
      { name: 'WebGL', version: '2' },
    ]"
    :cta-props="{ label: 'Explore effects', href: '#/dither-image', target: '_self' }"
  />
</template>
`;export{e as default};