var e=`<script setup lang="ts">
import { ShaderLensBlur } from 'cult-ui-vue'
import { ref } from 'vue'
const variation = ref(3)
<\/script>
<template>
  <div style="display: grid; width: min(100%, 540px); justify-items: center; gap: 16px">
    <ShaderLensBlur :config="{ variation, height: '305px' }" style="border-radius: 15px" />
    <input
      v-model.number="variation"
      min="0"
      max="3"
      step="1"
      type="range"
      aria-label="Variation"
      style="accent-color: currentColor"
    />
  </div>
</template>
`;export{e as default};