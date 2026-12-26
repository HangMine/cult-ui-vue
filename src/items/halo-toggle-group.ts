export { default as HaloToggleGroup } from '../components/halo-toggle-group.vue'
import type { PublicProps } from '../shared/public-props'
export type HaloToggleGroupItem = NonNullable<HaloToggleGroupProps['items']>[number]
export type HaloToggleGroupProps = PublicProps<typeof import('../components/halo-toggle-group.vue').default>
