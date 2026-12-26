export { default as AnimatedContainer } from '../components/type-animate.vue'
import type { PublicProps } from '../shared/public-props'
export type IRepeatedTextAnimationProps = {delay:number;texts:string[]}
export type ITextAnimationProps = PublicProps<typeof import('../components/type-animate.vue').default>
