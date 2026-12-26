var e=`<script setup lang="ts">
import { SwitchRoot, SwitchThumb } from 'reka-ui'
import { useControllable } from '../shared/model'
const p = withDefaults(
  defineProps<{
    modelValue?: boolean
    checked?: boolean
    defaultChecked?: boolean
    size?: 'sm' | 'default'
    translucent?: boolean
    disabled?: boolean
    required?: boolean
    name?: string
    value?: string
  }>(),
  { checked: undefined, modelValue: undefined, size: 'default', translucent: true },
)
const emit = defineEmits<{
  'update:modelValue': [v: boolean]
  'update:checked': [v: boolean]
  checkedChange: [v: boolean]
}>()
const on = useControllable(
  () => p.modelValue ?? p.checked,
  !!p.defaultChecked,
  (v) => {
    emit('update:modelValue', v)
    emit('update:checked', v)
    emit('checkedChange', v)
  },
)
<\/script>
<template>
  <SwitchRoot
    v-model="on"
    :required="required"
    :disabled="disabled"
    :name="name"
    :value="value"
    class="cu-halo cu-switch"
    :data-solid="!translucent"
    :data-size="size"
  >
    <SwitchThumb class="cu-switch-thumb" />
  </SwitchRoot>
</template>
`;export{e as default};