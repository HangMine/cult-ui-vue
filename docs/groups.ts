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

// Additional ports can follow the original catalog in a different order.
export function groupEntries<T extends { group: string }>(items: T[]) {
  const names = new Set(items.map((item) => item.group))
  return Array.from(names, (name) => ({ name, entries: items.filter((item) => item.group === name) }))
}
