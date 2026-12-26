<script setup lang="ts">
withDefaults(
  defineProps<{
    text: string
    animatedIndexes?: number[]
    reduceMotion?: boolean
    textClassName?: string
    clipDurationMs?: number
    blurPx?: number
    saturatePercent?: number
    showSweep?: boolean
  }>(),
  { clipDurationMs: 340, blurPx: 10, saturatePercent: 220, showSweep: true },
)
</script>
<template>
  <span
    class="cu-delete-ghost"
    aria-hidden="true"
    :class="textClassName"
    :style="{ '--ghost-filter': 'blur(' + blurPx + 'px) saturate(' + saturatePercent + '%)' }"
  >
    <span
      v-for="(char, i) in Array.from(text)"
      :key="i"
      :style="{
        visibility:
          reduceMotion || (animatedIndexes && !animatedIndexes.includes(i)) ? 'hidden' : 'visible',
        animationDelay: (showSweep ? Math.min(280, Math.max(0, text.length - i - 1) * 13) : 0) + 'ms',
        animationDuration: clipDurationMs + 'ms',
      }"
      >{{ char }}</span
    >
  </span>
</template>
