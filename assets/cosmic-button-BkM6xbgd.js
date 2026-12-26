var e=`<script setup lang="ts">
import { CosmicButton } from 'cult-ui-vue'
import { Orbit } from '@lucide/vue'
import { ref } from 'vue'
const active = ref(false)
<\/script>
<template>
  <CosmicButton as="button" @click="active = !active"
    ><Orbit :size="17" />{{ active ? 'In orbit' : 'Launch app' }}</CosmicButton
  >
</template>
`;export{e as default};