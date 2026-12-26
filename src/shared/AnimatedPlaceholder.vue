<script setup lang="ts">
withDefaults(defineProps<{ text: string; running?: boolean; stagger?: number; duration?: number }>(), {
  stagger: 0.038,
  duration: 0.36,
})
</script>
<template>
  <span :key="text" aria-hidden="true" class="cu-ai-placeholder" :data-running="running"
    ><span
      v-for="(char, i) in Array.from(text)"
      :key="i"
      :style="{
        animationDelay: Math.min(i, 60) * (running ? stagger : 0.012) + 's',
        animationDuration: (running ? duration * 3 : 0.25) + 's',
      }"
      >{{ char }}</span
    ></span
  >
</template>
