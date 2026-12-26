var e=`import { createPoll } from '../shared/poll'
const group = createPoll('ChoicePoll')
export const ChoicePollRoot = group.Root
export const ChoicePollHeader = group.Header
export const ChoicePollTitle = group.Title
export const ChoicePollDescription = group.Description
export const ChoicePollOptions = group.Options
export const ChoicePollOption = group.Option
export const ChoicePollIndicator = group.Indicator
export const ChoicePollLabel = group.Label
export const ChoicePollProgress = group.Progress
export const ChoicePollPercentage = group.Percentage
export const ChoicePollFooter = group.Footer
export const useChoicePoll = group.usePoll
export const ChoicePoll = Object.assign(group.Root, {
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