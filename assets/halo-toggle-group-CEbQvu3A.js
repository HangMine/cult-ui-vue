var e=`<script setup lang="ts">
import HaloSegmented from './halo-segmented.vue'
import type { Component } from 'vue'
withDefaults(
  defineProps<{
    items: { value: string; label: string; icon?: Component; disabled?: boolean }[]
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
<\/script>
<template>
  <HaloSegmented
    class="cu-toggle-group"
    v-bind="$props"
    @update:model-value="emit('update:modelValue', $event)"
    @update:value="emit('update:value', $event)"
    @value-change="emit('valueChange', $event)"
  >
    <template #item="{ item, active }"
      ><slot name="item" :item="item" :active="active"
        ><component v-if="item.icon" :is="item.icon" :size="16" /><template v-else>{{
          item.label
        }}</template></slot
      ></template
    >
  </HaloSegmented>
</template>
`;export{e as default};