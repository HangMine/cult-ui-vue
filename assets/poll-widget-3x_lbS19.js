var e=`<script setup lang="ts">
import {
  PollWidget,
  PollWidgetTrigger,
  PollWidgetContent,
  PollWidgetQuestion,
  PollWidgetOptions,
  PollWidgetOption,
  PollWidgetResults,
  PollWidgetSubmit,
} from 'cult-ui-vue'
import { ref } from 'vue'
const options = [
  { id: '0', label: 'Dynamic island' },
  { id: '1', label: 'Animated dock' },
  { id: '2', label: 'Lightboard' },
]
const done = ref(false),
  votes = ref<Record<string, number>>({ '0': 41, '1': 28, '2': 9 })
function submit(ids: string[]) {
  if (done.value) return
  for (const id of ids) {
    if (Object.hasOwn(votes.value, id)) votes.value[id] = (votes.value[id] ?? 0) + 1
  }
  done.value = true
}
<\/script>
<template>
  <PollWidget
    question="Which demo should we publish?"
    description="Select one to vote."
    :options="options"
    :votes="votes"
    :has-voted="done"
    mode="popover"
    @vote="submit"
  >
    <PollWidgetTrigger>Take a quick poll</PollWidgetTrigger>
    <PollWidgetContent
      ><PollWidgetQuestion /><PollWidgetOptions /><PollWidgetResults /><PollWidgetSubmit
    /></PollWidgetContent>
  </PollWidget>
</template>
`;export{e as default};