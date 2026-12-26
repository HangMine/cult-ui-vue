var e=`<script setup lang="ts">
import { SelectRoot } from 'reka-ui'
import { SelectTrigger, SelectContent, SelectItem, SelectValue } from '../shared/select'
import { useControllable } from '../shared/model'
const p = defineProps<{
  modelValue?: string
  value?: string
  defaultValue?: string
  items?: { value: string; label: string; disabled?: boolean }[]
  placeholder?: string
  label?: string
  disabled?: boolean
  name?: string
  required?: boolean
}>()
const emit = defineEmits<{
  'update:modelValue': [v: string]
  'update:value': [v: string]
  valueChange: [v: string]
  openChange: [open: boolean]
}>()
const current = useControllable(
  () => p.modelValue ?? p.value,
  p.defaultValue ?? '',
  (v) => {
    emit('update:modelValue', v)
    emit('update:value', v)
    emit('valueChange', v)
  },
)
<\/script>
<script lang="ts">
export {
  SelectRoot as Select,
  SelectGroup,
  SelectSeparator,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectLabel,
} from 'reka-ui'
export { SelectTrigger, SelectContent, SelectItem, SelectValue } from '../shared/select'
<\/script>
<template>
  <SelectRoot
    v-model="current"
    :name="name"
    :disabled="disabled"
    :required="required"
    @update:open="emit('openChange', $event)"
  >
    <slot :value="current">
      <SelectTrigger :aria-label="label || placeholder || 'Choose an option'">
        <SelectValue :placeholder="placeholder || 'Select an option'"
      /></SelectTrigger>
      <SelectContent>
        <SelectItem
          v-for="option in items"
          :key="option.value"
          :value="option.value"
          :disabled="option.disabled"
          ><slot name="item" :item="option">{{ option.label }}</slot></SelectItem
        >
      </SelectContent>
    </slot>
  </SelectRoot>
</template>
`;export{e as default};