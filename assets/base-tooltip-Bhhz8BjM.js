var e=`<script setup lang="ts">
import { BaseTooltip } from 'cult-ui-vue'
import { ref } from 'vue'
import { Star } from '@lucide/vue'
const favorite = ref(false)
<\/script>
<template>
  <BaseTooltip text="Add to favorites"
    ><button
      type="button"
      class="cu-action"
      aria-label="Favorite"
      :aria-pressed="favorite"
      @click="favorite = !favorite"
    >
      <Star :size="17" :fill="favorite ? 'currentColor' : 'transparent'" /></button
  ></BaseTooltip>
</template>
`;export{e as default};