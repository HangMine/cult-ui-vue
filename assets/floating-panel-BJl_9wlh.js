var e=`<script setup lang="ts">
import {
  FloatingPanelRoot,
  FloatingPanelTrigger,
  FloatingPanelContent,
  FloatingPanelForm,
  FloatingPanelTextarea,
  FloatingPanelHeader,
  FloatingPanelBody,
  FloatingPanelFooter,
  FloatingPanelCloseButton,
  FloatingPanelSubmitButton,
} from 'cult-ui-vue'
import { StickyNote } from '@lucide/vue'
import { ref } from 'vue'
const note = ref('')
<\/script>
<template>
  <FloatingPanelRoot>
    <FloatingPanelTrigger title="New note"
      ><StickyNote :size="16" /> {{ note ? 'Edit note' : 'New note' }}</FloatingPanelTrigger
    >
    <FloatingPanelContent>
      <FloatingPanelForm @submit="note = $event">
        <FloatingPanelHeader
          ><strong>Add a note</strong><FloatingPanelCloseButton
        /></FloatingPanelHeader>
        <FloatingPanelBody
          ><FloatingPanelTextarea placeholder="Write a note…" aria-label="Note" required
        /></FloatingPanelBody>
        <FloatingPanelFooter
          ><small>Ctrl + Enter</small
          ><FloatingPanelSubmitButton>Save</FloatingPanelSubmitButton></FloatingPanelFooter
        >
      </FloatingPanelForm>
    </FloatingPanelContent>
  </FloatingPanelRoot>
  <small v-if="note" role="status" style="margin-left: 10px">Saved locally</small>
</template>
`;export{e as default};