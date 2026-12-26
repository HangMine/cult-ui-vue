var e=`<script setup lang="ts">
import { HaloField, HaloFieldLabel, HaloFieldDescription, HaloFieldError, HaloInput } from 'cult-ui-vue'
import { ref, useId, computed } from 'vue'
const id = useId(),
  name = ref('')
const invalid = computed(() => name.value.length > 0 && name.value.trim().length < 3)
<\/script>
<template>
  <HaloField style="max-width: 280px">
    <HaloFieldLabel :for="id">Workspace</HaloFieldLabel>
    <HaloInput
      :id="id"
      v-model="name"
      placeholder="Studio name"
      :aria-describedby="id + '-help'"
      :invalid="invalid"
    />
    <HaloFieldError v-if="invalid" :id="id + '-help'">Use at least three characters.</HaloFieldError>
    <HaloFieldDescription v-else :id="id + '-help'"
      >Visible to everyone on your team.</HaloFieldDescription
    >
  </HaloField>
</template>
`;export{e as default};