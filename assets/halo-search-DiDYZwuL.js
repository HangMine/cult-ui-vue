var e=`<script lang="ts">
export { default as AiBlobWarpAvatar } from './ai-blob-warp.vue'
export { default as DeletedTextBlurReveal } from '../shared/DeletedTextBlurReveal.vue'
<\/script>
<script setup lang="ts">
import { isImeKey } from '../shared/keyboard'
import { computed, ref, useTemplateRef, onBeforeUnmount, watch, nextTick } from 'vue'
import { X } from '@lucide/vue'
import AiBlobWarpAvatar from './ai-blob-warp.vue'
import Deleted from '../shared/DeletedTextBlurReveal.vue'
import AnimatedText from '../shared/AnimatedPlaceholder.vue'
import { useControllable } from '../shared/model'
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    modelValue?: string
    value?: string
    defaultValue?: string
    blobTranslucent?: boolean
    isLoading?: boolean
    loadingText?: string
    loadingStaggerSec?: number
    loadingCharDurationSec?: number
    placeholder?: string
    disabled?: boolean
    readOnly?: boolean
    readonly?: boolean
  }>(),
  { placeholder: 'Ask anything or search', loadingText: 'Searching…', defaultValue: '' },
)
const emit = defineEmits<{
  'update:modelValue': [s: string]
  'update:value': [s: string]
  clear: []
  change: [s: string]
  search: [s: string]
}>()
const value = useControllable(
  () => props.modelValue ?? props.value,
  props.defaultValue,
  (v) => {
    emit('update:modelValue', v)
    emit('update:value', v)
    emit('change', v)
  },
)
const input = useTemplateRef('field'),
  ghost = ref(''),
  deleted = ref<number[]>([]),
  key = ref(0)
const composing = ref(false)
const locked = computed(() => props.readOnly || props.readonly || props.disabled)
let timer: ReturnType<typeof setTimeout>
watch(value, (v, old) => {
  clearTimeout(timer)
  ghost.value = ''
  if (composing.value || old.length <= v.length) return
  const a = Array.from(old),
    b = Array.from(v)
  let i = 0
  while (i < b.length && a[i] === b[i]) i++
  ghost.value = old
  key.value++
  deleted.value = Array.from({ length: a.length - b.length }, (_, n) => i + n)
  timer = setTimeout(() => (ghost.value = ''), 720)
})
onBeforeUnmount(() => clearTimeout(timer))
function clear() {
  if (locked.value) return
  value.value = ''
  emit('clear')
  nextTick(() => input.value?.focus())
}
function submit(e: KeyboardEvent) {
  if (!isImeKey(e) && !composing.value && !props.isLoading) emit('search', value.value)
}
defineExpose({ clear, focus: () => input.value?.focus(), select: () => input.value?.select(), input })
<\/script>
<template>
  <div class="cu-ai-input cu-halo-search" :aria-busy="isLoading" :data-disabled="disabled">
    <slot name="leading"
      ><AiBlobWarpAvatar :size="25" :style="{ opacity: blobTranslucent ? 0.68 : 1 }"
    /></slot>
    <div class="cu-ai-edit">
      <input
        ref="field"
        v-bind="$attrs"
        :value="value"
        :aria-label="($attrs['aria-label'] as string) || placeholder"
        :disabled="disabled"
        :readonly="readOnly || readonly"
        @input="value = ($event.target as HTMLInputElement).value"
        @keydown.enter="submit"
        @compositionstart="composing = true"
        @compositionend="composing = false"
      />
      <Deleted v-if="ghost" :key="key" :text="ghost" :animated-indexes="deleted" />
      <AnimatedText
        v-else-if="!value"
        :text="isLoading ? loadingText : placeholder"
        :running="isLoading"
        :stagger="loadingStaggerSec"
        :duration="loadingCharDurationSec"
      />
    </div>
    <span v-if="isLoading" role="status" class="cu-spinner" :aria-label="loadingText" />
    <button
      type="button"
      v-else-if="value && !locked"
      class="cu-icon-btn"
      aria-label="Clear"
      @click="clear"
    >
      <X :size="15" />
    </button>
    <slot name="trailing" v-else />
  </div>
</template>
`;export{e as default};