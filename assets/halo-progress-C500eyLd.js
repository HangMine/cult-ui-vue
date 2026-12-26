var e=`<script setup lang="ts">
import { HaloProgress } from 'cult-ui-vue'
import { ref } from 'vue'
const value = ref(67)
<\/script>
<template>
  <div style="width: min(290px, 100%); display: grid; gap: 18px">
    <HaloProgress label="Uploading assets" :value="value" show-value />
    <input type="range" aria-label="Upload progress" v-model.number="value" min="0" max="100" />
  </div>
</template>
`;export{e as default};