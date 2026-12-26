var e=`import { createLibrary } from '../shared/library'
const library = createLibrary('Instructions')
export const Instructions = library.Root
export const InstructionsTrigger = library.Trigger
export const InstructionsContent = library.Content
export const InstructionsSearch = library.Search
export const InstructionsList = library.List
export const InstructionsEmpty = library.Empty
export const InstructionsGroup = library.Group
export const InstructionsSeparator = library.Separator
export const InstructionsItem = library.Item
export const InstructionsItemTitle = library.ItemTitle
export const InstructionsItemDescription = library.ItemDescription
export const InstructionsHoverCard = library.HoverCard
export const InstructionsFooter = library.Footer
export const InstructionsCreateTrigger = library.CreateTrigger
export const InstructionsCreateDialog = library.CreateDialog
export const useInstructions = library.useLibrary
export const InstructionsWidget = Object.assign(Instructions, {
  Trigger: InstructionsTrigger,
  Content: InstructionsContent,
  Search: InstructionsSearch,
  List: InstructionsList,
  Empty: InstructionsEmpty,
  Group: InstructionsGroup,
  Separator: InstructionsSeparator,
  Item: InstructionsItem,
  ItemTitle: InstructionsItemTitle,
  ItemDescription: InstructionsItemDescription,
  HoverCard: InstructionsHoverCard,
  Footer: InstructionsFooter,
  CreateTrigger: InstructionsCreateTrigger,
  CreateDialog: InstructionsCreateDialog,
})
`;export{e as default};