var e=`import { type Slot, type SlotsType, defineComponent, h } from 'vue'
import { part } from '../shared/primitive'
export const MinimalCard = part('MinimalCard', 'article', 'cu-minimal-card')
export const MinimalCardImage = defineComponent({
  name: 'MinimalCardImage',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: {
    src: { type: String, required: true },
    alt: { type: String, required: true },
    loading: { type: String, default: 'lazy' },
  },
  setup(p, { slots }) {
    return () =>
      h('div', { class: 'cu-minimal-img' }, [
        h('img', { src: p.src, alt: p.alt, loading: p.loading }),
        slots.default?.(),
      ])
  },
})
export const MinimalCardTitle = part('MinimalCardTitle', 'h3', 'cu-card-title')
export const MinimalCardDescription = part('MinimalCardDescription', 'p', 'cu-card-description')
export const MinimalCardContent = part('MinimalCardContent', 'div', 'cu-card-content')
export const MinimalCardFooter = part('MinimalCardFooter', 'footer', 'cu-card-footer')
`;export{e as default};