var e=`<script lang="ts">
export {
  SelectGroup as HaloSelectGroup,
  SelectSeparator as HaloSelectSeparator,
  SelectLabel as HaloSelectLabel,
  SelectScrollUpButton as HaloSelectScrollUpButton,
  SelectScrollDownButton as HaloSelectScrollDownButton,
} from 'reka-ui'
export {
  SelectTrigger as HaloSelectTrigger,
  SelectContent as HaloSelectContent,
  SelectItem as HaloSelectItem,
  SelectValue as HaloSelectValue,
  HaloSelectTrailingIndicator,
} from '../shared/select'
<\/script>
<script setup lang="ts">
import { provide, ref, onBeforeUnmount } from 'vue'
import { useReducedMotion } from '../shared/motion'
import BaseSelect from './base-select.vue'
import { haloKey } from '../shared/select'
const props = withDefaults(
  defineProps<{
    modelValue?: string
    value?: string
    defaultValue?: string
    name?: string
    required?: boolean
    items?: { value: string; label: string; disabled?: boolean }[]
    label?: string
    placeholder?: string
    translucent?: boolean
    isLoading?: boolean
    showSelectionFlash?: boolean
    disabled?: boolean
  }>(),
  { showSelectionFlash: true },
)
const emit = defineEmits<{
  'update:modelValue': [v: string]
  'update:value': [v: string]
  valueChange: [v: string]
  openChange: [open: boolean]
}>()
const reduced = useReducedMotion()
const confirmed = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
function confirmSelection(value: string) {
  emit('valueChange', value)
  clearTimeout(timer)
  confirmed.value = props.showSelectionFlash && !reduced.value
  if (confirmed.value)
    timer = setTimeout(() => {
      confirmed.value = false
    }, 560)
}
onBeforeUnmount(() => clearTimeout(timer))
provide(haloKey, {
  get translucent() {
    return props.translucent
  },
  get placeholder() {
    return props.placeholder
  },
  get isLoading() {
    return props.isLoading
  },
  get confirmed() {
    return confirmed.value && props.showSelectionFlash && !reduced.value
  },
})
<\/script>
<template>
  <BaseSelect
    :model-value="modelValue"
    :value="value"
    :default-value="defaultValue"
    :name="name"
    :required="required"
    @update:model-value="emit('update:modelValue', $event)"
    @update:value="emit('update:value', $event)"
    @value-change="confirmSelection"
    @open-change="emit('openChange', $event)"
    :items="items"
    :label="label"
    :placeholder="placeholder"
    :disabled="disabled || isLoading"
  >
    <template v-if="$slots.default" #default="props"><slot v-bind="props" /></template>
    <template v-if="$slots.item" #item="props"><slot name="item" v-bind="props" /></template>
  </BaseSelect>
</template>
`;export{e as default};