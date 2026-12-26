<script setup lang="ts">
import { CopyButton } from 'cult-ui-vue/copy-button'

defineProps<{ value: string; label: string; terminal?: boolean }>()
</script>

<template>
  <div class="lab-command snippet" :class="{ terminal }">
    <code v-if="terminal && value.startsWith('npx ')"><span>npx</span>{{ value.slice(3) }}</code>
    <code v-else>{{ value }}</code>
    <CopyButton :value="value" :tooltip="label" />
  </div>
</template>

<style scoped>
.snippet {
  align-items: start;
  gap: 10px;
  padding: 12px 10px 12px 15px;
  min-width: 0;
}
.snippet code {
  padding-block: 4px;
  tab-size: 2;
}
.snippet :deep(.cu-copy) {
  flex-shrink: 0;
}
.terminal {
  color: #eef5ef;
  background: #121916;
  border-color: #27352e;
}
.terminal code span {
  color: #88eaca;
}
.terminal :deep(.cu-icon-btn) {
  color: #d0e5dc;
}
.terminal :deep(.cu-icon-btn:hover) {
  background: #ffffff18;
}
.terminal :deep(.cu-icon-btn:focus-visible) {
  outline-color: #88eaca;
}
.snippet :deep(.cu-copy textarea) {
  max-width: min(360px, calc(100vw - 96px));
}
@media (max-width: 480px) {
  .snippet {
    padding: 10px 7px 10px 12px;
    gap: 6px;
  }
  .snippet code {
    font-size: 12px;
  }
}
</style>
