var e=`<script setup lang="ts">
import {
  ChoicePoll,
  ChoicePollHeader,
  ChoicePollTitle,
  ChoicePollDescription,
  ChoicePollOptions,
  ChoicePollOption,
  ChoicePollIndicator,
  ChoicePollLabel,
  ChoicePollProgress,
  ChoicePollPercentage,
  ChoicePollFooter,
} from 'cult-ui-vue'
import { ref } from 'vue'
const options = [
  { id: '0', label: 'Grid' },
  { id: '1', label: 'List' },
  { id: '2', label: 'Compact' },
]
const done = ref(false),
  votes = ref<Record<string, number>>({ '0': 41, '1': 28, '2': 9 })
const value = ref<string | string[]>('')
function submit(ids: string[]) {
  if (done.value) return
  for (const id of ids) {
    if (Object.hasOwn(votes.value, id)) votes.value[id] = (votes.value[id] ?? 0) + 1
  }
  done.value = true
}
<\/script>
<template>
  <ChoicePoll :multiple="false" :votes="votes" :has-voted="done" :show-results="done" v-model="value">
    <ChoicePollHeader
      ><ChoicePollTitle>Pick a layout</ChoicePollTitle
      ><ChoicePollDescription>How do you prefer to browse?</ChoicePollDescription></ChoicePollHeader
    >
    <ChoicePollOptions aria-label="Options">
      <ChoicePollOption v-for="item in options" :key="item.id" :value="item.id">
        <ChoicePollProgress /><ChoicePollIndicator /><ChoicePollLabel>{{ item.label }}</ChoicePollLabel
        ><ChoicePollPercentage />
      </ChoicePollOption>
    </ChoicePollOptions>
    <ChoicePollFooter v-if="done" />
    <button
      class="cu-action"
      v-else
      :disabled="!value.length"
      @click="submit(Array.isArray(value) ? value : [value])"
    >
      Vote
    </button>
  </ChoicePoll>
</template>
`;export{e as default};