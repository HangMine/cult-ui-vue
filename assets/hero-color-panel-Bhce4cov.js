var e=`<script setup lang="ts">
import { HeroColorPanels } from 'cult-ui-vue'
<\/script>
<template>
  <HeroColorPanels
    title="Color in motion."
    subtitle="Five panels."
    description="Build a spectrum of moving light from a few colors. The layout adapts to the space it has."
    :desktop-shader-props="{ density: 5, angle1: 0.65, speed: 1.75 }"
    :tech-stack="[
      { name: 'Vue', version: '3' },
      { name: 'WebGL', version: '2' },
    ]"
    :cta-props="{ label: 'Explore effects', href: '#/bg-animated-gradient', target: '_self' }"
  />
</template>
`;export{e as default};