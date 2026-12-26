var e=`<script setup lang="ts">
import { AgentSuggestCardStack } from 'cult-ui-vue'
const suggestions = [
  { id: '1', title: 'Review styles', progress: 78, status: 'success' as const },
  {
    id: '2',
    title: 'Check changes',
    progress: 65,
    status: 'mixed' as const,
    mixedProgress: { success: 56, error: 44 },
  },
]
<\/script>
<template>
  <AgentSuggestCardStack
    header-title="Release #27"
    :suggestions="suggestions"
    commit-button-text="Preview changes"
  />
</template>
`;export{e as default};