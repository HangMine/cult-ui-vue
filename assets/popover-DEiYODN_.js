var e=`<script setup lang="ts">
import {
  PopoverRoot,
  PopoverTrigger,
  PopoverContent,
  PopoverNoteForm,
  PopoverTextarea,
  PopoverHeader,
  PopoverBody,
  PopoverFooter,
  PopoverCloseButton,
  PopoverSubmitButton,
} from 'cult-ui-vue'
import { MessageSquare } from '@lucide/vue'
import { ref } from 'vue'
const note = ref('')
<\/script>
<template>
  <PopoverRoot>
    <PopoverTrigger title="Feedback"
      ><MessageSquare :size="16" /> {{ note ? 'Edit note' : 'Feedback' }}</PopoverTrigger
    >
    <PopoverContent>
      <PopoverNoteForm @submit="note = $event">
        <PopoverHeader><strong>Feedback</strong><PopoverCloseButton /></PopoverHeader>
        <PopoverBody
          ><PopoverTextarea placeholder="What can we improve?" aria-label="Note" required
        /></PopoverBody>
        <PopoverFooter
          ><small>Ctrl + Enter</small><PopoverSubmitButton>Save</PopoverSubmitButton></PopoverFooter
        >
      </PopoverNoteForm>
    </PopoverContent>
  </PopoverRoot>
  <small v-if="note" role="status" style="margin-left: 10px">Saved locally</small>
</template>
`;export{e as default};