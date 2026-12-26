var e=`<script setup lang="ts">
import { HaloButton } from 'cult-ui-vue'
import { ref, onUnmounted } from 'vue'
import { ArrowUpRight } from '@lucide/vue'
const busy = ref(false),
  done = ref(false)
let timer: ReturnType<typeof setTimeout>
function deploy() {
  busy.value = true
  timer = setTimeout(() => {
    busy.value = false
    done.value = !done.value
  }, 1650)
}
onUnmounted(() => clearTimeout(timer))
<\/script>
<template>
  <HaloButton :is-loading="busy" loading-text="Deploying…" @click="deploy">
    <template #leading><ArrowUpRight :size="16" /></template>{{ done ? 'Deployed' : 'Deploy project' }}
  </HaloButton>
</template>
`;export{e as default};