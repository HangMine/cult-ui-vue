var e=`import { createTally } from '../shared/tally'
const group = createTally('FeatureVoting')
export const FeatureVotingRoot = group.Root
export const FeatureVotingGroup = group.Group
export const FeatureVotingItem = group.Item
export const FeatureVotingTrigger = group.Trigger
export const FeatureVotingCount = group.Count
export const FeatureVotingTitle = group.Title
export const FeatureVotingDescription = group.Description
export const useFeatureVoting = group.useTally
export const FeatureVoting = Object.assign(group.Root, {
  Root: group.Root,
  Group: group.Group,
  Item: group.Item,
  Trigger: group.Trigger,
  Count: group.Count,
  Title: group.Title,
  Description: group.Description,
})
`;export{e as default};