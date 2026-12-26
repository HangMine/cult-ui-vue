var e=`import { withNativeAttrs } from '../shared/native-attrs'
import { defineComponent, h, mergeProps } from 'vue'
import { Primitive } from 'reka-ui'
import { beamProps, useBeam } from '../shared/beam'
function createButton(icon: boolean) {
  return withNativeAttrs(
    'button',
    defineComponent({
      name: icon ? 'BorderBeamIconButton' : 'BorderBeamButton',
      inheritAttrs: false,
      props: { ...beamProps, variant: String, size: String, asChild: Boolean },
      emits: ['activate', 'deactivate'],
      setup(p, { slots, attrs, emit }) {
        const beam = useBeam(p, emit, 'sm', icon)
        return () =>
          h('span', { ...beam.host(), class: ['cu-beam cu-beam-button', p.borderBeamClassName] }, [
            h(
              Primitive,
              mergeProps(
                {
                  as: 'button',
                  asChild: p.asChild,
                  type: p.asChild ? undefined : 'button',
                  // A slotted control can own its full appearance and data attributes.
                  ...(p.asChild && p.variant === 'unstyled'
                    ? {}
                    : {
                        class: 'cu-press cu-chrome-button',
                        'data-variant': p.variant,
                        'data-size': p.size ?? (icon ? 'icon-sm' : 'default'),
                      }),
                },
                attrs,
              ),
              slots,
            ),
            beam.overlay(),
          ])
      },
    }),
  )
}
export const BorderBeamButton = createButton(false)
export const BorderBeamIconButton = createButton(true)
`;export{e as default};