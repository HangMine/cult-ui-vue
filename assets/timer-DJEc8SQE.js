var e=`<script setup lang="ts">
import { Timer } from 'cult-ui-vue'
import { ref, useTemplateRef } from 'vue'
import { RotateCcw } from '@lucide/vue'
const running = ref(false),
  timer = useTemplateRef('timer')
<\/script>
<template>
  <div class="cu-inline">
    <Timer ref="timer" size="lg" :loading="running" :reset-on-loading-change="false" /><button
      class="cu-action"
      @click="running = !running"
    >
      {{ running ? 'Pause' : 'Start' }}</button
    ><button class="cu-icon-btn" aria-label="Reset" @click="timer?.reset()">
      <RotateCcw :size="16" />
    </button>
  </div>
</template>
`;export{e as default};