export { HaloTabs, HaloTabsList, HaloTabsIndicator, HaloTabsTrigger, HaloTabsContent } from '../components/halo-tabs'
import type { PublicProps } from '../shared/public-props'
export type HaloTabsProps = PublicProps<typeof import('../components/halo-tabs').HaloTabs>
export type HaloTabsVariant = 'underline' | 'pill'
