import type { AllowedComponentProps, ComponentCustomProps, VNodeProps } from 'vue'
/** Props accepted by a Vue SFC, setup function, or functional component. */
export type PublicProps<T> = T extends abstract new (...args: never[]) => { $props: infer P }
  ? Omit<P, keyof VNodeProps | keyof AllowedComponentProps | keyof ComponentCustomProps>
  : T extends (props: infer P, ...args: never[]) => unknown
    ? P
    : never
