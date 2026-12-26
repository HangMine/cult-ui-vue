var e=`<script setup lang="ts">
withDefaults(defineProps<{ intent?: 'default' | 'primary' | 'secondary'; className?: string }>(), {
  intent: 'default',
})
<\/script>
<template>
  <div class="cu-eyebrow" :data-intent="intent" :class="className"><slot /></div>
</template>
`;export{e as default};