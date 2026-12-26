import { withNativeAttrs } from './native-attrs'
import {
  type Slot,
  type SlotsType,
  defineComponent,
  h,
  mergeProps,
  type Component,
  type PropType,
  type NativeElements,
} from 'vue'

/** Structural slots keep native attributes, event listeners and a replaceable root. */
export function part<Tag extends keyof NativeElements>(
  name: string,
  tag: Tag,
  classes: string,
  defaults: Record<string, unknown> = {},
) {
  return withNativeAttrs(
    tag,
    defineComponent({
      name,
      slots: Object as SlotsType<{ default?: Slot }>,
      inheritAttrs: false,
      props: {
        as: { type: [String, Object, Function] as PropType<string | Component>, default: String(tag) },
      },
      setup(props, { attrs, slots }) {
        return () =>
          h(
            props.as,
            mergeProps({ class: classes, ...defaults }, attrs),
            typeof props.as === 'string' ? slots.default?.() : slots,
          )
      },
    }),
  )
}
