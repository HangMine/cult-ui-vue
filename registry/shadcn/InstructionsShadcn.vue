<script setup lang="ts">
import { Instructions, type Instruction } from '../items/ai-instructions'
import LibraryPanel from './LibraryPanel.vue'

const instructions = defineModel<Instruction[]>('instructions', { default: () => [] })
const selected = defineModel<string[]>({ default: () => [] })
defineProps<{ label?: string }>()
</script>

<template>
  <Instructions v-model:instructions="instructions" v-model="selected" v-slot="state">
    <LibraryPanel :state="state" kind="instruction" :label="label" />
  </Instructions>
</template>
