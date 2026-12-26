var e=`<script lang="ts">
export { default as Column } from '../shared/KanbanColumn.vue'
export { gentleSpring } from '../shared/kanban'
<\/script>
<script setup lang="ts">
import { ref, nextTick, useTemplateRef } from 'vue'
import type { ColumnData, DragState, ColumnStatus } from '../shared/kanban'
import KanbanColumn from '../shared/KanbanColumn.vue'
import { useControllable } from '../shared/model'
const p = defineProps<{
  columns?: ColumnData[]
  modelValue?: ColumnData[]
  defaultColumns?: ColumnData[]
  disabled?: boolean
}>()
const emit = defineEmits<{
  'update:columns': [v: ColumnData[]]
  'update:modelValue': [v: ColumnData[]]
  drop: [id: string, from: ColumnStatus, to: ColumnStatus, index: number]
}>()
const list = useControllable<ColumnData[]>(
  () => p.modelValue ?? p.columns,
  p.defaultColumns ?? [],
  (v) => {
    emit('update:modelValue', v)
    emit('update:columns', v)
  },
)
const drag = ref<DragState>(null),
  target = ref<ColumnStatus>(),
  message = ref('')
const root = useTemplateRef('board')
function move(id: string, from: ColumnStatus, to: ColumnStatus, index = -1, keyboard = false) {
  if (p.disabled) return
  const start = list.value.find((c) => c.id === from),
    end = list.value.find((c) => c.id === to)
  const item = start?.cards.find((c) => c.id === id)
  if (!start || !end || !item) return
  const cards = end.cards.filter((c) => c.id !== id)
  const at = index === -1 ? cards.length : Math.max(0, Math.min(cards.length, index))
  cards.splice(at, 0, item)
  list.value = list.value.map((col) =>
    col === end
      ? { ...col, cards }
      : col === start
        ? { ...col, cards: start.cards.filter((c) => c.id !== id) }
        : col,
  )
  emit('drop', id, from, to, at)
  message.value = item.title + ' → ' + end.title + ' · ' + (at + 1) + ' / ' + cards.length
  if (keyboard)
    nextTick(() => {
      const destination = root.value?.querySelector('[data-kanban-column="' + to + '"]')
      const moved = Array.from(
        destination?.querySelectorAll<HTMLElement>('[data-kanban-card]') ?? [],
      ).find((el) => el.dataset.kanbanCard === id)
      moved?.querySelector('button')?.focus()
    })
}
<\/script>
<template>
  <div class="cu-kanban" data-kanban ref="board">
    <KanbanColumn
      v-for="col in list"
      :key="col.id"
      :column="col"
      :disabled="disabled"
      :drag-state="drag"
      :target="target"
      @update:drag-state="drag = $event"
      @over="target = $event"
      @drop="move"
    >
      <template v-if="$slots.card" #card="scope"><slot name="card" v-bind="scope" /></template>
      <template v-if="$slots.header" #header="scope"><slot name="header" v-bind="scope" /></template>
    </KanbanColumn>
    <span class="cu-sr-only" role="status">{{ message }}</span>
  </div>
</template>
`;export{e as default};