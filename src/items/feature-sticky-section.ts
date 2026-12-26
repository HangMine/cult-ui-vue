export { default as OSSSection, StickySection, defaultOSSSectionProjects, OSSSectionComponents } from '../components/feature-sticky-section.vue'
import type { PublicProps } from '../shared/public-props'
export type { OSSProject } from '../shared/oss-projects'
export type { StickySectionContentProps, StickySectionItemProps, StickySectionListProps, StickySectionPanelProps, StickySectionRootProps, StickySectionTriggerProps, StickySectionWrapperProps } from '../shared/sticky'
export type OSSSectionContainerProps = PublicProps<typeof import('../components/feature-sticky-section.vue').OSSSectionComponents.Container>
export type OSSSectionPanelContentProps = PublicProps<typeof import('../components/feature-sticky-section.vue').OSSSectionComponents.PanelContent>
export type OSSSectionPanelGridProps = PublicProps<typeof import('../components/feature-sticky-section.vue').OSSSectionComponents.PanelGrid>
export type OSSSectionPanelImageProps = PublicProps<typeof import('../components/feature-sticky-section.vue').OSSSectionComponents.PanelImage>
export type OSSSectionPanelsProps = PublicProps<typeof import('../components/feature-sticky-section.vue').OSSSectionComponents.Panels>
export type OSSSectionProps = PublicProps<typeof import('../components/feature-sticky-section.vue').default>
export type OSSSectionSidebarItemProps = PublicProps<typeof import('../components/feature-sticky-section.vue').OSSSectionComponents.SidebarItem>
export type OSSSectionSidebarListProps = PublicProps<typeof import('../components/feature-sticky-section.vue').OSSSectionComponents.SidebarList>
export type OSSSectionSidebarProps = PublicProps<typeof import('../components/feature-sticky-section.vue').OSSSectionComponents.Sidebar>
