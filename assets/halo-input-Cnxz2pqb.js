var e=`import { withNativeAttrs } from '../shared/native-attrs'
import { type Slot, type SlotsType, defineComponent, h, mergeProps, ref } from 'vue'
import { useControllable } from '../shared/model'
function control<Tag extends 'input' | 'textarea'>(name: string, tag: Tag) {
  return withNativeAttrs(
    tag,
    defineComponent({
      name,
      slots: Object as SlotsType<{
        leading?: Slot
        leadingSlot?: Slot
        trailing?: Slot
        trailingSlot?: Slot
      }>,
      inheritAttrs: false,
      props: {
        modelValue: [String, Number],
        value: [String, Number],
        defaultValue: [String, Number],
        invalid: Boolean,
        translucent: { type: Boolean, default: true },
        shellClassName: String,
        innerRowClassName: String,
        innerClassName: String,
      },
      emits: ['update:modelValue', 'update:value'],
      setup(p, { slots, expose, emit, attrs }) {
        const el = ref<HTMLInputElement | HTMLTextAreaElement>()
        const current = useControllable(
          () => p.modelValue ?? p.value,
          p.defaultValue ?? '',
          (v) => {
            emit('update:modelValue', v)
            emit('update:value', v)
          },
        )
        expose({
          el,
          focus: () => el.value?.focus(),
          select: () => el.value?.select(),
          blur: () => el.value?.blur(),
        })
        return () =>
          h(
            'div',
            {
              class: ['cu-halo', 'cu-input-wrap', p.shellClassName],
              'data-solid': !p.translucent,
              'data-invalid': p.invalid || attrs['aria-invalid'] === 'true',
            },
            [
              h('div', { class: ['cu-input-row', p.innerRowClassName, p.innerClassName] }, [
                slots.leading?.() ?? slots.leadingSlot?.(),
                h(
                  tag,
                  mergeProps(
                    {
                      class: 'cu-input',
                      ref: el,
                      'aria-invalid': p.invalid || undefined,
                      value: current.value,
                      onInput: (e: Event) => {
                        const input = e.target as HTMLInputElement
                        if (!(e as InputEvent).isComposing) current.value = input.value
                      },
                      onCompositionend: (e: CompositionEvent) => {
                        const value = (e.target as HTMLInputElement).value
                        if (current.value !== value) current.value = value
                      },
                    },
                    attrs,
                  ),
                ),
                slots.trailing?.() ?? slots.trailingSlot?.(),
              ]),
            ],
          )
      },
    }),
  )
}
export const HaloInput = control('HaloInput', 'input')
export const HaloTextarea = control('HaloTextarea', 'textarea')
`;export{e as default};