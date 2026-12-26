export { default as Timer, TimerRoot, TimerDisplay, TimerIcon, useTimer } from '../components/timer.vue'
import type { PublicProps } from '../shared/public-props'
export type { UseTimerOptions } from '../shared/timer'
export type TimerDisplayProps = PublicProps<typeof import('../components/timer.vue').TimerDisplay>
export type TimerIconProps = PublicProps<typeof import('../components/timer.vue').TimerIcon>
export type TimerProps = PublicProps<typeof import('../components/timer.vue').default>
export type TimerRootProps = PublicProps<typeof import('../components/timer.vue').TimerRoot>
export type UseTimerReturn = ReturnType<typeof import('../components/timer.vue').useTimer>
