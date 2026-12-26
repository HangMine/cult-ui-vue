var e=`<script lang="ts">
export { default as SortableListItem } from '../shared/SortableListItem.vue'
<\/script>
<script setup lang="ts">
import { provide, ref, computed, useTemplateRef } from 'vue'
import { sortKey, type SortItem } from '../shared/sort'
import SortItemRow from '../shared/SortableListItem.vue'
import { useControllable } from '../shared/model'
const p = withDefaults(
  defineProps<{
    items?: SortItem[]
    modelValue?: SortItem[]
    defaultItems?: SortItem[]
    setItems?: (items: SortItem[]) => void
    disabled?: boolean
  }>(),
  { defaultItems: () => [] },
)
const emit = defineEmits<{
  'update:modelValue': [v: SortItem[]]
  'update:items': [v: SortItem[]]
  completeItem: [id: number]
  removeItem: [id: number]
  reorder: [v: SortItem[]]
}>()
const list = useControllable(
  () => p.modelValue ?? p.items,
  p.defaultItems,
  (v) => {
    emit('update:modelValue', v)
    emit('update:items', v)
    p.setItems?.(v)
  },
)
const root = useTemplateRef('root')
const dragging = ref<number>(),
  target = ref<number>(),
  message = ref('')
function remove(id: number) {
  if (p.disabled) return
  list.value = list.value.filter((v) => v.id !== id)
  emit('removeItem', id)
}
function complete(id: number) {
  if (p.disabled) return
  list.value = list.value.map((v) => (v.id !== id ? v : { ...v, checked: !v.checked }))
  emit('completeItem', id)
}
function move(id: number, to: number) {
  if (p.disabled) return
  const rows = list.value.slice()
  const index = rows.findIndex((v) => v.id === id)
  if (index < 0 || to < 0 || to >= rows.length || index === to) return
  const [item] = rows.splice(index, 1)
  if (!item) return
  rows.splice(to, 0, item)
  list.value = rows
  emit('reorder', rows)
  message.value = item.text + ' moved to ' + (to + 1) + ' of ' + rows.length
}
function start(id: number, e: PointerEvent) {
  if (p.disabled || e.button !== 0 || !e.isPrimary) return
  const handle = e.currentTarget as HTMLElement
  handle.setPointerCapture(e.pointerId)
  dragging.value = target.value = id
}
function hover(e: PointerEvent) {
  if (dragging.value === undefined || !root.value) return
  const nodes = root.value.querySelectorAll<HTMLElement>('[data-sort-id]')
  let closest = Infinity
  for (const el of nodes) {
    const box = el.getBoundingClientRect()
    const delta = Math.abs(e.clientY - box.top - box.height / 2)
    if (delta < closest) {
      closest = delta
      target.value = Number(el.dataset.sortId)
    }
  }
}
function cancel() {
  dragging.value = target.value = undefined
}
function finish(e: PointerEvent) {
  if (dragging.value === undefined) return
  hover(e)
  move(
    dragging.value,
    list.value.findIndex((x) => x.id === target.value),
  )
  cancel()
}
provide(sortKey, { start, move, disabled: computed(() => p.disabled) })
<\/script>
<template>
  <div
    ref="root"
    class="cu-sort-wrap"
    @pointermove="hover"
    @pointerup="finish"
    @pointercancel="cancel"
    @lostpointercapture="cancel"
    @keydown.esc="cancel"
  >
    <TransitionGroup name="cu-sort" tag="ol" class="cu-sort-list">
      <li
        v-for="(item, order) of list"
        :key="item.id"
        :data-sort-id="item.id"
        :data-drag="item.id === dragging"
        :data-target="item.id === target"
        class="cu-sort-row"
      >
        <slot
          :item="item"
          :order="order"
          :on-complete-item="complete"
          :on-remove-item="remove"
          :move="(to: number) => move(item.id, to)"
        >
          <SortItemRow :item="item" :order="order" @complete-item="complete" @remove-item="remove"
            ><template v-if="$slots.extra" #extra><slot name="extra" :item="item" /></template
          ></SortItemRow>
        </slot>
      </li>
    </TransitionGroup>
    <span class="cu-sr-only" role="status">{{ message }}</span>
  </div>
</template>
`;export{e as default};