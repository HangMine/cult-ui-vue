import {
  type Slot,
  type SlotsType,
  defineComponent,
  h,
  inject,
  mergeProps,
  type InjectionKey,
  type PropType,
} from 'vue'
import {
  SelectTrigger as Trigger,
  SelectContent as Content,
  SelectItem as Item,
  SelectValue as Value,
  SelectItemIndicator,
  SelectItemText,
  SelectPortal,
  SelectViewport,
  SelectScrollUpButton,
  SelectScrollDownButton,
} from 'reka-ui'
import { ChevronDown, ChevronUp, Check } from '@lucide/vue'
export const haloKey: InjectionKey<
  Readonly<{ translucent?: boolean; placeholder?: string; isLoading?: boolean; confirmed?: boolean }>
> = Symbol('HaloSelect')
export const HaloSelectTrailingIndicator = defineComponent({
  name: 'HaloSelectTrailingIndicator',
  setup() {
    const ctx = inject(haloKey, null)
    return () =>
      ctx?.isLoading
        ? h('span', { class: 'cu-spinner', 'aria-hidden': true })
        : ctx?.confirmed
          ? h(Check, { size: 15, class: 'cu-select-confirmed', 'aria-hidden': true })
          : h(ChevronDown, { size: 15, 'aria-hidden': true })
  },
})
export const SelectTrigger = defineComponent({
  name: 'SelectTrigger',
  slots: Object as SlotsType<{ default?: Slot; trailing?: Slot }>,
  inheritAttrs: false,
  props: { size: String },
  setup(p, { attrs, slots }) {
    const ctx = inject(haloKey, null)
    return () =>
      h(
        Trigger,
        mergeProps(
          {
            class: ['cu-select-trigger', ctx && 'cu-halo'],
            'data-solid': ctx && !ctx.translucent,
            'data-size': p.size,
          },
          attrs,
        ),
        { default: () => [slots.default?.(), slots.trailing?.() ?? h(HaloSelectTrailingIndicator)] },
      )
  },
})
export const SelectContent = defineComponent({
  name: 'SelectContent',
  inheritAttrs: false,
  props: {
    side: String as PropType<'top' | 'right' | 'bottom' | 'left'>,
    sideOffset: Number,
    align: String as PropType<'start' | 'center' | 'end'>,
    alignOffset: Number,
    alignItemWithTrigger: { type: Boolean, default: true },
    position: String as PropType<'popper' | 'item-aligned'>,
  },
  setup(p, { attrs, slots }) {
    const ctx = inject(haloKey, null)
    return () =>
      h(SelectPortal, null, {
        default: () =>
          h(
            Content,
            mergeProps(
              {
                class: ['cu-select-menu', ctx && 'cu-select-halo'],
                position: p.position ?? (p.alignItemWithTrigger ? 'item-aligned' : 'popper'),
                side: p.side ?? 'bottom',
                sideOffset: p.sideOffset ?? (ctx ? 6 : 4),
                align: p.align ?? (ctx ? 'start' : 'center'),
                alignOffset: p.alignOffset ?? 0,
              },
              attrs,
            ),
            {
              default: () => [
                h(SelectScrollUpButton, { class: 'cu-select-scroll' }, () =>
                  h(ChevronUp, { size: 14 }),
                ),
                h(SelectViewport, null, slots),
                h(SelectScrollDownButton, { class: 'cu-select-scroll' }, () =>
                  h(ChevronDown, { size: 14 }),
                ),
              ],
            },
          ),
      })
  },
})
export const SelectValue = defineComponent({
  name: 'SelectValue',
  inheritAttrs: false,
  props: { placeholder: String },
  setup(p, { attrs, slots }) {
    const ctx = inject(haloKey, null)
    return () =>
      h(
        Value,
        mergeProps({ class: 'cu-select-value', placeholder: p.placeholder ?? ctx?.placeholder }, attrs),
        slots,
      )
  },
})
export const SelectItem = defineComponent({
  name: 'SelectItem',
  slots: Object as SlotsType<{ default?: Slot }>,
  inheritAttrs: false,
  props: { value: { type: String, required: true }, label: String, index: Number, disabled: Boolean },
  setup(p, { attrs, slots }) {
    return () =>
      h(
        Item,
        {
          ...attrs,
          disabled: p.disabled,
          value: p.value,
          textValue: p.label,
          class: ['cu-select-item', attrs.class],
          style: [{ '--cu-index': p.index ?? 0 }, attrs.style],
        },
        {
          default: () => [
            h(SelectItemText, null, () => slots.default?.() ?? p.label ?? p.value),
            h(SelectItemIndicator, null, () => h(Check, { size: 14 })),
          ],
        },
      )
  },
})
