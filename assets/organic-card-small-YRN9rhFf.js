var e=`<script setup lang="ts">
import {
  OrganicCard,
  OrganicCardBand,
  OrganicCardBody,
  OrganicCardImage,
  OrganicCardTitle,
  OrganicCardFooter,
  OrganicCardFooterLabel,
  OrganicCardFooterIcon,
} from './organic-card'
withDefaults(
  defineProps<{
    image: string
    imageAlt?: string
    category: string
    date: string
    title: string
    href?: string
    surfaceColor?: string
  }>(),
  { imageAlt: '', surfaceColor: 'light-dark(#f0eee9,#2d2c2a)' },
)
<\/script>
<template>
  <OrganicCard class="cu-organic-small" :background-color="surfaceColor" :href="href">
    <OrganicCardBody>
      <OrganicCardImage :src="image" :alt="imageAlt" />
      <OrganicCardTitle>{{ title }}</OrganicCardTitle>
    </OrganicCardBody>
    <OrganicCardBand />
    <OrganicCardFooter
      ><OrganicCardFooterLabel>{{ category }} · {{ date }}</OrganicCardFooterLabel
      ><OrganicCardFooterIcon
    /></OrganicCardFooter>
  </OrganicCard>
</template>
`;export{e as default};