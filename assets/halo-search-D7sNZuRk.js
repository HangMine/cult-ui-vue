var e=`<script setup lang="ts">
import { HaloSearchInput } from 'cult-ui-vue'
import { ref, onBeforeUnmount } from 'vue'
const query = ref(''),
  loading = ref(false),
  status = ref('')
let timer: ReturnType<typeof setTimeout>
function search(value: string) {
  loading.value = true
  clearTimeout(timer)
  timer = setTimeout(() => {
    const hits = ['Halo Button', 'Halo Card', 'LightBoard', 'Dock', 'Prompt Composer'].filter((v) =>
      v.toLowerCase().includes(value.toLowerCase()),
    )
    status.value = hits.join(' · ') || 'No matches'
    loading.value = false
  }, 650)
}
onBeforeUnmount(() => clearTimeout(timer))
<\/script>
<template>
  <div style="display: grid; width: min(100%, 410px); gap: 9px">
    <HaloSearchInput v-model="query" :is-loading="loading" @search="search" @clear="status = ''" />
    <small v-if="status" role="status" style="font-size: 12px; opacity: 0.7; padding: 0 14px">{{
      status
    }}</small>
  </div>
</template>
`;export{e as default};