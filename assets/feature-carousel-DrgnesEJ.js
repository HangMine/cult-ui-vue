var e=`<script setup lang="ts">
import { FeatureCarousel } from 'cult-ui-vue'
import { featureImages } from '../src/demo/feature-images'
const steps = [
  {
    name: 'Capture',
    title: 'Signal & motion.',
    description: 'Explore the collection in Vue 3.',
  },
  {
    name: 'Compose',
    title: 'Make it your own',
    description: 'Pick a region and place it on a globe.',
  },
  {
    name: 'Connect',
    title: 'Around the world.',
    description: 'Drag the planet to follow connections across six cities.',
  },
  {
    name: 'Polish',
    title: 'Light & form.',
    description: 'Set the glow, then try the loading and success states.',
  },
]
<\/script>
<template>
  <FeatureCarousel
    title="From prototype to product"
    description="A tour of the component collection"
    :interval="6000"
    :steps="steps"
    :image="featureImages"
  />
</template>
`;export{e as default};