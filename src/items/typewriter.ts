export { default as Typewriter } from '../components/typewriter.vue'
import type { PublicProps } from '../shared/public-props'
export type IRepeatedTextAnimationProps = {delay:number;texts:string[]}
export type ITypewriterProps = PublicProps<typeof import('../components/typewriter.vue').default>
