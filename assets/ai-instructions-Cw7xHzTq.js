var e=`<script setup lang="ts">
import {
  Instructions,
  InstructionsTrigger,
  InstructionsContent,
  InstructionsSearch,
  InstructionsList,
  InstructionsFooter,
  InstructionsCreateTrigger,
  InstructionsCreateDialog,
} from 'cult-ui-vue'
import { ref } from 'vue'
const selected = ref(['tone'])
const rules = ref([
  {
    id: 'tone',
    title: 'Keep it short',
    description: 'Use a concise writing style',
    content: 'Lead with the answer and give a concrete example.',
  },
  {
    id: 'language',
    title: 'Use TypeScript',
    description: 'Strict Vue examples',
    content: 'Use native Vue 3 with TypeScript and script setup.',
  },
  {
    id: 'examples',
    title: 'Add tests',
    description: 'Include executable tests',
    content: 'Supply a small test for edge cases.',
  },
])
<\/script>
<template>
  <div style="display: grid; gap: 14px; width: min(100%, 340px); justify-items: center">
    <Instructions v-model:instructions="rules" v-model="selected">
      <InstructionsTrigger />
      <InstructionsContent>
        <InstructionsSearch /><InstructionsList /><InstructionsFooter
          ><InstructionsCreateTrigger
        /></InstructionsFooter>
      </InstructionsContent>
      <InstructionsCreateDialog />
    </Instructions>
    <div class="cu-inline">
      <small
        v-for="item in rules.filter((i) => selected.includes(i.id))"
        :key="item.id"
        class="cu-subtle cu-action"
        >{{ item.title }}</small
      >
    </div>
  </div>
</template>
`;export{e as default};