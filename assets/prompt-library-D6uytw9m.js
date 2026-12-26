var e=`<script setup lang="ts">
import {
  PromptLibrary,
  PromptLibraryTrigger,
  PromptLibraryContent,
  PromptLibrarySearch,
  PromptLibraryList,
  PromptLibraryFooter,
  PromptLibraryCreateTrigger,
  PromptLibraryCreateDialog,
} from 'cult-ui-vue'
import { ref } from 'vue'
const draft = ref('')
const prompts = ref([
  {
    id: 'summarize',
    title: 'Summarize',
    description: 'Find the key points',
    prompt: 'Summarize the following notes in three sentences.',
  },
  {
    id: 'translate',
    title: 'Translate',
    description: 'Translate into English',
    prompt: 'Translate this into clear English. Keep code unchanged.',
  },
  {
    id: 'review',
    title: 'Review code',
    description: 'Find maintenance issues',
    prompt: 'Review this Vue component for accessibility and performance.',
  },
])
<\/script>
<template>
  <div style="display: grid; gap: 14px; width: min(100%, 340px); justify-items: center">
    <PromptLibrary v-model:prompts="prompts" @insert="draft = $event">
      <PromptLibraryTrigger />
      <PromptLibraryContent>
        <PromptLibrarySearch /><PromptLibraryList /><PromptLibraryFooter
          ><PromptLibraryCreateTrigger
        /></PromptLibraryFooter>
      </PromptLibraryContent>
      <PromptLibraryCreateDialog />
    </PromptLibrary>
    <textarea
      class="cu-flow-input"
      rows="3"
      aria-label="Prompt"
      v-model="draft"
      placeholder="Insert a saved prompt…"
    />
  </div>
</template>
`;export{e as default};