var e=`<script setup lang="ts">
import { RollingNumber } from 'cult-ui-vue'
import { Plus, Minus } from '@lucide/vue'
import { ref } from 'vue'
const amount = ref(12480)
<\/script>
<template>
  <div class="cu-inline">
    <button class="cu-icon-btn" aria-label="Subtract" @click="amount -= 257">
      <Minus :size="17" /></button
    ><strong style="min-width: 7ch; text-align: center; font-size: 32px; letter-spacing: -0.04em"
      ><RollingNumber :value="amount" /></strong
    ><button class="cu-icon-btn" aria-label="Add" @click="amount += 257"><Plus :size="17" /></button>
  </div>
</template>
`;export{e as default};