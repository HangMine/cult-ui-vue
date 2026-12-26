import all from '../catalog/library.json'
import inventory from '../catalog/upstream.json'
import { ref, computed, watch } from 'vue'

export interface Entry {
  id: string
  component: string
  source: string
  title: string
  zh: string
  group: string
  subgroup?: string
  slug?: string
  description: string
  descriptionZh: string
  parts: string[]
  extra: boolean
}
export const items = all as Entry[]
export const aliases: Record<string, string> = { ...inventory.aliases, 'expandable-card': 'expandable' }
const sources = new Map([...inventory.ui, ...inventory.extras].map((item) => [item.name, item.path]))
export function original(item: Entry) {
  if (item.slug) return 'https://www.cult-ui.com/docs/components/' + item.slug
  const source = sources.get(item.id)
  return source
    ? 'https://github.com/nolly-studio/cult-ui/blob/' +
        inventory.revision +
        '/apps/www/' +
        encodeURI(source)
    : 'https://github.com/' + inventory.repository
}
export const groups: Record<string, string> = {
  AI: 'AI 交互',
  'App & Workspace': '应用与工作区',
  'Form Controls': '表单控件',
  'Feedback & Status': '反馈与状态',
  'Navigation & Overlays': '导航与浮层',
  'Onboarding & Flows': '引导与流程',
  Buttons: '按钮',
  Cards: '卡片',
  'Landing Pages': '营销页面',
  Illustrations: '动态图解',
  'Media & Mockups': '媒体与设备',
  'Backgrounds & Effects': '背景与特效',
  Typography: '文字与排版',
}
export const featured = [
  'lightboard',
  'dynamic-island',
  'halo-button',
  'globe',
  'halo-switch',
  'texture-card',
  'direction-aware-tabs',
  'analytics-chart',
  'hero-liquid-metal',
  'copy-button',
  'ai-blob-warp',
  'timer',
  'prompt-composer',
  'glow-button',
  'apple-keyboard',
  'color-picker',
  'halo-dropzone',
  'grid-beam',
  'gradient-heading',
  'base-tooltip',
  'feature-voting',
  'dock',
  'halo-badge',
  'wizard-expandable',
  'loading-carousel',
]
export const sorted = computed(() => [...items].sort((a, b) => rank(a.id) - rank(b.id)))
const rank = (slug: string) => (featured.includes(slug) ? featured.indexOf(slug) : 1000)
export const groupList = Object.keys(groups).filter((group) =>
  items.some((item) => item.group === group),
)

function preference<T>(key: string, initial: T) {
  const name = 'cult-ui-vue:' + key
  let data: T = initial
  try {
    const raw = localStorage.getItem(name)
    if (raw !== null) {
      const value = JSON.parse(raw)
      if (typeof value === typeof initial && Array.isArray(value) === Array.isArray(initial))
        data = value
    }
  } catch {
    /* Optional local preference */
  }
  const state = ref<T>(data)
  watch(
    state,
    (value) => {
      try {
        localStorage.setItem(name, JSON.stringify(value))
      } catch {
        /* Storage can be disabled. */
      }
    },
    { deep: true },
  )
  return state
}
export const dark = preference('dark', false)
export const english = preference('english', !navigator.language.startsWith('zh'))
export const favorites = preference<string[]>('favorites', [])
export const t = (zh: string, en: string) => (english.value ? en : zh)
export const groupName = (id: string) => t(groups[id] ?? id, id)
export function toggleFavorite(id: string) {
  favorites.value = favorites.value.includes(id)
    ? favorites.value.filter((f) => f !== id)
    : [...favorites.value, id]
}
export function matches(entry: Entry, text: string) {
  const query = text.toLowerCase().replace(/[\s_-]/g, '')
  return [
    entry.id,
    entry.component,
    entry.title,
    entry.zh,
    entry.group,
    groups[entry.group],
    ...entry.parts,
    ...Object.keys(aliases).filter((k) => aliases[k] === entry.id),
  ].some((value) =>
    value
      ?.toLowerCase()
      .replace(/[\s_-]/g, '')
      .includes(query),
  )
}
