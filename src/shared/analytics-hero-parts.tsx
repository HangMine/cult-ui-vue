import {
  type Slot,
  type SlotsType,
  computed,
  defineComponent,
  h,
  ref,
  useId,
  watch,
  type VNodeChild,
} from 'vue'
import { ArrowUpRight } from '@lucide/vue'
import { clamp } from './model'
import { part } from './primitive'
import {
  getAnalyticsHeroColor,
  ANALYTICS_HERO_ICONS,
  ANALYTICS_HERO_STOPS,
  type AnalyticsHeroChartDatum,
  type AnalyticsHeroSource,
  type AnalyticsHeroLog,
} from './analytics-hero-data'
const count = new Intl.NumberFormat('en-US')
export const AnalyticsHeroCrosshair = part('AnalyticsHeroCrosshair', 'span', 'cu-dash-cross', {
  'data-slot': 'analytics-hero-crosshair',
  'aria-hidden': 'true',
})
export interface AnalyticsHeroGridLinesProps {
  cols: number
  rows: number
}
export function AnalyticsHeroGridLines({ cols, rows }: AnalyticsHeroGridLinesProps) {
  return (
    <div
      class="cu-dash-grid"
      data-slot="analytics-hero-grid"
      aria-hidden="true"
      style={{ backgroundSize: 100 / Math.max(1, cols) + '% ' + 100 / Math.max(1, rows) + '%' }}
    >
      {['nw', 'ne', 'sw', 'se'].map((d) => (
        <AnalyticsHeroCrosshair key={d} class={'at-' + d} />
      ))}
    </div>
  )
}

function series(data: AnalyticsHeroChartDatum[]) {
  const max = data.reduce((m, d) => Math.max(m, Number.isFinite(d.value) ? d.value : 0), 1)
  return data.map((d, i) => ({
    x: data.length > 1 ? (i / (data.length - 1)) * 960 : 480,
    y: 540 - ((Number.isFinite(d.value) ? Math.max(0, d.value) : 0) / max) * 480,
  }))
}
export interface AnalyticsHeroChartProps {
  data: AnalyticsHeroChartDatum[]
  hovered?: number | null
  onHover?: (index: number | null) => void
}
export const AnalyticsHeroChart = defineComponent(
  (p: AnalyticsHeroChartProps) => {
    const id = useId()
    const points = computed(() => series(p.data))
    const local = ref<number | null>(null)
    const current = computed(() => (p.hovered === undefined ? local.value : p.hovered))
    function update(value: number | null) {
      if (!p.data.length) value = null
      if (value === current.value) return
      local.value = value
      p.onHover?.(value)
    }
    watch(
      () => p.data.length,
      (n) => {
        if (current.value !== null && current.value >= n) update(null)
      },
    )
    function move(event: PointerEvent) {
      const bounds = (event.currentTarget as HTMLElement).getBoundingClientRect()
      if (!bounds.width || !p.data.length) return
      update(
        Math.round(clamp((event.clientX - bounds.left) / bounds.width, 0, 1) * (p.data.length - 1)),
      )
    }
    function key(event: KeyboardEvent) {
      const last = p.data.length - 1,
        index = current.value ?? 0
      const value = {
        ArrowLeft: index - 1,
        ArrowRight: index + 1,
        ArrowDown: index - 1,
        ArrowUp: index + 1,
        Home: 0,
        End: last,
        Escape: null,
      }[event.key]
      if (value === undefined) return
      event.preventDefault()
      update(value === null ? null : clamp(value, 0, last))
    }
    return () => {
      const list = points.value
      const line = list.map((p, i) => (i ? 'L' : 'M') + p.x + ' ' + p.y).join(' ')
      const active = current.value === null ? undefined : list[current.value]
      const datum = p.data[current.value ?? 0]
      return (
        <div
          class="cu-dash-chart"
          data-slot="analytics-hero-chart"
          role={list.length ? 'slider' : 'img'}
          aria-label={list.length ? 'Visitors over time' : 'No visitor data'}
          tabindex={list.length ? 0 : undefined}
          aria-valuemin={list.length ? 0 : undefined}
          aria-valuemax={list.length ? list.length - 1 : undefined}
          aria-valuenow={list.length ? (current.value ?? 0) : undefined}
          aria-valuetext={
            datum ? datum.label + ', ' + count.format(datum.value) + ' visitors' : undefined
          }
          onFocus={() => update(current.value ?? 0)}
          onBlur={() => update(null)}
          onPointerdown={move}
          onPointermove={move}
          onPointerleave={(e: PointerEvent) => {
            if (e.pointerType === 'mouse') update(null)
          }}
          onKeydown={key}
        >
          <svg preserveAspectRatio="none" viewBox="0 0 960 560" aria-hidden="true">
            <defs>
              <linearGradient
                id={id + '-line'}
                x1="0"
                y1="560"
                x2="960"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                {['#ff975c', '#e9eb4e', '#9ae13e', '#35c442'].map((c, i) => (
                  <stop key={c} offset={i / 3} stop-color={c} />
                ))}
              </linearGradient>
              <clipPath id={id + '-clip'}>
                <rect width={active?.x ?? 0} height={560} />
              </clipPath>
            </defs>
            {line ? (
              <path
                d={line + ' L960 560 L0 560 Z'}
                fill={'url(#' + id + '-line)'}
                clip-path={'url(#' + id + '-clip)'}
                opacity=".1"
              />
            ) : null}
            {line ? (
              <path
                d={line}
                fill="none"
                stroke={'url(#' + id + '-line)'}
                stroke-width="2"
                vector-effect="non-scaling-stroke"
              />
            ) : null}
            {active && (
              <line
                data-slot="analytics-hero-hover-line"
                y1={0}
                y2={560}
                x1={active.x}
                x2={active.x}
                stroke="currentColor"
                opacity=".35"
                vector-effect="non-scaling-stroke"
              />
            )}
            {list.map((point, i) => (
              <g key={i}>
                {point === active && (
                  <circle cx={point.x} cy={point.y} r={14} fill="currentColor" opacity=".13" />
                )}
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={point === active ? 7 : 4.5}
                  fill={getAnalyticsHeroColor(
                    Math.round((point.x / 960) * (ANALYTICS_HERO_STOPS.length - 1)),
                  )}
                  stroke="var(--cu-surface)"
                  stroke-width={point === active ? 2 : 1}
                />
              </g>
            ))}
          </svg>
        </div>
      )
    }
  },
  { name: 'AnalyticsHeroChart', props: ['data', 'hovered', 'onHover'] },
)
export interface AnalyticsHeroTooltipProps {
  data: AnalyticsHeroChartDatum[]
  index: number | null
  containerRef?: HTMLElement | null
  sectionRef?: HTMLElement | null
}
export function AnalyticsHeroTooltip({
  data,
  index,
  containerRef,
  sectionRef,
}: AnalyticsHeroTooltipProps) {
  if (index === null || !data[index]) return null
  const pos = series(data)[index]
  if (!pos) return null
  const chart = containerRef?.getBoundingClientRect(),
    section = sectionRef?.getBoundingClientRect()
  const left =
    chart && section
      ? chart.left - section.left + (chart.width * pos.x) / 960 + 'px'
      : pos.x / 9.6 + '%'
  const top =
    chart && section ? chart.top - section.top + (chart.height * pos.y) / 560 + 'px' : pos.y / 5.6 + '%'
  return (
    <div
      class="cu-dash-tooltip"
      data-slot="analytics-hero-tooltip"
      role="tooltip"
      data-above={pos.y > 365}
      style={{ left: 'clamp(min(50%,110px),' + left + ',max(50%,100% - 110px))', top }}
    >
      <strong>
        Visitors <span>{count.format(data[index].value)}</span>
      </strong>
      <small>{data[index].label}</small>
    </div>
  )
}
export interface AnalyticsHeroAppLogsProps {
  logs: AnalyticsHeroLog[]
  timestamp?: string
}
export function AnalyticsHeroAppLogs({ logs, timestamp = '13:39' }: AnalyticsHeroAppLogsProps) {
  return (
    <div class="cu-dash-card cu-dash-log" data-slot="analytics-hero-app-logs">
      <header>
        App Logs<time>{timestamp}</time>
      </header>
      {logs.map((l, i) => (
        <div class="cu-dash-record" key={i}>
          <time>{l.time}</time>
          <i>{l.rt}</i>
          <span>{l.method}</span>
          <b data-error={l.status >= 400}>{l.status}</b>
          <code>{l.path}</code>
        </div>
      ))}
    </div>
  )
}
export interface AnalyticsHeroTopSourcesProps {
  sources: AnalyticsHeroSource[]
}
export function AnalyticsHeroTopSources({ sources }: AnalyticsHeroTopSourcesProps) {
  const max = sources.reduce((m, s) => Math.max(m, s.visitors), 1)
  return (
    <div data-slot="analytics-hero-top-sources" class="cu-dash-card cu-dash-sources">
      <header>
        Top Sources<small>Visitors</small>
      </header>
      {sources.map((s, i) => (
        <div class="cu-dash-source" key={i}>
          <i style={{ width: Math.max(0, (s.visitors / max) * 100) + '%' }} />
          {ANALYTICS_HERO_ICONS[s.icon]
            ? h(ANALYTICS_HERO_ICONS[s.icon], { width: 15, height: 15, 'aria-hidden': true })
            : null}
          <span>{s.name}</span>
          <b>{count.format(s.visitors)}</b>
        </div>
      ))}
    </div>
  )
}
export interface AnalyticsHeroCopyProps {
  visible?: boolean
  title?: string
  description?: string
  deployLabel?: string
  demoLabel?: string
  onDeploy?: () => void
  onDemo?: () => void
}
export const AnalyticsHeroCopy = defineComponent(
  (p: AnalyticsHeroCopyProps, { slots }) =>
    () => (
      <div class="cu-dash-copy" data-slot="analytics-hero-copy" data-visible={p.visible !== false}>
        <h2>{slots.title?.() ?? p.title ?? 'Understand production from the inside out.'}</h2>
        <p>
          {slots.description?.() ??
            p.description ??
            'Explore sample traffic, referrers and request logs in one view.'}
        </p>
        <div>
          {slots.actions?.() ?? (
            <>
              <button type="button" class="cu-action" onClick={p.onDeploy}>
                <svg width="13" height="12" viewBox="0 0 13 12" aria-hidden="true">
                  <path d="M6.5 0 13 12H0Z" fill="currentColor" />
                </svg>
                {p.deployLabel ?? 'Deploy Now'}
              </button>
              <button type="button" class="cu-action cu-subtle" onClick={p.onDemo}>
                {p.demoLabel ?? 'Get a Demo'}
                <ArrowUpRight size={14} />
              </button>
            </>
          )}
        </div>
      </div>
    ),
  {
    name: 'AnalyticsHeroCopy',
    slots: Object as SlotsType<{ title?: Slot; description?: Slot; actions?: Slot }>,
    props: ['title', 'description', 'deployLabel', 'demoLabel', 'visible', 'onDeploy', 'onDemo'],
  },
)
export interface AnalyticsHeroVisualProps {
  logs: AnalyticsHeroLog[]
  sources: AnalyticsHeroSource[]
  logsTimestamp?: string
}
export function AnalyticsHeroVisual({ logs, sources, logsTimestamp }: AnalyticsHeroVisualProps) {
  return (
    <div class="cu-dash-visual" data-slot="analytics-hero-visual">
      <AnalyticsHeroAppLogs logs={logs} timestamp={logsTimestamp} />
      <AnalyticsHeroTopSources sources={sources} />
    </div>
  )
}
