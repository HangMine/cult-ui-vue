var e=`<script setup lang="ts">
import { PopoverForm, PopoverFormSeparator, PopoverFormButton } from 'cult-ui-vue'
import { ref } from 'vue'
const open = ref(false),
  success = ref(false),
  message = ref('')
function save() {
  message.value = ''
  success.value = true
}
<\/script>
<template>
  <PopoverForm
    v-model:open="open"
    title="Leave a message"
    show-close-button
    :show-success="success"
    @open-change="success = false"
  >
    <form @submit.prevent="save">
      <textarea
        v-model="message"
        class="cu-note-textarea"
        aria-label="Message"
        placeholder="Let us know…"
        required
      />
      <PopoverFormSeparator />
      <div style="display: flex; justify-content: flex-end; margin-top: 10px">
        <PopoverFormButton text="Save note" :loading="false" />
      </div>
    </form>
  </PopoverForm>
</template>
`;export{e as default};