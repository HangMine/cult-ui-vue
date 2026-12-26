export { FeatureVoting, FeatureVotingRoot, FeatureVotingGroup, FeatureVotingItem, FeatureVotingTrigger, FeatureVotingCount, FeatureVotingTitle, FeatureVotingDescription, useFeatureVoting } from '../components/feature-voting'
import type { PublicProps } from '../shared/public-props'
export type FeatureVotingCountProps = PublicProps<typeof import('../components/feature-voting').FeatureVotingCount>
export type FeatureVotingDescriptionProps = PublicProps<typeof import('../components/feature-voting').FeatureVotingDescription>
export type FeatureVotingGroupProps = PublicProps<typeof import('../components/feature-voting').FeatureVotingGroup>
export type FeatureVotingItemProps = PublicProps<typeof import('../components/feature-voting').FeatureVotingItem>
export type FeatureVotingRootProps = PublicProps<typeof import('../components/feature-voting').FeatureVotingRoot>
export type FeatureVotingTitleProps = PublicProps<typeof import('../components/feature-voting').FeatureVotingTitle>
export type FeatureVotingTriggerProps = PublicProps<typeof import('../components/feature-voting').FeatureVotingTrigger>
export type FeatureVotingValue = Record<string,number>
