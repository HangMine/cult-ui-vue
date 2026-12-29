import project from '../../growth/project.json'
import { items } from '../catalog'
import { createAnalytics, type Settings } from './posthog'

// Only scripts/gallery.mjs can supply this setting. The module runs before the
// initial readRoute() normalizes language and legacy URLs.
const settings: Settings | undefined = import.meta.env.CULT_ANALYTICS
export const metrics =
  settings && document.documentElement.dataset.galleryRoot
    ? createAnalytics(
        settings,
        project,
        new Set(['home', ...items.map((item) => item.id)]),
        new Set(['en', 'zh']),
      )
    : undefined

export const notice = metrics
  ? {
      zh: `允许 PostHog（${settings?.region === 'eu' ? '欧盟' : '美国'}）统计本次访问的组件浏览、推广来源和试玩操作。临时标识在 30 分钟无操作后失效。不发送输入内容或录屏，取消勾选即可停止。`,
      en: `Allow PostHog (${settings?.region === 'eu' ? 'EU' : 'US'}) to measure component views, campaign sources and demo actions for this visit. The temporary ID expires after 30 minutes of inactivity. No input text or recordings. Uncheck to stop.`,
    }
  : undefined

export function repositoryClick(event: MouseEvent, id: string) {
  if (
    event.isTrusted &&
    !event.defaultPrevented &&
    event.currentTarget instanceof HTMLAnchorElement &&
    event.currentTarget.href === 'https://github.com/HangMine/cult-ui-vue'
  )
    metrics?.track('github_click', id)
}
