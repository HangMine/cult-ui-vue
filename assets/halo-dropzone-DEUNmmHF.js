var e=`<script lang="ts">
export * from '../shared/upload'
export { formatFileBytes, inferPlaceholderKind } from '../shared/files'
<\/script>
<script setup lang="ts">
import { ref, computed, shallowRef, useTemplateRef, onBeforeUnmount, watch } from 'vue'
import { CloudUpload, Check, FileWarning } from '@lucide/vue'
import { DropzoneFileTypeGlyph as Thumb } from '../shared/upload'
import { HaloCard } from './halo-card'
const props = withDefaults(
  defineProps<{
    accept?: string
    multiple?: boolean
    disabled?: boolean
    translucent?: boolean
    successResetMs?: number
    emptyLabel?: string
    successLabel?: string
    formatHint?: string | null
    showSuccessThumbnails?: boolean
    maxBytes?: number
  }>(),
  {
    translucent: true,
    successResetMs: 2400,
    emptyLabel: 'Drop files here or browse',
    successLabel: 'Files selected',
    formatHint: 'PNG, JPG, PDF up to 10 MB',
    showSuccessThumbnails: true,
  },
)
const emit = defineEmits<{
  files: [files: File[]]
  reject: [items: { file: File; reason: 'size' | 'type' | 'multiple' }[]]
}>()
const input = useTemplateRef('picker')
const files = shallowRef<File[]>([])
const error = ref(''),
  depth = ref(0)
const state = computed(() =>
  props.disabled
    ? 'disabled'
    : depth.value > 0
      ? 'hover'
      : error.value
        ? 'error'
        : files.value.length
          ? 'success'
          : 'idle',
)
let timer: ReturnType<typeof setTimeout>
function reset() {
  clearTimeout(timer)
  depth.value = 0
  files.value = []
  error.value = ''
  if (input.value) input.value.value = ''
}
function choose() {
  if (!props.disabled) input.value?.click()
}
function matches(f: File) {
  return (
    !props.accept ||
    props.accept
      .split(',')
      .map((v) => v.trim().toLowerCase())
      .filter(Boolean)
      .some((s) => {
        if (s.startsWith('.')) return f.name.toLowerCase().endsWith(s)
        if (s === '*' || s === '*/*') return true
        return s.endsWith('/*') ? f.type.startsWith(s.slice(0, -1)) : s === f.type.toLowerCase()
      })
  )
}
function receive(source: FileList | File[] | null) {
  if (props.disabled || !source?.length) return
  const list = Array.from(source)
  reset()
  const accepted: File[] = [],
    rejected: { file: File; reason: 'type' | 'size' | 'multiple' }[] = []
  for (const file of list) {
    if (!matches(file)) rejected.push({ file, reason: 'type' })
    else if (props.maxBytes !== undefined && file.size > props.maxBytes)
      rejected.push({ file, reason: 'size' })
    else if (!props.multiple && accepted.length) rejected.push({ file, reason: 'multiple' })
    else accepted.push(file)
  }
  if (rejected.length) emit('reject', rejected)
  if (accepted.length) {
    files.value = accepted
    emit('files', accepted)
  } else error.value = rejected[0]?.reason === 'size' ? 'File too large' : 'File type not supported'
  if (props.successResetMs > 0) timer = setTimeout(reset, props.successResetMs)
}
function enter(e: DragEvent) {
  if (!props.disabled && e.dataTransfer?.types.includes('Files')) depth.value++
}
function drop(e: DragEvent) {
  depth.value = 0
  receive(e.dataTransfer?.files ?? null)
}
onBeforeUnmount(() => clearTimeout(timer))
watch(() => props.disabled, reset)
defineExpose({ reset, open: choose })
<\/script>
<template>
  <HaloCard
    class="cu-drop"
    :data-state="state"
    padding="none"
    :interactive="!disabled"
    :translucent="translucent"
    @dragenter.prevent="enter"
    @dragleave.prevent="depth = Math.max(0, depth - 1)"
    @dragover.prevent
    @drop.prevent="drop"
  >
    <input
      ref="picker"
      type="file"
      :accept="accept"
      :multiple="multiple"
      :disabled="disabled"
      hidden
      @change="receive(($event.target as HTMLInputElement).files)"
    />
    <button type="button" class="cu-drop-btn" :disabled="disabled" @click="choose">
      <Transition name="cu-feedback" mode="out-in">
        <span :key="state" class="cu-drop-state" role="status">
          <template v-if="state === 'success'">
            <span v-if="showSuccessThumbnails" class="cu-drop-thumbs"
              ><Thumb v-for="(f, i) in files.slice(0, 3)" :key="i" :file="f"
            /></span>
            <Check v-else :size="30" /><strong>{{ successLabel }}</strong>
          </template>
          <template v-else-if="state === 'error'"
            ><FileWarning :size="28" /><strong>{{ error }}</strong></template
          >
          <template v-else>
            <slot name="idleIcon"><CloudUpload :size="28" :stroke-width="1.6" /></slot>
            <strong>{{ state === 'hover' ? 'Release to add' : emptyLabel }}</strong>
            <small v-if="formatHint">{{ formatHint }}</small>
          </template>
        </span>
      </Transition>
    </button>
  </HaloCard>
</template>
`;export{e as default};