var e=`<script setup lang="ts">
import { AppleKeyboard } from 'cult-ui-vue'
import { ref } from 'vue'
const last = ref('')
<\/script>
<template>
  <div style="width: min(100%, 780px); display: grid; gap: 20px; justify-items: center">
    <AppleKeyboard @press="last = $event" /><output style="font: 500 13px var(--cu-mono)">{{
      last || 'Press a key'
    }}</output>
  </div>
</template>
`;export{e as default};