export { default as HaloSelect, HaloSelectTrigger, HaloSelectValue, HaloSelectTrailingIndicator, HaloSelectContent, HaloSelectItem, HaloSelectLabel, HaloSelectGroup, HaloSelectSeparator, HaloSelectScrollUpButton, HaloSelectScrollDownButton } from '../components/halo-select.vue'
import type { PublicProps } from '../shared/public-props'
export type HaloSelectProps = PublicProps<typeof import('../components/halo-select.vue').default>
export type HaloSelectTriggerProps = PublicProps<typeof import('../components/halo-select.vue').HaloSelectTrigger>
export type PolishedSelectItem = NonNullable<HaloSelectProps['items']>[number]
