<script setup lang="ts">
import { ref, useTemplateRef, computed } from 'vue'
import {
  GripVertical,
  Circle,
  CircleDashed,
  CircleCheck,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from '@lucide/vue'
import CollabAvatar from '../components/collab-avatar.vue'
import { TAG_VARIANTS, type DragState, type ColumnData, type ColumnStatus } from './kanban'
const p = defineProps<{
  column: ColumnData
  dragState?: DragState
  setDragState?: (s: DragState) => void
  target?: ColumnStatus
  disabled?: boolean
}>()
const emit = defineEmits<{
  drop: [id: string, from: ColumnStatus, to: ColumnStatus, index?: number, keyboard?: boolean]
  'update:dragState': [v: DragState]
  over: [v: ColumnStatus | undefined]
}>()
const root = useTemplateRef('root')
const statuses = ['todo', 'in-progress', 'done'] as const
const active = ref<string>(),
  pointer = ref<number>(),
  dx = ref(0),
  dy = ref(0)
const idx = computed(() => statuses.indexOf(p.column.id))
let x = 0,
  y = 0
function setDrag(s: DragState) {
  p.setDragState?.(s)
  emit('update:dragState', s)
}
function start(e: PointerEvent, id: string) {
  if (e.button !== 0 || !e.isPrimary || p.disabled) return
  const handle = e.currentTarget as HTMLElement
  handle.setPointerCapture(e.pointerId)
  x = e.clientX
  y = e.clientY
  pointer.value = e.pointerId
  active.value = id
  setDrag({ cardId: id, fromColumn: p.column.id })
}
function getTarget(e: PointerEvent) {
  const el = document
    .elementFromPoint(e.clientX, e.clientY)
    ?.closest<HTMLElement>('[data-kanban-column]')
  if (!el || el.closest('[data-kanban]') !== root.value?.closest('[data-kanban]')) return
  return el
}
function move(e: PointerEvent) {
  if (e.pointerId !== pointer.value) return
  dx.value = e.clientX - x
  dy.value = e.clientY - y
  emit('over', getTarget(e)?.dataset.kanbanColumn as ColumnStatus | undefined)
}
function cancel() {
  if (active.value === undefined) return
  active.value = undefined
  pointer.value = undefined
  dx.value = 0
  dy.value = 0
  emit('over', undefined)
  setDrag(null)
}
function end(e: PointerEvent) {
  if (e.pointerId !== pointer.value || !active.value) return
  const el = getTarget(e),
    id = el?.dataset.kanbanColumn as ColumnStatus
  if (el && id && Math.abs(e.clientX - x) + Math.abs(e.clientY - y) > 4) {
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-kanban-card]')).filter(
      (item) => item.dataset.kanbanCard !== active.value,
    )
    const index = items.findIndex((item) => {
      const box = item.getBoundingClientRect()
      return e.clientY < box.top + box.height / 2
    })
    emit('drop', active.value, p.column.id, id, index)
  }
  cancel()
}
function adjacent(id: string, direction: number) {
  if (p.disabled) return
  const next = statuses[idx.value + direction]
  if (next) emit('drop', id, p.column.id, next, -1, true)
}
function vertical(id: string, index: number) {
  if (p.disabled || index < 0 || index >= p.column.cards.length) return
  emit('drop', id, p.column.id, p.column.id, index, true)
}
function leaving(el: Element) {
  // Vue keeps a leaving node around briefly. Only the destination is interactive.
  el.removeAttribute('data-kanban-card')
  el.setAttribute('inert', '')
}
</script>
<template>
  <section
    ref="root"
    class="cu-kanban-col"
    :data-kanban-column="column.id"
    :data-over="target === column.id"
    :aria-label="column.title"
    @pointermove="move"
    @pointerup="end"
    @lostpointercapture="cancel"
    @pointercancel="cancel"
    @keydown.esc="cancel"
  >
    <slot name="header" :column="column">
      <header>
        <component
          :is="
            column.status === 'done'
              ? CircleCheck
              : column.status === 'in-progress'
                ? CircleDashed
                : Circle
          "
          :size="15"
        />{{ column.title }} <small>{{ column.cards.length }}</small>
      </header>
    </slot>
    <TransitionGroup name="cu-kb" tag="div" class="cu-kanban-stack" @before-leave="leaving">
      <article
        v-for="(card, index) in column.cards"
        :key="card.id"
        class="cu-kanban-card"
        :data-kanban-card="card.id"
        :data-drag="active === card.id"
        :data-done="column.status === 'done'"
        :style="active === card.id ? { translate: dx + 'px ' + dy + 'px' } : undefined"
      >
        <button
          type="button"
          :disabled="disabled"
          class="cu-icon-btn cu-kanban-grip"
          :aria-label="'Move ' + card.title"
          title="Drag or use arrow keys"
          aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"
          @pointerdown="start($event, card.id)"
          @keydown.left.prevent="adjacent(card.id, -1)"
          @keydown.right.prevent="adjacent(card.id, 1)"
          @keydown.up.prevent="vertical(card.id, index - 1)"
          @keydown.down.prevent="vertical(card.id, index + 1)"
        >
          <GripVertical :size="16" />
        </button>
        <slot name="card" :card="card" :column="column" :index="index">
          <h4>{{ card.title }}</h4>
          <div v-if="card.tags?.length" class="cu-inline">
            <b
              v-for="tag in card.tags"
              :key="tag.label"
              :style="{
                background: TAG_VARIANTS[tag.variant].bg,
                '--tag': TAG_VARIANTS[tag.variant].color,
              }"
              >{{ tag.label }}</b
            >
          </div>
          <footer>
            <img
              v-if="card.assignee?.avatar"
              :src="card.assignee.avatar"
              :alt="card.assignee.name"
              width="22"
              height="22"
            /><CollabAvatar v-else-if="card.assignee" :name="card.assignee.name" :size="22" />
            <small v-if="card.date"><CalendarDays :size="13" />{{ card.date }}</small>
            <span style="flex: 1" />
            <button
              v-if="idx > 0"
              class="cu-icon-btn"
              :disabled="disabled"
              type="button"
              :aria-label="'Previous column for ' + card.title"
              @click="adjacent(card.id, -1)"
            >
              <ChevronLeft :size="15" />
            </button>
            <button
              v-if="idx < 2"
              class="cu-icon-btn"
              :disabled="disabled"
              type="button"
              :aria-label="'Next column for ' + card.title"
              @click="adjacent(card.id, 1)"
            >
              <ChevronRight :size="15" />
            </button>
          </footer>
        </slot>
      </article>
    </TransitionGroup>
  </section>
</template>
