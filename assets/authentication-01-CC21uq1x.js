var e=`<script setup lang="ts">
import { LoginForm } from 'cult-ui-vue'
import { ref } from 'vue'
const checked = ref(false)
<\/script>
<template>
  <LoginForm
    title="Sign in"
    description="Local demo. Use fictional details only. Nothing is sent or stored."
    @submit="checked = true"
  >
    <span v-if="checked" role="status" style="font-size: 13px"
      >Form validated locally. Password cleared.</span
    >
  </LoginForm>
</template>
`;export{e as default};