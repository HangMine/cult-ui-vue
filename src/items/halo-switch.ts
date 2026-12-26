export { default as HaloSwitch } from '../components/halo-switch.vue'
import type { PublicProps } from '../shared/public-props'
export type { SwitchThumbProps as HaloSwitchThumbProps } from 'reka-ui'
export type HaloSwitchProps = PublicProps<typeof import('../components/halo-switch.vue').default>
