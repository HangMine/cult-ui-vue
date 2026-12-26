export { default as KanbanBoard, Column, gentleSpring } from '../components/kanban-board.vue'
import type { PublicProps } from '../shared/public-props'
export type { Assignee, CardData, CardTag, ColumnData, ColumnStatus, DragState, TagVariant } from '../shared/kanban'
export type ColumnProps = PublicProps<typeof import('../components/kanban-board.vue').Column>
