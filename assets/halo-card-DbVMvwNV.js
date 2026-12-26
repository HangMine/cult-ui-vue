var e=`<script setup lang="ts">
import {
  HaloCard,
  HaloCardHeader,
  HaloCardTitle,
  HaloCardAction,
  HaloCardDescription,
  HaloCardContent,
  HaloCardFooter,
  HaloCardButton,
} from 'cult-ui-vue'
import { ref } from 'vue'
import { Cloud } from '@lucide/vue'
const saved = ref(false),
  heights = ref(
    Array.from({ length: 34 }, (_, i) =>
      Math.round(57 + 20 * Math.sin(i * 0.6) + 19 * Math.sin(i * 2)),
    ),
  )
function refresh() {
  heights.value = heights.value.slice(6).concat(heights.value.slice(0, 6))
}
<\/script>
<template>
  <HaloCard style="width: min(100%, 344px)">
    <HaloCardHeader
      ><HaloCardTitle>Production</HaloCardTitle><HaloCardAction><Cloud :size="19" /></HaloCardAction
      ><HaloCardDescription>Paris · eu-west-3</HaloCardDescription></HaloCardHeader
    >
    <HaloCardContent
      ><div style="display: flex; gap: 3px; align-items: end; height: 55px">
        <span
          v-for="(h, i) in heights"
          :key="i"
          :style="{
            flex: 1,
            borderRadius: '5px',
            background: i < 27 ? '#41be9a' : '#9ca5ed',
            height: h + '%',
          }"
        /></div
    ></HaloCardContent>
    <HaloCardFooter
      ><HaloCardButton variant="secondary" @click="refresh">Refresh</HaloCardButton
      ><HaloCardButton @click="saved = !saved">{{
        saved ? 'Saved' : 'Save report'
      }}</HaloCardButton></HaloCardFooter
    >
  </HaloCard>
</template>
`;export{e as default};