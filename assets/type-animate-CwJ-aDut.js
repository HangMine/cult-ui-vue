var e=`<script setup lang="ts">
import Typewriter from './typewriter.vue'
import { prompts } from '../shared/type-prompts'
withDefaults(defineProps<{ texts?: string[]; baseText?: string; delay?: number }>(), {
  texts: () => prompts,
  baseText: 'Create a ',
  delay: 1,
})
<\/script>
<template>
  <div class="cu-animated-container">
    <slot><Typewriter :texts="texts" :base-text="baseText" :delay="delay" /></slot>
  </div>
</template>
`;export{e as default};