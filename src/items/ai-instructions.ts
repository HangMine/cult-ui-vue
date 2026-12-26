export { Instructions, InstructionsTrigger, InstructionsContent, InstructionsSearch, InstructionsList, InstructionsEmpty, InstructionsGroup, InstructionsSeparator, InstructionsItem, InstructionsItemTitle, InstructionsItemDescription, InstructionsHoverCard, InstructionsFooter, InstructionsCreateTrigger, InstructionsCreateDialog, InstructionsWidget, useInstructions } from '../components/ai-instructions'
import type { PublicProps } from '../shared/public-props'
export type { LibraryEntry as Instruction, LibraryContext as InstructionsContextValue } from '../shared/library'
export type InstructionsContentProps = PublicProps<typeof import('../components/ai-instructions').InstructionsContent>
export type InstructionsCreateDialogProps = PublicProps<typeof import('../components/ai-instructions').InstructionsCreateDialog>
export type InstructionsCreateTriggerProps = PublicProps<typeof import('../components/ai-instructions').InstructionsCreateTrigger>
export type InstructionsEmptyProps = PublicProps<typeof import('../components/ai-instructions').InstructionsEmpty>
export type InstructionsFooterProps = PublicProps<typeof import('../components/ai-instructions').InstructionsFooter>
export type InstructionsGroupProps = PublicProps<typeof import('../components/ai-instructions').InstructionsGroup>
export type InstructionsHoverCardProps = PublicProps<typeof import('../components/ai-instructions').InstructionsHoverCard>
export type InstructionsItemDescriptionProps = PublicProps<typeof import('../components/ai-instructions').InstructionsItemDescription>
export type InstructionsItemProps = PublicProps<typeof import('../components/ai-instructions').InstructionsItem>
export type InstructionsItemTitleProps = PublicProps<typeof import('../components/ai-instructions').InstructionsItemTitle>
export type InstructionsListProps = PublicProps<typeof import('../components/ai-instructions').InstructionsList>
export type InstructionsProps = PublicProps<typeof import('../components/ai-instructions').Instructions>
export type InstructionsSearchProps = PublicProps<typeof import('../components/ai-instructions').InstructionsSearch>
export type InstructionsSeparatorProps = PublicProps<typeof import('../components/ai-instructions').InstructionsSeparator>
export type InstructionsTriggerProps = PublicProps<typeof import('../components/ai-instructions').InstructionsTrigger>
