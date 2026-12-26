var e=`<script setup lang="ts">
import { IntroDisclosure } from 'cult-ui-vue'
import { ref, useTemplateRef } from 'vue'
import { Sparkles, Search, Bookmark, FileCode } from '@lucide/vue'
const intro = useTemplateRef('intro'),
  open = ref(false)
const icons = [Search, Bookmark, FileCode],
  colors = ['#c3cdf9', '#ffc39e', '#b1f4d5']
const steps = [
  {
    title: 'Find a component',
    short_description: 'Discover',
    full_description: 'Search by name, category, or exported component.',
  },
  {
    title: 'Make a shortlist',
    short_description: 'Save',
    full_description: 'Bookmark components to keep them in your local collection.',
  },
  {
    title: 'Open the code',
    short_description: 'Build',
    full_description: 'Copy a Vue example or inspect its source.',
  },
]
<\/script>
<template>
  <button class="cu-action" @click="intro?.showFeature()"><Sparkles :size="16" />What's new?</button>
  <IntroDisclosure ref="intro" v-model:open="open" :steps="steps" feature-id="studio-intro">
    <template #preview="{ index }"
      ><div
        :style="{
          display: 'grid',
          placeItems: 'center',
          height: '155px',
          borderRadius: '15px',
          background: colors[index],
          color: '#262432',
        }"
      >
        <component :is="icons[index]" :size="62" :stroke-width="1.4" /></div
    ></template>
  </IntroDisclosure>
</template>
`;export{e as default};