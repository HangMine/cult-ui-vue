var e=`<script setup lang="ts">
import { ShiftCard } from 'cult-ui-vue'
import { Layers, Check } from '@lucide/vue'
import { ref } from 'vue'
const selected = ref(false)
<\/script>
<template>
  <ShiftCard>
    <template #topContent
      ><span style="font-size: 14px; font-weight: 600">Your subscription</span></template
    >
    <template #middleContent
      ><div style="display: grid; place-items: center; gap: 12px">
        <Layers :size="56" color="#6b68e5" /><strong style="font-size: 26px">Studio</strong>
      </div></template
    >
    <template #topAnimateContent
      ><div style="display: grid; gap: 12px; font-size: 14px">
        <b>Studio includes</b
        ><span
          v-for="x in ['Unlimited projects', 'More storage', 'Shared team library']"
          :key="x"
          class="cu-inline"
          ><Check :size="16" color="#0f9f73" />{{ x }}</span
        >
      </div></template
    >
    <template #bottomContent
      ><button class="cu-action" style="width: 100%" @click="selected = !selected">
        {{ selected ? 'Selected' : 'Choose Studio' }}
      </button></template
    >
  </ShiftCard>
</template>
`;export{e as default};