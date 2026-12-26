var e=`import { withNativeAttrs } from '../shared/native-attrs'
import { type Slot, type SlotsType, defineComponent, h, mergeProps } from 'vue'
import { part } from '../shared/primitive'
export const HaloCard = withNativeAttrs(
  'div',
  defineComponent({
    name: 'HaloCard',
    slots: Object as SlotsType<{ default?: Slot }>,
    props: {
      translucent: { type: Boolean, default: true },
      interactive: { type: Boolean, default: true },
      padding: { type: String, default: 'md' },
    },
    setup(p, { slots }) {
      const track = (e: PointerEvent) => {
        if (!p.interactive) return
        const el = e.currentTarget as HTMLElement,
          r = el.getBoundingClientRect()
        el.style.setProperty(
          '--cu-halo-position',
          e.clientX - r.left + 'px ' + (e.clientY - r.top) + 'px',
        )
      }
      return () =>
        h(
          'div',
          {
            class: 'cu-halo-card cu-surface',
            'data-interactive': p.interactive,
            'data-translucent': p.translucent,
            'data-padding': p.padding,
            onPointermove: track,
          },
          slots.default?.(),
        )
    },
  }),
)
export const HaloCardPolished = HaloCard
export const HaloCardHeader = part('HaloCardHeader', 'header', 'cu-card-header')
export const HaloCardTitle = part('HaloCardTitle', 'h3', 'cu-card-title')
export const HaloCardDescription = part('HaloCardDescription', 'p', 'cu-card-description')
export const HaloCardContent = part('HaloCardContent', 'div', 'cu-card-content')
export const HaloCardFooter = part('HaloCardFooter', 'footer', 'cu-card-footer')
export const HaloCardAction = part('HaloCardAction', 'div', 'cu-card-action')
export const HaloCardButton = withNativeAttrs(
  'button',
  defineComponent({
    name: 'HaloCardButton',
    slots: Object as SlotsType<{ default?: Slot }>,
    inheritAttrs: false,
    props: { variant: String, size: String },
    setup(p, { attrs, slots }) {
      return () =>
        h(
          'button',
          mergeProps(
            {
              type: 'button',
              class: [
                'cu-action',
                { 'cu-subtle': p.variant === 'secondary', 'cu-icon-btn': p.size === 'icon' },
              ],
            },
            attrs,
          ),
          slots.default?.(),
        )
    },
  }),
)
`;export{e as default};