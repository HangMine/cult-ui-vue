var e=`<script setup lang="ts">
import { HaloSelect } from 'cult-ui-vue'
import { ref } from 'vue'
const region = ref('fra')
const regions = [
  { value: 'sfo', label: 'San Francisco' },
  { value: 'fra', label: 'Frankfurt' },
  { value: 'hkg', label: 'Hong Kong' },
  { value: 'syd', label: 'Sydney', disabled: true },
]
<\/script>
<template>
  <HaloSelect v-model="region" :items="regions" label="Region" />
</template>
`;export{e as default};