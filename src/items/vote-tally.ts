export { VoteTally, VoteTallyRoot, VoteTallyGroup, VoteTallyItem, VoteTallyTrigger, VoteTallyCount, VoteTallyTitle, VoteTallyDescription, useVoteTally } from '../components/vote-tally'
import type { PublicProps } from '../shared/public-props'
export type VoteTallyCountProps = PublicProps<typeof import('../components/vote-tally').VoteTallyCount>
export type VoteTallyDescriptionProps = PublicProps<typeof import('../components/vote-tally').VoteTallyDescription>
export type VoteTallyGroupProps = PublicProps<typeof import('../components/vote-tally').VoteTallyGroup>
export type VoteTallyItemProps = PublicProps<typeof import('../components/vote-tally').VoteTallyItem>
export type VoteTallyRootProps = PublicProps<typeof import('../components/vote-tally').VoteTallyRoot>
export type VoteTallyTitleProps = PublicProps<typeof import('../components/vote-tally').VoteTallyTitle>
export type VoteTallyTriggerProps = PublicProps<typeof import('../components/vote-tally').VoteTallyTrigger>
export type VoteTallyValue = Record<string,number>
