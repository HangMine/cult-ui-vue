var e=`<script setup lang="ts">
import { EnhancedGlowingButton } from 'cult-ui-vue'
import { ref } from 'vue'
const color = ref('#ffaa81')
<\/script>
<template>
  <EnhancedGlowingButton
    text="Explore collection"
    :glow-color="color"
    background-color="#171719"
    text-color="white"
    @click="color = color === '#ffaa81' ? '#56f9cc' : '#ffaa81'"
  />
</template>
`;export{e as default};