export interface AnalyticsDataPoint {
  date: string
  label: string
  value: number
}

export interface AnalyticsGradientStop {
  offset: string
  color: string
}

export const DEFAULT_DATA: AnalyticsDataPoint[] = [
  { date: '2023-09-10', label: 'buy-it-now', value: 8420 },
  { date: '2023-10-15', label: 'buy-it-now', value: 12_891 },
  { date: '2023-12-10', label: 'buy-it-now', value: 21_291 },
  { date: '2024-01-20', label: 'buy-it-now', value: 28_530 },
  { date: '2024-02-15', label: 'buy-it-now', value: 30_102 },
  { date: '2024-03-10', label: 'buy-it-now', value: 33_847 },
  { date: '2024-04-10', label: 'buy-it-now', value: 40_171 },
]

export const DEFAULT_GRADIENT: AnalyticsGradientStop[] = [
  { offset: '0%', color: '#FF975C' },
  { offset: '33%', color: '#E9EB4E' },
  { offset: '66%', color: '#9AE13E' },
  { offset: '100%', color: '#35C442' },
]

export const PALETTE = ['#FF975C', '#EDBE4D', '#CBE749', '#A8E040', '#7DD83C', '#5CCC41', '#35C442']

export function dotColor(i: number, n: number, overrides?: string[]) {
  if (overrides?.[i]) {
    return overrides[i]
  }
  const t = n <= 1 ? 1 : i / (n - 1)
  const index = Math.round(Math.max(0, Math.min(1, t)) * (PALETTE.length - 1))
  return PALETTE[index] ?? '#35C442'
}

export function fmtDate(s: string) {
  return new Date(`${s}T00:00:00`).toLocaleDateString('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function fmtNum(n: number) {
  return n.toLocaleString('en-US')
}

/* ── Easing ── */
export const EASE_OUT = 'cubic-bezier(0.23,1,0.32,1)'

/* ── Tooltip ────────────────────────────────────────────────────────── */
export interface AnalyticsTooltipPoint extends AnalyticsDataPoint {
  x: number
  y: number
  formattedDate: string
  color: string
}

export interface AnalyticsTooltipProps {
  point: AnalyticsTooltipPoint
  color: string
  px: number
  py: number
  side: 'top' | 'bottom'
  valueLabel: string
  show: boolean
  /** When true, stacks above pinned/static tooltip cards */
  isHovered?: boolean
}

export interface AnalyticsLineChartProps {
  data?: AnalyticsDataPoint[]
  gradientStops?: AnalyticsGradientStop[]
  dotColors?: string[]
  gridLines?: number
  height?: number
  pinnedIndices?: number[]
  valueLabel?: string
  className?: string
}
