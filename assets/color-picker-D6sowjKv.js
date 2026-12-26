var e=`<script setup lang="ts">
import { ColorPicker } from 'cult-ui-vue'
import { ref } from 'vue'
const color = ref('#7254E2')
<\/script>
<template>
  <div style="display: grid; width: min(100%, 252px); gap: 12px">
    <div
      :style="{
        background:
          'linear-gradient(145deg, color-mix(in srgb, ' + color + ' 52%, white), ' + color + ')',
        height: '116px',
        borderRadius: '18px',
        boxShadow: 'inset 0 0 0 1px #0001,0 10px 20px #10132219',
      }"
    />
    <ColorPicker v-model="color" format="hex" />
  </div>
</template>
`;export{e as default};