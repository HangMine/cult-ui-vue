var e=`<script setup lang="ts">
import { HaloPolishedNotification } from 'cult-ui-vue'
import { ref } from 'vue'
const shown = ref(true)
<\/script>
<template>
  <HaloPolishedNotification
    v-if="shown"
    title="Update available"
    description="The latest version is ready to install."
    @dismiss="shown = false"
  />
  <button v-else type="button" class="cu-action" @click="shown = true">Show notification</button>
</template>
`;export{e as default};