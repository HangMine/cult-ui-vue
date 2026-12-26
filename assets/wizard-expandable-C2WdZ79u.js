var e=`<script setup lang="ts">
import { WizardExpandable } from 'cult-ui-vue'
import { ref } from 'vue'
import { Box, Check, LockKeyhole, ScanEye } from '@lucide/vue'
const active = ref<string | null>('name'),
  name = ref(''),
  privateSpace = ref(true),
  done = ref(false),
  alert = ref(false)
const steps = [
  { id: 'name', title: 'Identity', description: 'Choose a workspace name.', icon: Box },
  { id: 'privacy', title: 'Access', description: 'Choose who can view it.', icon: LockKeyhole },
  { id: 'review', title: 'Review', description: 'Check your preferences.', icon: ScanEye },
]
function guard({ fromIndex, toIndex }: { fromIndex: number; toIndex: number }) {
  return toIndex <= fromIndex || Boolean(name.value.trim())
}
function restart() {
  done.value = false
  active.value = 'name'
}
<\/script>
<template>
  <WizardExpandable
    v-if="!done"
    v-model:active-step="active"
    :steps="steps"
    :expanded="true"
    :can-navigate-to-step="guard"
    :can-go-next="active !== 'name' || !!name.trim()"
    @complete="done = true"
    @navigate-blocked="alert = true"
    badge-text="Setup"
  >
    <template #name>
      <label style="display: grid; gap: 7px; font-size: 13px"
        >Workspace name<input
          v-model="name"
          class="cu-flow-input"
          placeholder="Studio"
          @input="alert = false"
      /></label>
      <small v-if="alert" role="alert" style="color: var(--cu-danger)">Enter a name first.</small>
    </template>
    <template #privacy
      ><label class="cu-inline"
        ><input type="checkbox" v-model="privateSpace" />Keep this workspace private</label
      ></template
    >
    <template #review
      ><div class="cu-inline">
        <Box :size="18" /><b>{{ name }}</b> · {{ privateSpace ? 'Private' : 'Public' }}
      </div></template
    >
  </WizardExpandable>
  <div v-else class="cu-surface" role="status">
    <Check :size="19" /> {{ name }} is ready.
    <button type="button" class="cu-action cu-subtle" @click="restart">Start over</button>
  </div>
</template>
`;export{e as default};