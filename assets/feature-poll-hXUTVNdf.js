var e=`import { createPoll } from '../shared/poll'
const group = createPoll('FeaturePoll')
export const FeaturePollRoot = group.Root
export const FeaturePollHeader = group.Header
export const FeaturePollTitle = group.Title
export const FeaturePollDescription = group.Description
export const FeaturePollOptions = group.Options
export const FeaturePollOption = group.Option
export const FeaturePollIndicator = group.Indicator
export const FeaturePollLabel = group.Label
export const FeaturePollProgress = group.Progress
export const FeaturePollPercentage = group.Percentage
export const FeaturePollFooter = group.Footer
export const useFeaturePoll = group.usePoll
export const FeaturePoll = Object.assign(group.Root, {
  Root: group.Root,
  Header: group.Header,
  Title: group.Title,
  Description: group.Description,
  Options: group.Options,
  Option: group.Option,
  Indicator: group.Indicator,
  Label: group.Label,
  Progress: group.Progress,
  Percentage: group.Percentage,
  Footer: group.Footer,
})
`;export{e as default};