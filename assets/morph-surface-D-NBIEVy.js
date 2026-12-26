var e=`<script setup lang="ts">
import { MorphSurface } from 'cult-ui-vue'
const notes: string[] = []
async function save(data: FormData) {
  notes.push(String(data.get('message')))
}
<\/script>
<template>
  <MorphSurface collapsed-width="auto" trigger-label="Send feedback" :on-submit="save" />
</template>
`;export{e as default};