var e=`<script setup lang="ts">
import { HeroStaticRadialGradient } from 'cult-ui-vue'
<\/script>
<template>
  <HeroStaticRadialGradient
    title="Soft gradients."
    subtitle="Fine grain."
    description="Blend a vivid palette with a touch of grain. A static composition for interfaces that need room to breathe."
    :desktop-shader-props="{ grainOverlay: 0.32, radius: 0.9 }"
    :tech-stack="[
      { name: 'Vue', version: '3' },
      { name: 'WebGL', version: '2' },
    ]"
    :cta-props="{ label: 'Explore effects', href: '#/bg-image-texture', target: '_self' }"
  />
</template>
`;export{e as default};