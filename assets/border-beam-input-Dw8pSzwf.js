var e=`import { withNativeAttrs } from '../shared/native-attrs'
import { type Slot, type SlotsType, defineComponent, h, mergeProps } from 'vue'
import { beamProps, useBeam } from '../shared/beam'
import { part } from '../shared/primitive'
function control<Tag extends 'input' | 'textarea'>(name: string, tag: Tag, shell = false) {
  return withNativeAttrs(
    tag,
    defineComponent({
      name,
      slots: Object as SlotsType<{ prefix?: Slot; suffix?: Slot }>,
      inheritAttrs: false,
      props: { ...beamProps, pill: Boolean, modelValue: [String, Number] },
      emits: ['activate', 'deactivate', 'update:modelValue'],
      setup(p, { attrs, emit, slots, expose }) {
        const beam = shell ? useBeam(p, emit, 'line') : null
        let field: HTMLInputElement | HTMLTextAreaElement | null
        expose({ focus: () => field?.focus(), select: () => field?.select() })
        return () => {
          const input = h(
            tag,
            mergeProps(
              {
                class: 'cu-beam-field',
                value: p.modelValue,
                ref: (node: unknown) => {
                  field = node as HTMLInputElement
                },
                onInput: (e: Event) => emit('update:modelValue', (e.target as HTMLInputElement).value),
              },
              attrs,
            ),
          )
          return beam
            ? h(
                'span',
                {
                  ...beam.host(),
                  class: ['cu-beam cu-beam-group', p.borderBeamClassName],
                  'data-pill': p.pill,
                },
                [slots.prefix?.(), input, slots.suffix?.(), beam.overlay()],
              )
            : input
        }
      },
    }),
  )
}
export const BorderBeamInput = control('BorderBeamInput', 'input', true)
export const BorderBeamInputGroupInput = control('BorderBeamInputGroupInput', 'input')
export const BorderBeamInputGroupTextarea = control('BorderBeamInputGroupTextarea', 'textarea')
export const BorderBeamInputGroup = defineComponent({
  name: 'BorderBeamInputGroup',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { ...beamProps, pill: Boolean },
  emits: ['activate', 'deactivate'],
  setup(p, { emit, slots }) {
    const beam = useBeam(p, emit, 'line')
    return () =>
      h(
        'div',
        {
          ...beam.host(),
          role: 'group',
          class: ['cu-beam cu-beam-group', p.borderBeamClassName],
          'data-pill': p.pill,
        },
        [slots.default?.(), beam.overlay()],
      )
  },
})
export const BorderBeamInputGroupAddon = part('BorderBeamInputGroupAddon', 'span', 'cu-beam-addon')
export const BorderBeamInputGroupText = part('BorderBeamInputGroupText', 'span', 'cu-beam-text')
export const BorderBeamInputGroupButton = part('BorderBeamInputGroupButton', 'button', 'cu-icon-btn', {
  type: 'button',
})
`;export{e as default};