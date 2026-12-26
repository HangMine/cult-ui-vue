var e=`<script setup lang="ts">
import {
  BorderBeamInput,
  BorderBeamInputGroup,
  BorderBeamInputGroupInput,
  BorderBeamInputGroupAddon,
  BorderBeamInputGroupButton,
} from 'cult-ui-vue'
import { Search, X } from '@lucide/vue'
import { ref } from 'vue'
const email = ref(''),
  query = ref('')
<\/script>
<template>
  <div style="display: grid; gap: 16px; width: min(320px, 100%)">
    <BorderBeamInput
      aria-label="Email"
      placeholder="hello@example.com"
      color-variant="sunset"
      v-model="email"
    />
    <BorderBeamInputGroup pill color-variant="ocean"
      ><BorderBeamInputGroupAddon><Search :size="16" /></BorderBeamInputGroupAddon
      ><BorderBeamInputGroupInput
        placeholder="Search components"
        aria-label="Search"
        v-model="query" /><BorderBeamInputGroupButton aria-label="Clear" @click="query = ''"
        ><X :size="14" /></BorderBeamInputGroupButton
    ></BorderBeamInputGroup>
  </div>
</template>
`;export{e as default};