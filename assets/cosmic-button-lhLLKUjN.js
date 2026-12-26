var e=`<script setup lang="ts">
withDefaults(defineProps<{ as?: 'a' | 'button'; href?: string; target?: string; rel?: string }>(), {
  as: 'a',
  rel: 'noopener noreferrer',
})
const emit = defineEmits<{ click: [event: MouseEvent] }>()
<\/script>
<template>
  <component
    @click="emit('click', $event)"
    :is="as"
    class="cu-press cu-cosmic"
    :href="as === 'a' ? href : undefined"
    :type="as === 'button' ? 'button' : undefined"
    :target="as === 'a' ? target : undefined"
    :rel="as === 'a' ? rel : undefined"
  >
    <span class="cu-cosmic-rim" aria-hidden="true" /><span class="cu-cosmic-label"><slot /></span>
  </component>
</template>
`;export{e as default};