var e=`<script setup lang="ts">
import { OrganicButton } from 'cult-ui-vue'
import { Plus, Check } from '@lucide/vue'
import { ref } from 'vue'
const added = ref(false)
<\/script>
<template>
  <OrganicButton
    :label="added ? 'Added to library' : 'Add to library'"
    :variant-color="added ? 'dither' : 'primary'"
    :icon="added ? Check : Plus"
    @click="added = !added"
  />
</template>
`;export{e as default};