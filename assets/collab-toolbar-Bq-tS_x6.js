var e=`<script setup lang="ts">
import { CollabToolbar } from 'cult-ui-vue'
import { ref } from 'vue'
const active = ref<
  | 'desktop'
  | 'phone'
  | 'compass'
  | 'chat'
  | 'layers'
  | 'upload'
  | 'chrome'
  | 'inbox'
  | 'toggle'
  | 'menu'
>('desktop')
<\/script>
<template>
  <div style="display: grid; justify-items: center; gap: 16px">
    <CollabToolbar
      v-model="active"
      :groups="[['desktop', 'phone', 'compass'], 'avatars', ['chat', 'layers', 'upload']]"
      :avatars="[
        { name: 'Jason Kim', color: '#3882bb' },
        { name: 'Nikki Li', color: '#df7142' },
        { name: 'Hiba', color: '#21a597' },
      ]"
    />
    <small role="status">Selected · {{ active }}</small>
  </div>
</template>
`;export{e as default};