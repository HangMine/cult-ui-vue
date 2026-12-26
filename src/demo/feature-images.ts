import board from '../assets/gallery/lightboard.webp'
import flight from '../assets/gallery/dynamic-island.webp'
import map from '../assets/gallery/globe.webp'
import region from '../assets/gallery/halo-select.webp'
import button from '../assets/gallery/halo-button.webp'
import type { FeatureImageSet } from '../components/feature-carousel.vue'

export const featureImages = {
  step1light1: board,
  step1light2: flight,
  step2light1: map,
  step2light2: region,
  step3light: map,
  step4light: button,
  alt: 'Component previews from the Vue gallery',
} satisfies FeatureImageSet
