export { default as PromptComposer, default as PromptTextarea, AiBlobWarpAvatar } from '../components/prompt-composer.vue'
import type { PublicProps } from '../shared/public-props'
export type AiBlobWarpAvatarProps = PublicProps<typeof import('../components/prompt-composer.vue').AiBlobWarpAvatar>
export type PromptComposerProps = PublicProps<typeof import('../components/prompt-composer.vue').default>
export type PromptTextareaProps = PublicProps<typeof import('../components/prompt-composer.vue').default>
