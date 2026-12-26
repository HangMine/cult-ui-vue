export { PollWidget, PollWidgetRoot, PollWidgetTrigger, PollWidgetContent, PollWidgetQuestion, PollWidgetOptions, PollWidgetOption, PollWidgetIndicator, PollWidgetLabel, PollWidgetPercentage, PollWidgetResults, PollWidgetSubmit, PollWidgetSuccess, PollWidgetDialog, usePollWidget } from '../components/poll-widget'
import type { PublicProps } from '../shared/public-props'
export type { PollOption } from '../shared/poll'
export type PollWidgetAnimationPhase = 'idle' | 'voting' | 'results' | 'success'
export type PollWidgetContentProps = PublicProps<typeof import('../components/poll-widget').PollWidgetContent>
export type PollWidgetDialogProps = PublicProps<typeof import('../components/poll-widget').PollWidgetDialog>
export type PollWidgetIndicatorProps = PublicProps<typeof import('../components/poll-widget').PollWidgetIndicator>
export type PollWidgetLabelProps = PublicProps<typeof import('../components/poll-widget').PollWidgetLabel>
export type PollWidgetMode = 'inline' | 'popover' | 'dialog'
export type PollWidgetOptionProps = PublicProps<typeof import('../components/poll-widget').PollWidgetOption>
export type PollWidgetOptionsProps = PublicProps<typeof import('../components/poll-widget').PollWidgetOptions>
export type PollWidgetPercentageProps = PublicProps<typeof import('../components/poll-widget').PollWidgetPercentage>
export type PollWidgetQuestionProps = PublicProps<typeof import('../components/poll-widget').PollWidgetQuestion>
export type PollWidgetResultsProps = PublicProps<typeof import('../components/poll-widget').PollWidgetResults>
export type PollWidgetRootProps = PublicProps<typeof import('../components/poll-widget').PollWidgetRoot>
export type PollWidgetSubmitProps = PublicProps<typeof import('../components/poll-widget').PollWidgetSubmit>
export type PollWidgetSuccessProps = PublicProps<typeof import('../components/poll-widget').PollWidgetSuccess>
export type PollWidgetTriggerProps = PublicProps<typeof import('../components/poll-widget').PollWidgetTrigger>
