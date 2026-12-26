export { default as TweetGrid } from '../components/tweet-grid.vue'
import type { PublicProps } from '../shared/public-props'
export type { TweetItem } from '../components/tweet-grid.vue'
export type TweetGridProps = PublicProps<typeof import('../components/tweet-grid.vue').default>
