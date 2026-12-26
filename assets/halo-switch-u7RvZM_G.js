var e=`<script setup lang="ts">
import { HaloSwitch } from 'cult-ui-vue'
import { ref } from 'vue'
const enabled = ref(true)
<\/script>
<template>
  <label style="display: flex; align-items: center; gap: 14px; font-size: 14px; font-weight: 500">
    <HaloSwitch v-model="enabled" aria-label="Live updates" />Live updates
  </label>
</template>
`;export{e as default};