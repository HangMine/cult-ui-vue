import { type Slot, type SlotsType, defineComponent, h } from 'vue'
import { Check } from '@lucide/vue'
export const PopoverFormButton = defineComponent({
  name: 'PopoverFormButton',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { loading: Boolean, text: { type: String, default: 'Submit' } },
  setup(p, { slots }) {
    return () =>
      h('button', { type: 'submit', class: 'cu-action', disabled: p.loading, 'aria-busy': p.loading }, [
        p.loading ? h('i', { class: 'cu-spinner' }) : null,
        slots.default?.() ?? p.text,
      ])
  },
})
export const PopoverFormSuccess = defineComponent({
  name: 'PopoverFormSuccess',
  props: {
    title: { type: String, default: 'Success' },
    description: { type: String, default: 'Thank you for your submission' },
  },
  setup(p) {
    return () =>
      h('div', { class: 'cu-form-success', role: 'status' }, [
        h(Check, { size: 24 }),
        h('strong', p.title),
        h('small', p.description),
      ])
  },
})
function cutout(which: string) {
  return defineComponent({
    name: 'PopoverFormCutOut' + which + 'Icon',
    props: { width: Number, height: Number },
    setup(p) {
      return () =>
        h(
          'svg',
          {
            class: 'cu-form-notch cu-notch-' + which,
            width: p.width ?? (which === 'Top' ? 44 : 14),
            height: p.height ?? (which === 'Top' ? 30 : 20),
            viewBox: '0 0 44 30',
            'aria-hidden': true,
          },
          [h('path', { fill: 'currentColor', d: 'M0 0H44C36 0 35 15 22 15S8 0 0 0Z' })],
        )
    },
  })
}
export const PopoverFormCutOutTopIcon = cutout('Top')
export const PopoverFormCutOutLeftIcon = cutout('Left')
export const PopoverFormCutOutRightIcon = cutout('Right')
export const PopoverFormSeparator = defineComponent({
  name: 'PopoverFormSeparator',
  props: { width: [String, Number], height: { type: Number, default: 2 } },
  setup(p) {
    return () =>
      h(
        'div',
        {
          class: 'cu-form-separator',
          role: 'separator',
          style: {
            width: typeof p.width === 'number' ? p.width + 'px' : p.width,
            borderTopWidth: p.height + 'px',
          },
        },
        [h(PopoverFormCutOutLeftIcon), h(PopoverFormCutOutRightIcon)],
      )
  },
})
