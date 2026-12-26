var e=`<script setup lang="ts">
import { computed } from 'vue'
const p = withDefaults(
  defineProps<{ name: string; color?: string; size?: number; className?: string }>(),
  { color: '#4f46e5', size: 24 },
)
const initials = computed(() => {
  const words = p.name.trim().split(/\\s+/)
  return (
    words.length > 1
      ? words
          .slice(0, 2)
          .map((w) => [...w][0])
          .join('')
      : Array.from(words[0] ?? '')
          .slice(0, 2)
          .join('')
  ).toUpperCase()
})
<\/script>
<template>
  <span
    data-slot="collab-avatar"
    class="cu-collab-avatar"
    :class="className"
    :title="name"
    role="img"
    :aria-label="name"
    :style="{
      '--person': color,
      width: size + 'px',
      height: size + 'px',
      fontSize: size * 0.38 + 'px',
    }"
    ><span aria-hidden="true">{{ initials }}</span></span
  >
</template>
`;export{e as default};