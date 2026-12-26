<script setup lang="ts">
import { inject } from 'vue'
import { GripVertical, X } from '@lucide/vue'
import { sortKey, type SortItem } from './sort'
const p = defineProps<{
  item: SortItem
  order: number
  isExpanded?: boolean
  handleDrag?: () => void
}>()
const emit = defineEmits<{ completeItem: [id: number]; removeItem: [id: number] }>()
const list = inject(sortKey, null)
function move(e: KeyboardEvent) {
  const i = ({ ArrowUp: p.order - 1, ArrowDown: p.order + 1, Home: 0 } as Record<string, number>)[e.key]
  if (i !== undefined) {
    e.preventDefault()
    list?.move(p.item.id, i)
  }
}
function drag(e: PointerEvent) {
  p.handleDrag?.()
  list?.start(p.item.id, e)
}
</script>
<template>
  <div class="cu-sort-item" :data-checked="item.checked">
    <button
      class="cu-icon-btn cu-handle"
      :disabled="list?.disabled.value"
      type="button"
      :aria-label="'Move ' + item.text"
      aria-keyshortcuts="ArrowUp ArrowDown"
      title="Drag or use ↑ and ↓"
      @keydown="move"
      @pointerdown="drag"
    >
      <GripVertical :size="17" />
    </button>
    <label>
      <input
        type="checkbox"
        :disabled="list?.disabled.value"
        :checked="item.checked"
        @change="emit('completeItem', item.id)"
      />
      <span
        ><strong>{{ item.text }}</strong
        ><small>{{ item.description }}</small></span
      >
    </label>
    <button
      class="cu-icon-btn"
      type="button"
      :disabled="list?.disabled.value"
      :aria-label="'Remove ' + item.text"
      @click="emit('removeItem', item.id)"
    >
      <X :size="15" />
    </button>
    <div v-if="isExpanded || $slots.extra" style="grid-column: 2/-1">
      <slot name="extra" :item="item" />
    </div>
  </div>
</template>
