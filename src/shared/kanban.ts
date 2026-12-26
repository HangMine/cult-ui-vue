export const TAG_VARIANTS = {
  feature: { bg: 'rgba(59,130,246,0.10)', color: '#2563eb' },
  bug: { bg: 'rgba(239,68,68,0.10)', color: '#dc2626' },
  design: { bg: 'rgba(168,85,247,0.10)', color: '#9333ea' },
  done: { bg: 'rgba(16,185,129,0.10)', color: '#059669' },
  improvement: { bg: 'rgba(245,158,11,0.10)', color: '#d97706' },
  docs: { bg: 'rgba(6,182,212,0.10)', color: '#0891b2' },
}

export type TagVariant = keyof typeof TAG_VARIANTS
export type ColumnStatus = 'todo' | 'in-progress' | 'done'

export type CardTag = {
  label: string
  variant: TagVariant
}

export type Assignee = {
  name: string
  avatar?: string
}

export type CardData = {
  id: string
  title: string
  tags?: CardTag[]
  assignee?: Assignee
  date?: string
}

export type ColumnData = {
  id: ColumnStatus
  title: string
  status: ColumnStatus
  cards: CardData[]
}

export type DragState = {
  cardId: string
  fromColumn: ColumnStatus
} | null

export const gentleSpring = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 26,
}
