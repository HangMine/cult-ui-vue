var e=`<script setup lang="ts">
import { DirectionAwareTabs } from 'cult-ui-vue'
const tabs = [
  { id: 1, label: 'Today', content: '1,248 visits' },
  { id: 2, label: 'Week', content: '8,302 visits' },
  { id: 3, label: 'Month', content: '31,568 visits' },
]
<\/script>
<template>
  <DirectionAwareTabs :tabs="tabs">
    <template #default="{ tab }"
      ><strong>{{ tab.content }}</strong></template
    >
  </DirectionAwareTabs>
</template>
`;export{e as default};