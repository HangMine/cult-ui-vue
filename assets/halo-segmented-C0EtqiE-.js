var e=`<script setup lang="ts">
import { ToggleGroupRoot, ToggleGroupItem } from 'reka-ui'
import { useControllable } from '../shared/model'
import type { Component } from 'vue'
const props = withDefaults(
  defineProps<{
    items: { value: string; label: string; disabled?: boolean; icon?: Component }[]
    modelValue?: string
    value?: string
    defaultValue?: string
    translucent?: boolean
    disabled?: boolean
  }>(),
  { translucent: true },
)
const emit = defineEmits<{
  'update:modelValue': [v: string]
  'update:value': [v: string]
  valueChange: [v: string]
}>()
const current = useControllable(
  () => props.modelValue ?? props.value,
  props.defaultValue ?? props.items.find((t) => !t.disabled)?.value ?? '',
  (v) => {
    emit('update:modelValue', v)
    emit('update:value', v)
    emit('valueChange', v)
  },
)
<\/script>
<template>
  <ToggleGroupRoot
    class="cu-halo cu-segmented"
    :data-solid="!translucent"
    type="single"
    :disabled="disabled"
    :model-value="current"
    @update:model-value="
      (v) => {
        if (typeof v === 'string' && v) current = v
      }
    "
  >
    <ToggleGroupItem
      v-for="item in items"
      :key="item.value"
      :value="item.value"
      :disabled="disabled || item.disabled"
      :aria-label="item.label"
    >
      <slot name="item" :item="item" :active="current === item.value"
        ><component v-if="item.icon" :is="item.icon" :size="15" />{{ item.label }}</slot
      >
    </ToggleGroupItem>
  </ToggleGroupRoot>
</template>
`;export{e as default};