var e=`<script setup lang="ts">
import { PromptComposer } from 'cult-ui-vue'
import { ref, useTemplateRef, onBeforeUnmount } from 'vue'
const message = ref(''),
  sent = ref(''),
  busy = ref(false),
  file = ref('')
const attachment = useTemplateRef('attachment')
let timer: ReturnType<typeof setTimeout>
function attach(e: Event) {
  const el = e.target as HTMLInputElement
  file.value = el.files?.[0]?.name || ''
  el.value = ''
}
function send(text: string) {
  sent.value = text
  message.value = ''
  file.value = ''
  busy.value = true
  timer = setTimeout(() => (busy.value = false), 950)
}
onBeforeUnmount(() => clearTimeout(timer))
<\/script>
<template>
  <div style="display: grid; width: min(100%, 465px); gap: 14px">
    <div
      v-if="sent"
      class="cu-surface"
      style="justify-self: end; max-width: 85%; font-size: 14px; overflow-wrap: anywhere"
    >
      {{ sent }}
    </div>
    <PromptComposer
      v-model="message"
      :is-loading="busy"
      :show-attach="true"
      @send="send"
      @attach="attachment?.click()"
    >
      <template #attachments
        ><button
          v-if="file"
          class="cu-action cu-subtle"
          style="justify-self: start; max-width: 100%"
          @click="file = ''"
        >
          {{ file.slice(0, 24) }} ×
        </button></template
      >
      <template #tools
        ><small style="color: var(--cu-dim); font-size: 11px">Local demo</small></template
      >
    </PromptComposer>
    <input ref="attachment" type="file" hidden @change="attach" />
  </div>
</template>
`;export{e as default};