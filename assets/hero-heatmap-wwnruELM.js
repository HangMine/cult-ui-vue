var e=`<script setup lang="ts">
import { HeroHeatmap } from 'cult-ui-vue'
<\/script>
<template>
  <HeroHeatmap
    title="Heat signature."
    subtitle="One symbol."
    description="Transform a transparent mark into a glowing field. Adjust the contour and let the colors travel."
    :inner-glow="0.55"
    :outer-glow="0.45"
    :tech-stack="[
      { name: 'Vue', version: '3' },
      { name: 'WebGL', version: '2' },
    ]"
    :cta-props="{ label: 'Explore effects', href: '#/hero-liquid-metal', target: '_self' }"
  />
</template>
`;export{e as default};