var e=`<script setup lang="ts">
import {
  VoteTally,
  VoteTallyGroup,
  VoteTallyItem,
  VoteTallyTrigger,
  VoteTallyCount,
  VoteTallyTitle,
  VoteTallyDescription,
} from 'cult-ui-vue'
import { ref } from 'vue'
import { ChevronUp } from '@lucide/vue'
const votes = ref<Record<string, number>>({ a: 34, b: 33, c: 17 })
const options = [
  { id: 'a', name: 'Getting started', detail: 'A hands-on introduction' },
  { id: 'b', name: 'Motion recipes', detail: 'Micro-interactions in Vue' },
  { id: 'c', name: 'Accessibility', detail: 'Keyboard and assistive tools' },
]
<\/script>
<template>
  <VoteTally v-model="votes">
    <VoteTallyGroup sort-by="votes-desc">
      <VoteTallyItem v-for="option in options" :key="option.id" :value="option.id">
        <VoteTallyTrigger :aria-label="'Vote for ' + option.name + ' · ' + votes[option.id]"
          ><ChevronUp :size="16" /><VoteTallyCount
        /></VoteTallyTrigger>
        <div>
          <VoteTallyTitle>{{ option.name }}</VoteTallyTitle><VoteTallyDescription>{{
            option.detail
          }}</VoteTallyDescription>
        </div>
      </VoteTallyItem>
    </VoteTallyGroup>
  </VoteTally>
</template>
`;export{e as default};