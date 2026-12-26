var e=`<script setup lang="ts">
import { HaloInput, HaloTextarea } from 'cult-ui-vue'
import { Mail } from '@lucide/vue'
<\/script>
<template>
  <div style="display: grid; gap: 12px; width: min(280px, 100%)">
    <HaloInput aria-label="Email" placeholder="Your email"
      ><template #leading><Mail :size="16" /></template
    ></HaloInput>
    <HaloTextarea aria-label="Notes" placeholder="Leave a note…" :rows="3" />
  </div>
</template>
`;export{e as default};