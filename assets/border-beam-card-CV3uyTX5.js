var e=`import { type Slot, type SlotsType, defineComponent, h } from 'vue'
import { beamProps, useBeam } from '../shared/beam'
import { part } from '../shared/primitive'
export const BorderBeamCard = defineComponent({
  name: 'BorderBeamCard',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { ...beamProps, size: String, cardClassName: String, contentClassName: String },
  emits: ['activate', 'deactivate'],
  setup(p, { emit, slots }) {
    const beam = useBeam(p, emit, 'md')
    return () =>
      h(
        'div',
        {
          ...beam.host(),
          'data-size': p.size,
          class: ['cu-beam cu-beam-card cu-surface', p.cardClassName, p.borderBeamClassName],
        },
        [h('div', { class: ['cu-beam-body', p.contentClassName] }, slots.default?.()), beam.overlay()],
      )
  },
})
export const BorderBeamCardHeader = part('BorderBeamCardHeader', 'header', 'cu-card-header')
export const BorderBeamCardTitle = part('BorderBeamCardTitle', 'h3', 'cu-card-title')
export const BorderBeamCardAction = part('BorderBeamCardAction', 'div', 'cu-card-action')
export const BorderBeamCardDescription = part('BorderBeamCardDescription', 'p', 'cu-card-description')
export const BorderBeamCardContent = part('BorderBeamCardContent', 'div', 'cu-card-content')
export const BorderBeamCardFooter = part('BorderBeamCardFooter', 'footer', 'cu-card-footer')
`;export{e as default};