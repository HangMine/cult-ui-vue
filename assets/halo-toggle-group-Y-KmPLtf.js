var e=`<script setup lang="ts">
import { HaloToggleGroup } from 'cult-ui-vue'
import { TextAlignStart, TextAlignCenter, TextAlignEnd } from '@lucide/vue'
const items = [
  { value: 'start', label: 'Align left', icon: TextAlignStart },
  { value: 'center', label: 'Center', icon: TextAlignCenter },
  { value: 'end', label: 'Align right', icon: TextAlignEnd },
]
<\/script>
<template>
  <HaloToggleGroup aria-label="Text alignment" :items="items" default-value="center" />
</template>
`;export{e as default};