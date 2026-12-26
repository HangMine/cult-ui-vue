export { default as GradientHeading, headingVariants } from '../components/gradient-heading.vue'
import type { PublicProps } from '../shared/public-props'
export type { Size, Variant, Weight } from '../shared/headings'
export type HeadingProps = PublicProps<typeof import('../components/gradient-heading.vue').default>
