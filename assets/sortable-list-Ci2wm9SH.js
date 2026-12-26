var e=`<script setup lang="ts">
import { SortableList } from 'cult-ui-vue'
import { ref } from 'vue'
const seed = () => [
  { id: 1, text: 'Choose a palette', description: 'Design', checked: true },
  { id: 2, text: 'Review motion', description: 'Prototype', checked: false },
  { id: 3, text: 'Run accessibility checks', description: 'QA', checked: false },
]
const items = ref(seed())
<\/script>
<template>
  <div style="width: min(100%, 420px); display: grid; gap: 12px">
    <SortableList v-model="items" />
    <div class="cu-inline" style="justify-content: space-between">
      <small style="opacity: 0.8"
        >{{ items.filter((i) => i.checked).length }} of {{ items.length }} complete</small
      >
      <button class="cu-action cu-subtle" @click="items = seed()">Reset</button>
    </div>
  </div>
</template>
`;export{e as default};