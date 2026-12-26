export { default as HaloProgress } from '../components/halo-progress.vue'
import type { PublicProps } from '../shared/public-props'
export type { HTMLAttributes as HaloProgressLabelProps, HTMLAttributes as HaloProgressValueProps } from 'vue'
export type HaloProgressProps = PublicProps<typeof import('../components/halo-progress.vue').default>
