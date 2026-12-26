var e=`<script setup lang="ts">
import { ref } from 'vue'
withDefaults(
  defineProps<{
    href?: string
    text?: string
    glowColor?: string
    textColor?: string
    backgroundColor?: string
  }>(),
  { glowColor: '#ffaa81', textColor: 'black', backgroundColor: '#d1d1d1' },
)
const x = ref(50),
  y = ref(100)
function move(e: PointerEvent) {
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
  x.value = ((e.clientX - r.left) * 100) / r.width
  y.value = ((e.clientY - r.top) * 100) / r.height
}
const emit = defineEmits<{ click: [event: MouseEvent] }>()
function resetLight() {
  x.value = 50
  y.value = 100
}
<\/script>
<template>
  <component
    @click="emit('click', $event)"
    :is="href ? 'a' : 'button'"
    :type="href ? undefined : 'button'"
    :href="href"
    class="cu-press cu-glow-btn"
    :style="{
      '--glow': glowColor,
      '--surface-color': backgroundColor,
      color: textColor,
      '--x': x + '%',
      '--y': y + '%',
    }"
    @pointermove="move"
    @pointerleave="resetLight"
  >
    <slot>{{ text }}</slot>
  </component>
</template>
`;export{e as default};