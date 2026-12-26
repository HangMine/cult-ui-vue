var e=`<script setup lang="ts">
import { NeumorphButton } from 'cult-ui-vue'
import { ref, onBeforeUnmount } from 'vue'
const loading = ref(false)
let timer: ReturnType<typeof setTimeout>
function submit() {
  clearTimeout(timer)
  loading.value = true
  timer = setTimeout(() => (loading.value = false), 1400)
}
onBeforeUnmount(() => clearTimeout(timer))
<\/script>
<template>
  <div class="cu-inline">
    <NeumorphButton size="small" @click="loading = false">Cancel</NeumorphButton
    ><NeumorphButton size="small" intent="primary" :loading="loading" @click="submit"
      >Confirm</NeumorphButton
    >
  </div>
</template>
`;export{e as default};