var e=`<script setup lang="ts">
import { HaloSegmented } from 'cult-ui-vue'
import { ref } from 'vue'
const period = ref('week')
const periods = ['Day', 'Week', 'Month'].map((label) => ({ label, value: label.toLowerCase() }))
<\/script>
<template>
  <HaloSegmented v-model="period" aria-label="Period" :items="periods" />
</template>
`;export{e as default};