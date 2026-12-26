<script setup lang="ts">
import { PromptLibrary, type Prompt } from '../items/prompt-library'
import LibraryPanel from './LibraryPanel.vue'

const prompts = defineModel<Prompt[]>('prompts', { default: () => [] })
defineProps<{ label?: string }>()
</script>

<template>
  <PromptLibrary v-model:prompts="prompts" v-slot="state">
    <LibraryPanel :state="state" kind="prompt" :label="label" />
  </PromptLibrary>
</template>
