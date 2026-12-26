var e=`<script setup lang="ts">
import {
  FeaturePoll,
  FeaturePollHeader,
  FeaturePollTitle,
  FeaturePollDescription,
  FeaturePollOptions,
  FeaturePollOption,
  FeaturePollIndicator,
  FeaturePollLabel,
  FeaturePollProgress,
  FeaturePollPercentage,
  FeaturePollFooter,
} from 'cult-ui-vue'
import { ref } from 'vue'
const options = [
  { id: '0', label: 'Shared projects' },
  { id: '1', label: 'Team analytics' },
  { id: '2', label: 'Custom colors' },
]
const done = ref(false),
  votes = ref<Record<string, number>>({ '0': 41, '1': 28, '2': 9 })
const value = ref<string | string[]>([])
function submit(ids: string[]) {
  if (done.value) return
  for (const id of ids) {
    if (Object.hasOwn(votes.value, id)) votes.value[id] = (votes.value[id] ?? 0) + 1
  }
  done.value = true
}
<\/script>
<template>
  <FeaturePoll :multiple="true" :votes="votes" :has-voted="done" :show-results="done" v-model="value">
    <FeaturePollHeader
      ><FeaturePollTitle>Choose the next features</FeaturePollTitle
      ><FeaturePollDescription>Select all that apply.</FeaturePollDescription></FeaturePollHeader
    >
    <FeaturePollOptions aria-label="Options">
      <FeaturePollOption v-for="item in options" :key="item.id" :value="item.id">
        <FeaturePollProgress /><FeaturePollIndicator /><FeaturePollLabel>{{
          item.label
        }}</FeaturePollLabel
        ><FeaturePollPercentage />
      </FeaturePollOption>
    </FeaturePollOptions>
    <FeaturePollFooter v-if="done" />
    <button
      class="cu-action"
      v-else
      :disabled="!value.length"
      @click="submit(Array.isArray(value) ? value : [value])"
    >
      Vote
    </button>
  </FeaturePoll>
</template>
`;export{e as default};