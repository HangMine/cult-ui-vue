var e=`<script setup lang="ts">
import { computed, useSlots, Text } from 'vue'
const p = withDefaults(
  defineProps<{
    translucent?: boolean
    isLoading?: boolean
    loadingText?: string
    staggerLabel?: boolean
    loadingStaggerSec?: number
    loadingCharDurationSec?: number
    disabled?: boolean
    label?: string
    type?: 'button' | 'submit' | 'reset'
  }>(),
  {
    translucent: true,
    staggerLabel: true,
    loadingText: 'Working…',
    loadingStaggerSec: 0.038,
    loadingCharDurationSec: 0.36,
    type: 'button',
  },
)
const emit = defineEmits<{ click: [event: MouseEvent] }>()
const slots = useSlots()
const characters = computed(() => Array.from(p.isLoading ? p.loadingText : (p.label ?? '')))
// A text slot can be animated without flattening icons, markup or scoped slots.
function textContent() {
  const nodes = slots.default?.()
  if (nodes?.length === 1 && nodes[0]?.type === Text) return String(nodes[0].children)
  return ''
}
<\/script>
<template>
  <button
    @click="emit('click', $event)"
    :type="type"
    :aria-busy="isLoading"
    :disabled="disabled || isLoading"
    class="cu-halo cu-halo-button"
    :data-solid="!translucent"
  >
    <slot v-if="!isLoading" name="leading" />
    <Transition name="cu-halo-label" mode="out-in">
      <span v-if="characters.length" :key="isLoading ? 'progress' : 'label'" class="cu-stagger">
        <span class="cu-sr-only">{{ characters.join('') }}</span>
        <span
          v-for="(letter, i) in characters"
          :key="i"
          aria-hidden="true"
          :style="{
            animationDelay: i * (isLoading ? loadingStaggerSec : 0.018) + 's',
            animationDuration: (isLoading ? loadingCharDurationSec : 0.16) + 's',
            animationName: staggerLabel ? '' : 'none',
          }"
          >{{ letter }}</span
        >
      </span>
      <span v-else-if="staggerLabel && textContent()" key="text" class="cu-stagger">
        <span class="cu-sr-only">{{ textContent() }}</span><span
          aria-hidden="true"
          v-for="(c, i) in Array.from(textContent())"
          :key="i"
          :style="{ animationDelay: i * 0.018 + 's' }"
          >{{ c }}</span
        >
      </span>
      <span v-else key="slot" class="cu-inline"><slot /></span>
    </Transition>
    <span v-if="isLoading" class="cu-spinner" aria-hidden="true" /><slot v-else name="trailing" />
  </button>
</template>
`;export{e as default};