import type { InjectionKey, ComputedRef } from 'vue'
export interface SortItem {
  id: number
  text: string
  description: string
  checked: boolean
}
export const sortKey: InjectionKey<{
  start: (id: number, e: PointerEvent) => void
  move: (id: number, index: number) => void
  disabled: ComputedRef<boolean>
}> = Symbol('SortableList')
