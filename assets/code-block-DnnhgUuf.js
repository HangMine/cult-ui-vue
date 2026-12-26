var e=`<script setup lang="ts">
import { CodeBlock } from 'cult-ui-vue'
const tabs = [
  {
    label: 'App.vue',
    language: 'vue',
    code: '<template>\\n  <HaloButton>Save</HaloButton>\\n</template>',
  },
  {
    label: 'main.ts',
    language: 'typescript',
    code: "import { createApp } from 'vue'\\nimport App from './App.vue'\\nimport 'cult-ui-vue/style.css'\\n\\ncreateApp(App).mount('#app')",
  },
  { label: 'styles.css', language: 'css', code: '.studio {\\n  color: #16b981;\\n  display: grid;\\n}' },
]
<\/script>
<template>
  <CodeBlock :tabs="tabs" />
</template>
`;export{e as default};