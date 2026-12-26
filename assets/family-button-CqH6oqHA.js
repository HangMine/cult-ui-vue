var e=`<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { useControllable } from '../shared/model'
import { useId, useTemplateRef } from 'vue'
const p = withDefaults(
  defineProps<{ expanded?: boolean; defaultExpanded?: boolean; size?: number; label?: string }>(),
  { expanded: undefined, defaultExpanded: false, size: 200, label: 'Actions' },
)
const emit = defineEmits<{ 'update:expanded': [value: boolean]; expandedChange: [value: boolean] }>()
const open = useControllable(
  () => p.expanded,
  p.defaultExpanded,
  (v) => {
    emit('update:expanded', v)
    emit('expandedChange', v)
  },
)
const trigger = useTemplateRef('trigger')
const id = useId()
function close() {
  open.value = false
  trigger.value?.focus()
}
<\/script>
<template>
  <div
    class="cu-family-btn"
    :style="{ '--family-size': Math.max(size, 52) + 'px' }"
    :data-open="open"
    @keydown.esc.stop="close"
  >
    <button
      type="button"
      :aria-label="label"
      :aria-expanded="open"
      :aria-controls="id"
      class="cu-family-plus"
      ref="trigger"
      @click="open = !open"
    >
      <Plus :size="26" />
    </button>
    <div class="cu-family-body" :id="id" :inert="!open" :aria-hidden="!open">
      <slot :close="close" :expanded="open" />
    </div>
  </div>
</template>
`;export{e as default};