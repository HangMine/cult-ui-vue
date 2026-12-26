var e=`<script setup lang="ts">
import { PolishedToaster, showPolishedToast } from 'cult-ui-vue'
function ready() {
  showPolishedToast({
    title: 'Report exported',
    description: 'Your copy is ready.',
    rimVariant: 'success',
  })
}
function failed() {
  showPolishedToast({
    title: 'Upload interrupted',
    description: 'Try again in a moment.',
    rimVariant: 'destructive',
    politeness: 'alert',
  })
}
<\/script>
<template>
  <div class="cu-inline">
    <button type="button" class="cu-action" @click="ready">Show toast</button>
    <button type="button" class="cu-action cu-subtle" @click="failed">Error</button>
  </div>
  <PolishedToaster position="bottom-right" :duration="3500" />
</template>
`;export{e as default};