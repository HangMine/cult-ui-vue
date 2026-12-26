export { default as HaloSegmented } from '../components/halo-segmented.vue'
import type { PublicProps } from '../shared/public-props'
export type HaloSegmentedItem = NonNullable<HaloSegmentedProps['items']>[number]
export type HaloSegmentedProps = PublicProps<typeof import('../components/halo-segmented.vue').default>
