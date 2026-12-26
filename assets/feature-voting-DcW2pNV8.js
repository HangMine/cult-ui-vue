var e=`<script setup lang="ts">
import {
  FeatureVoting,
  FeatureVotingGroup,
  FeatureVotingItem,
  FeatureVotingTrigger,
  FeatureVotingCount,
  FeatureVotingTitle,
  FeatureVotingDescription,
} from 'cult-ui-vue'
import { ref } from 'vue'
import { ChevronUp } from '@lucide/vue'
const votes = ref<Record<string, number>>({ a: 34, b: 33, c: 17 })
const options = [
  { id: 'a', name: 'Theme builder', detail: 'Customize the color palette' },
  { id: 'b', name: 'Figma library', detail: 'Design with ready-to-use components' },
  { id: 'c', name: 'Mobile examples', detail: 'See touch patterns in action' },
]
<\/script>
<template>
  <FeatureVoting v-model="votes">
    <FeatureVotingGroup sort-by="votes-desc">
      <FeatureVotingItem v-for="option in options" :key="option.id" :value="option.id">
        <FeatureVotingTrigger :aria-label="'Vote for ' + option.name + ' · ' + votes[option.id]"
          ><ChevronUp :size="16" /><FeatureVotingCount
        /></FeatureVotingTrigger>
        <div>
          <FeatureVotingTitle>{{ option.name }}</FeatureVotingTitle><FeatureVotingDescription>{{
            option.detail
          }}</FeatureVotingDescription>
        </div>
      </FeatureVotingItem>
    </FeatureVotingGroup>
  </FeatureVoting>
</template>
`;export{e as default};