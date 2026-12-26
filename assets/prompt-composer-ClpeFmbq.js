var e=`<script lang="ts">
export { default as AiBlobWarpAvatar } from './ai-blob-warp.vue'
<\/script>
<script setup lang="ts">
import { isImeKey } from '../shared/keyboard'
import {
  ref,
  nextTick,
  onMounted,
  onBeforeUnmount,
  watch,
  useTemplateRef,
  getCurrentInstance,
  computed,
} from 'vue'
import { ArrowUp, Paperclip } from '@lucide/vue'
import AiBlobWarpAvatar from './ai-blob-warp.vue'
import AnimatedText from '../shared/AnimatedPlaceholder.vue'
import { useControllable } from '../shared/model'
defineOptions({ inheritAttrs: false })
const p = withDefaults(
  defineProps<{
    modelValue?: string
    value?: string
    defaultValue?: string
    placeholder?: string
    blobTranslucent?: boolean
    isLoading?: boolean
    loadingText?: string
    loadingStaggerSec?: number
    loadingCharDurationSec?: number
    showAttach?: boolean
    autoGrow?: boolean
    maxAutoGrowPx?: number
    readOnly?: boolean
    readonly?: boolean
    disabled?: boolean
  }>(),
  {
    defaultValue: '',
    placeholder: 'Write a prompt…',
    loadingText: 'Sending…',
    autoGrow: true,
    maxAutoGrowPx: 280,
    showAttach: undefined,
  },
)
const emit = defineEmits<{
  'update:modelValue': [s: string]
  'update:value': [s: string]
  change: [s: string]
  send: [s: string]
  attach: []
}>()
const value = useControllable(
  () => p.modelValue ?? p.value,
  p.defaultValue,
  (v) => {
    emit('update:modelValue', v)
    emit('update:value', v)
    emit('change', v)
  },
)
const field = useTemplateRef('field'),
  composing = ref(false)
const vm = getCurrentInstance()
const canSend = computed(
  () => !p.isLoading && !p.disabled && !p.readOnly && !p.readonly && !!value.value.trim(),
)
const showAttachment = computed(() => p.showAttach ?? !!vm?.vnode.props?.onAttach)
let resize: ResizeObserver | undefined
function measure() {
  const el = field.value
  if (!el) return
  if (!p.autoGrow) {
    el.style.height = ''
    return
  }
  el.style.height = 'auto'
  const height = Math.min(Math.max(48, p.maxAutoGrowPx), Math.max(48, el.scrollHeight))
  el.style.height = height + 'px'
  el.style.overflowY = el.scrollHeight > height ? 'auto' : 'hidden'
}
onMounted(() => {
  measure()
  if (!field.value || typeof ResizeObserver === 'undefined') return
  let width = field.value.clientWidth
  resize = new ResizeObserver(() => {
    const w = field.value?.clientWidth ?? 0
    if (w !== width) {
      width = w
      measure()
    }
  })
  resize.observe(field.value)
})
onBeforeUnmount(() => resize?.disconnect())
watch([value, () => p.autoGrow, () => p.maxAutoGrowPx], measure, { flush: 'post' })
function send() {
  if (canSend.value && !composing.value) emit('send', value.value)
}
function key(e: KeyboardEvent) {
  if (e.defaultPrevented || isImeKey(e) || composing.value) return
  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
    e.preventDefault()
    send()
  }
}
defineExpose({ send, focus: () => field.value?.focus(), textarea: field })
<\/script>
<template>
  <div class="cu-ai-input cu-composer" :aria-busy="isLoading" :data-disabled="disabled">
    <slot name="attachments" />
    <div class="cu-ai-edit">
      <textarea
        ref="field"
        v-bind="$attrs"
        rows="2"
        :aria-label="($attrs['aria-label'] as string) || placeholder"
        :value="value"
        :readonly="readOnly || readonly"
        :disabled="disabled"
        @input="value = ($event.target as HTMLTextAreaElement).value"
        @keydown="key"
        @compositionstart="composing = true"
        @compositionend="composing = false"
      />
      <AnimatedText
        v-if="!value"
        :text="isLoading ? loadingText : placeholder"
        :running="isLoading"
        :stagger="loadingStaggerSec"
        :duration="loadingCharDurationSec"
      />
    </div>
    <div class="cu-composer-bar">
      <slot name="avatar"
        ><AiBlobWarpAvatar :size="23" :style="{ opacity: blobTranslucent ? 0.65 : 1 }"
      /></slot>
      <button
        v-if="showAttachment"
        type="button"
        class="cu-icon-btn"
        :disabled="disabled || isLoading"
        aria-label="Attach"
        @click="emit('attach')"
      >
        <Paperclip :size="17" />
      </button>
      <slot name="tools" />
      <span style="flex: 1" />
      <slot name="actions" :can-send="canSend" :send="send">
        <button
          type="button"
          class="cu-composer-send"
          :aria-label="isLoading ? loadingText : 'Send'"
          :disabled="!canSend"
          @click="send"
        >
          <span v-if="isLoading" class="cu-spinner" /><ArrowUp v-else :size="19" />
        </button>
      </slot>
    </div>
  </div>
</template>
`;export{e as default};