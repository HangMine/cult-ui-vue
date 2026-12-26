import { artwork } from './artwork'
import type { SVGAttributes, VNode } from 'vue'
export type AnalyticsHeroChartDatum = {
  label: string
  value: number
}

export type AnalyticsHeroSourceIconKey =
  'google' | 'vercel' | 'x' | 'yc' | 'splitbee' | 'linear' | 'github'

export type AnalyticsHeroSource = {
  name: string
  visitors: number
  icon: AnalyticsHeroSourceIconKey
}

export type AnalyticsHeroLog = {
  time: string
  rt: 'mw' | 'fe'
  method: string
  status: number
  path: string
}

export const ANALYTICS_HERO_CHART_DATA: AnalyticsHeroChartDatum[] = [
  { label: 'Fri May 10 6am - 7am', value: 142_310 },
  { label: 'Fri May 10 7am - 8am', value: 142_310 },
  { label: 'Fri May 10 8am - 9am', value: 285_420 },
  { label: 'Fri May 10 9am - 10am', value: 428_530 },
  { label: 'Fri May 10 10am - 11am', value: 428_530 },
  { label: 'Fri May 10 11am - 12pm', value: 609_797 },
  { label: 'Fri May 10 12pm - 1pm', value: 752_640 },
  { label: 'Fri May 10 1pm - 2pm', value: 618_070 },
  { label: 'Fri May 10 2pm - 3pm', value: 895_750 },
  { label: 'Fri May 10 3pm - 4pm', value: 752_640 },
  { label: 'Fri May 10 4pm - 5pm', value: 895_750 },
  { label: 'Fri May 10 5pm - 6pm', value: 895_750 },
  { label: 'Fri May 10 6pm - 7pm', value: 1_038_860 },
]

export const ANALYTICS_HERO_SOURCES: AnalyticsHeroSource[] = [
  { name: 'search.example', visitors: 259_010, icon: 'google' },
  { name: 'preview.example', visitors: 132_821, icon: 'vercel' },
  { name: 'social.example', visitors: 51_280, icon: 'x' },
  { name: 'community.example', visitors: 27_102, icon: 'yc' },
  { name: 'newsletter.example', visitors: 20_186, icon: 'splitbee' },
  { name: 'roadmap.example', visitors: 18_281, icon: 'linear' },
  { name: 'notes.example', visitors: 13_021, icon: 'github' },
]

export const ANALYTICS_HERO_LOGS: AnalyticsHeroLog[] = [
  {
    time: '24:59',
    rt: 'mw',
    method: 'GET',
    status: 200,
    path: '/app/front/ap...',
  },
  { time: '24.52', rt: 'fe', method: 'GET', status: 200, path: '/status/api' },
  { time: '24.50', rt: 'mw', method: 'GET', status: 200, path: '/docs' },
  { time: '24.43', rt: 'fe', method: 'GET', status: 200, path: '/api/jwt' },
]

export const ANALYTICS_HERO_STOPS = [
  '#FF975C',
  '#FAA95A',
  '#F5BE57',
  '#EED353',
  '#EAE550',
  '#D7E84B',
  '#C2E447',
  '#B2E444',
  '#9ADD3E',
  '#84DB40',
  '#67D141',
  '#4ECB42',
  '#37C442',
] as const

export function getAnalyticsHeroColor(index: number) {
  return ANALYTICS_HERO_STOPS[Math.max(0, Math.min(index, ANALYTICS_HERO_STOPS.length - 1))]
}

export function AnalyticsHeroGoogleIcon(props: SVGAttributes) {
  return (
    <svg
      aria-hidden="true"
      data-slot="analytics-hero-icon-google"
      focusable="false"
      height="15"
      viewBox="0 0 100 100"
      width="15"
      {...props}
    >
      {artwork('Bloom')}
    </svg>
  )
}

export function AnalyticsHeroVercelIcon(props: SVGAttributes) {
  return (
    <svg
      aria-hidden="true"
      data-slot="analytics-hero-icon-vercel"
      focusable="false"
      height="15"
      viewBox="0 0 100 100"
      width="15"
      {...props}
    >
      {artwork('Stack')}
    </svg>
  )
}

export function AnalyticsHeroXIcon(props: SVGAttributes) {
  return (
    <svg
      aria-hidden="true"
      data-slot="analytics-hero-icon-x"
      focusable="false"
      height="15"
      viewBox="0 0 100 100"
      width="15"
      {...props}
    >
      {artwork('Pulse')}
    </svg>
  )
}

export function AnalyticsHeroYcIcon(props: SVGAttributes) {
  return (
    <svg
      aria-hidden="true"
      data-slot="analytics-hero-icon-yc"
      focusable="false"
      height="15"
      viewBox="0 0 100 100"
      width="15"
      {...props}
    >
      {artwork('Pixel')}
    </svg>
  )
}

export function AnalyticsHeroSplitbeeIcon(props: SVGAttributes) {
  return (
    <svg
      aria-hidden="true"
      data-slot="analytics-hero-icon-splitbee"
      focusable="false"
      height="15"
      viewBox="0 0 100 100"
      width="15"
      {...props}
    >
      {artwork('Tide')}
    </svg>
  )
}

export function AnalyticsHeroLinearIcon(props: SVGAttributes) {
  return (
    <svg
      aria-hidden="true"
      data-slot="analytics-hero-icon-linear"
      focusable="false"
      height="15"
      viewBox="0 0 100 100"
      width="15"
      {...props}
    >
      {artwork('Tile')}
    </svg>
  )
}

export function AnalyticsHeroGithubIcon(props: SVGAttributes) {
  return (
    <svg
      aria-hidden="true"
      data-slot="analytics-hero-icon-github"
      focusable="false"
      height="15"
      viewBox="0 0 100 100"
      width="15"
      {...props}
    >
      {artwork('Grove')}
    </svg>
  )
}

export const ANALYTICS_HERO_ICONS: Record<AnalyticsHeroSourceIconKey, (props: SVGAttributes) => VNode> =
  {
    google: AnalyticsHeroGoogleIcon,
    vercel: AnalyticsHeroVercelIcon,
    x: AnalyticsHeroXIcon,
    yc: AnalyticsHeroYcIcon,
    splitbee: AnalyticsHeroSplitbeeIcon,
    linear: AnalyticsHeroLinearIcon,
    github: AnalyticsHeroGithubIcon,
  }
