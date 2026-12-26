var e=`<script setup lang="ts">
import { BorderBeamButton, BorderBeamIconButton } from 'cult-ui-vue'
import { ArrowRight, Sparkles } from '@lucide/vue'
import { ref } from 'vue'
const n = ref(0),
  colors = ['colorful', 'ocean', 'sunset', 'mono'] as const
<\/script>
<template>
  <div class="cu-inline">
    <BorderBeamButton :color-variant="colors[n]" @click="n = (n + 1) % colors.length"
      ><Sparkles :size="16" />Generate</BorderBeamButton
    ><BorderBeamIconButton
      :color-variant="colors[n]"
      variant="outline"
      aria-label="Next color"
      @click="n = (n + 1) % colors.length"
      ><ArrowRight :size="16"
    /></BorderBeamIconButton>
  </div>
</template>
`;export{e as default};