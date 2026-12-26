var e=`<script setup lang="ts">
import { BgAnimateButton } from 'cult-ui-vue'
import { Sparkles } from '@lucide/vue'
import { ref } from 'vue'
const colors = ['candy', 'ocean', 'forest', 'sunrise', 'sunset', 'nebula'] as const
const current = ref(0)
<\/script>
<template>
  <BgAnimateButton :gradient="colors[current]" @click="current = (current + 1) % colors.length"
    ><Sparkles :size="16" />Try another</BgAnimateButton
  >
</template>
`;export{e as default};