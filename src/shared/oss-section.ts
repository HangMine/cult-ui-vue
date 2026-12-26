import { type Slot, type SlotsType, cloneVNode, defineComponent, h, isVNode, toRaw } from 'vue'
import { part } from './primitive'
import type { OSSProject } from './oss-projects'
export const ProjectIcon = defineComponent(
  (p: { icon: OSSProject['icon'] }) => () => (isVNode(p.icon) ? cloneVNode(p.icon) : h(toRaw(p.icon))),
  { props: ['icon'], name: 'ProjectIcon' },
)
const PanelGrid = defineComponent(
  (p: { withBottomBorder?: boolean }, { slots }) =>
    () =>
      h('div', { class: ['cu-oss-panel', p.withBottomBorder && 'is-divided'] }, slots.default?.()),
  {
    props: ['withBottomBorder'],
    name: 'OSSSectionPanelGrid',
    slots: Object as SlotsType<{ default?: Slot }>,
  },
)
const PanelImage = defineComponent(
  (p: { src: string; alt: string }) => () =>
    h('img', { class: 'cu-oss-image', src: p.src, alt: p.alt, loading: 'lazy', decoding: 'async' }),
  { props: ['src', 'alt'], name: 'OSSSectionPanelImage' },
)
export const OSSSectionComponents = {
  Container: part('OSSSectionContainer', 'section', 'cu-oss-container'),
  Sidebar: part('OSSSectionSidebar', 'nav', 'cu-oss-sidebar', { 'aria-label': 'Projects' }),
  SidebarList: part('OSSSectionSidebarList', 'ul', 'cu-oss-list'),
  SidebarItem: part('OSSSectionSidebarItem', 'li', 'cu-oss-item'),
  Panels: part('OSSSectionPanels', 'div', 'cu-oss-panels'),
  PanelGrid,
  PanelContent: part('OSSSectionPanelContent', 'div', 'cu-oss-content'),
  PanelImage,
}
