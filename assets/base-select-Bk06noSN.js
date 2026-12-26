var e=`<script setup lang="ts">
import { BaseSelect } from 'cult-ui-vue'
<\/script>
<template>
  <BaseSelect
    default-value="light"
    label="Theme"
    :items="[
      { label: 'Light', value: 'light' },
      { label: 'Dark', value: 'dark' },
      { label: 'System', value: 'system' },
    ]"
  />
</template>
`;export{e as default};