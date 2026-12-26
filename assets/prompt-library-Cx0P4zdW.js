var e=`import { createLibrary } from '../shared/library'
const library = createLibrary('PromptLibrary')
export const PromptLibrary = library.Root
export const PromptLibraryTrigger = library.Trigger
export const PromptLibraryContent = library.Content
export const PromptLibrarySearch = library.Search
export const PromptLibraryList = library.List
export const PromptLibraryEmpty = library.Empty
export const PromptLibraryGroup = library.Group
export const PromptLibrarySeparator = library.Separator
export const PromptLibraryItem = library.Item
export const PromptLibraryItemTitle = library.ItemTitle
export const PromptLibraryItemDescription = library.ItemDescription
export const PromptLibraryHoverCard = library.HoverCard
export const PromptLibraryFooter = library.Footer
export const PromptLibraryCreateTrigger = library.CreateTrigger
export const PromptLibraryCreateDialog = library.CreateDialog
export const usePromptLibrary = library.useLibrary
export const PromptLibraryWidget = Object.assign(PromptLibrary, {
  Trigger: PromptLibraryTrigger,
  Content: PromptLibraryContent,
  Search: PromptLibrarySearch,
  List: PromptLibraryList,
  Empty: PromptLibraryEmpty,
  Group: PromptLibraryGroup,
  Separator: PromptLibrarySeparator,
  Item: PromptLibraryItem,
  ItemTitle: PromptLibraryItemTitle,
  ItemDescription: PromptLibraryItemDescription,
  HoverCard: PromptLibraryHoverCard,
  Footer: PromptLibraryFooter,
  CreateTrigger: PromptLibraryCreateTrigger,
  CreateDialog: PromptLibraryCreateDialog,
})
`;export{e as default};