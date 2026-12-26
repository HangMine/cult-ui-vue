var e=`<script lang="ts">
/** Server-side or denied clipboard access is an ordinary failure. The button also offers manual selection. */
export async function copyToClipboardWithMeta(value: string): Promise<boolean> {
  if (!value || typeof window === 'undefined') return false
  try {
    await navigator.clipboard.writeText(value)
    return true
  } catch {
    return false
  }
}
<\/script>
<script setup lang="ts">
import { ref, onBeforeUnmount, useTemplateRef, nextTick, watch } from 'vue'
import { Copy, Check } from '@lucide/vue'
const p = withDefaults(
  defineProps<{
    value: string
    src?: string
    layout?: 'inline' | 'overlay'
    variant?: string
    tooltip?: string
    resetDelay?: number
  }>(),
  { tooltip: 'Copy', layout: 'inline', variant: 'ghost', resetDelay: 2100 },
)
const emit = defineEmits<{ copied: [value: string, src?: string]; error: [error: unknown] }>()
const state = ref<'idle' | 'copied' | 'manual'>('idle')
let timer: ReturnType<typeof setTimeout> | undefined
let request = 0
const field = useTemplateRef('field')
const root = useTemplateRef('root')
function dismiss() {
  root.value?.querySelector('button')?.focus()
  reset()
}
function reset() {
  request++
  clearTimeout(timer)
  state.value = 'idle'
}
async function copy() {
  reset()
  const id = request
  try {
    await navigator.clipboard.writeText(p.value)
    if (request !== id) return
    state.value = 'copied'
    emit('copied', p.value, p.src)
    timer = setTimeout(reset, p.resetDelay)
  } catch (error) {
    if (request !== id) return
    state.value = 'manual'
    emit('error', error)
    await nextTick()
    field.value?.focus()
    field.value?.select()
  }
}
watch(() => p.value, reset)
onBeforeUnmount(reset)
<\/script>
<template>
  <span ref="root" class="cu-copy" :data-layout="layout">
    <slot
      name="trigger"
      :copy="copy"
      :copied="state === 'copied'"
      :label="state === 'copied' ? 'Copied' : tooltip"
    >
      <button
        type="button"
        :title="state === 'copied' ? 'Copied' : tooltip"
        :aria-label="state === 'copied' ? 'Copied' : tooltip"
        class="cu-icon-btn"
        :data-variant="variant"
        @click="copy"
      >
        <slot :copied="state === 'copied'"
          ><Check v-if="state === 'copied'" class="cu-check" :size="16" /><Copy v-else :size="16"
        /></slot>
      </button>
    </slot>
    <span class="cu-sr-only" role="status">{{
      state === 'copied' ? 'Copied' : state === 'manual' ? 'Select and copy manually' : ''
    }}</span>
    <textarea
      v-if="state === 'manual'"
      ref="field"
      aria-label="Manual copy"
      :value="value"
      readonly
      @keydown.esc.stop="dismiss"
      @blur="reset"
    />
  </span>
</template>
`;export{e as default};