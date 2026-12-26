var e=`<script setup lang="ts">
import { IPhone17ProMax } from 'cult-ui-vue'
import { ref } from 'vue'
const sizes = ['default', 'compact', 'expanded', 'large', 'ultra'] as const,
  colors = ['graphite', 'silver', 'gold', 'blue'] as const
const size = ref<(typeof sizes)[number]>('default'),
  frame = ref<(typeof colors)[number]>('gold')
<\/script>
<template>
  <div style="display: grid; justify-items: center; gap: 20px; width: 100%">
    <IPhone17ProMax :frame-color="frame" v-model:dynamic-island-size="size" />
    <div class="cu-inline" style="justify-content: center">
      <select class="cu-action cu-subtle" v-model="size" aria-label="Island size">
        <option v-for="v in sizes" :key="v">{{ v }}</option>
      </select>
      <select class="cu-action cu-subtle" v-model="frame" aria-label="Frame color">
        <option v-for="v in colors" :key="v">{{ v }}</option>
      </select>
    </div>
  </div>
</template>
`;export{e as default};