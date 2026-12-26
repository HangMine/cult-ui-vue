var e=`import { createTally } from '../shared/tally'
const group = createTally('VoteTally')
export const VoteTallyRoot = group.Root
export const VoteTallyGroup = group.Group
export const VoteTallyItem = group.Item
export const VoteTallyTrigger = group.Trigger
export const VoteTallyCount = group.Count
export const VoteTallyTitle = group.Title
export const VoteTallyDescription = group.Description
export const useVoteTally = group.useTally
export const VoteTally = Object.assign(group.Root, {
  Root: group.Root,
  Group: group.Group,
  Item: group.Item,
  Trigger: group.Trigger,
  Count: group.Count,
  Title: group.Title,
  Description: group.Description,
})
`;export{e as default};