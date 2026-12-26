var e=`<script lang="ts">
export * from '../shared/feedback'
<\/script>
<script setup lang="ts">
import { onClickOutside } from '@vueuse/core'
import { useTemplateRef, nextTick, watch } from 'vue'
import { X } from '@lucide/vue'
import { PopoverFormSuccess, PopoverFormCutOutTopIcon } from '../shared/feedback'
import { useControllable } from '../shared/model'
const props = withDefaults(
  defineProps<{
    open?: boolean
    modelValue?: boolean
    defaultOpen?: boolean
    setOpen?: (value: boolean) => void
    title?: string
    showSuccess?: boolean
    width?: string
    height?: string
    showCloseButton?: boolean
  }>(),
  {
    open: undefined,
    modelValue: undefined,
    defaultOpen: false,
    title: 'Feedback',
    width: '364px',
    height: '192px',
  },
)
const emit = defineEmits<{
  'update:open': [v: boolean]
  'update:modelValue': [v: boolean]
  openChange: [v: boolean]
}>()
const value = useControllable(
  () => props.open ?? props.modelValue,
  props.defaultOpen,
  (v) => {
    props.setOpen?.(v)
    emit('update:open', v)
    emit('update:modelValue', v)
    emit('openChange', v)
  },
)
const root = useTemplateRef('root')
const trigger = useTemplateRef('trigger')
const sheet = useTemplateRef('sheet')
watch(
  () => props.showSuccess,
  (success) => {
    if (value.value && success) nextTick(() => sheet.value?.focus({ preventScroll: true }))
  },
)
function close() {
  value.value = false
}
onClickOutside(root, () => {
  if (value.value) close()
})
watch(value, (v) => {
  const restore = root.value?.contains(document.activeElement)
  nextTick(() => {
    if (v) root.value?.querySelector<HTMLElement>('input,textarea,[autofocus]')?.focus()
    else if (restore) trigger.value?.focus()
  })
})
<\/script>
<template>
  <div
    ref="root"
    class="cu-form-popover"
    :style="{ width, maxWidth: '100%' }"
    @keydown.esc.stop="close"
  >
    <button
      ref="trigger"
      type="button"
      class="cu-action cu-subtle"
      @click="value = true"
      :aria-expanded="value"
      :inert="value"
      :style="{ visibility: value ? 'hidden' : 'visible' }"
    >
      <slot name="trigger">{{ title }}</slot>
    </button>
    <Transition name="cu-feedback">
      <div
        v-if="value"
        ref="sheet"
        tabindex="-1"
        class="cu-form-sheet"
        role="dialog"
        :aria-label="title"
        :style="{ minHeight: height }"
      >
        <PopoverFormCutOutTopIcon />
        <div class="cu-note-head">
          <strong v-if="!showSuccess">{{ title }}</strong><span v-else />
          <button
            v-if="showCloseButton"
            type="button"
            class="cu-icon-btn"
            aria-label="Close"
            @click="close"
          >
            <X :size="15" />
          </button>
        </div>
        <slot v-if="showSuccess" name="successChild" :close="close"
          ><slot name="success" :close="close"><PopoverFormSuccess /></slot
        ></slot>
        <slot v-else name="openChild" :close="close"><slot :close="close" /></slot>
      </div>
    </Transition>
  </div>
</template>
`;export{e as default};