export { HaloCard, HaloCardHeader, HaloCardTitle, HaloCardDescription, HaloCardAction, HaloCardContent, HaloCardFooter, HaloCardButton, HaloCardPolished } from '../components/halo-card'
import type { PublicProps } from '../shared/public-props'
export type HaloCardButtonProps = PublicProps<typeof import('../components/halo-card').HaloCardButton>
export type HaloCardPolishedProps = PublicProps<typeof import('../components/halo-card').HaloCardPolished>
export type HaloCardProps = PublicProps<typeof import('../components/halo-card').HaloCard>
