var e=`<script setup lang="ts">
import { TextureButton } from 'cult-ui-vue'
import { Check, Bookmark, Heart } from '@lucide/vue'
import { ref } from 'vue'
const saved = ref(false),
  liked = ref(true)
<\/script>
<template>
  <div class="cu-inline">
    <TextureButton :variant="saved ? 'secondary' : 'primary'" @click="saved = !saved"
      ><Check v-if="saved" :size="16" /><Bookmark v-else :size="16" />{{
        saved ? 'Saved' : 'Save preset'
      }}</TextureButton
    ><TextureButton
      variant="icon"
      size="icon"
      aria-label="Favorite"
      :aria-pressed="liked"
      @click="liked = !liked"
      ><Heart :fill="liked ? '#ff4d63' : 'none'" :size="17"
    /></TextureButton>
  </div>
</template>
`;export{e as default};