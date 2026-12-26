var e=`import { type Slot, type SlotsType, h, defineComponent } from 'vue'
import { ArrowUpRight } from '@lucide/vue'
import { part } from '../shared/primitive'
export const OrganicCard = defineComponent({
  name: 'OrganicCard',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { backgroundColor: String, href: String },
  setup(p, { slots }) {
    return () =>
      h(
        p.href ? 'a' : 'article',
        {
          class: 'cu-organic-card',
          style: { '--organic-bg': p.backgroundColor || 'var(--cu-surface)' },
          href: p.href,
        },
        slots.default?.(),
      )
  },
})
export const OrganicCardBody = part('OrganicCardBody', 'div', 'cu-organic-body')
export const OrganicCardEyebrow = part('OrganicCardEyebrow', 'p', 'cu-organic-eyebrow')
export const OrganicCardTitle = part('OrganicCardTitle', 'h3', 'cu-organic-title')
export const OrganicCardDescription = part('OrganicCardDescription', 'p', 'cu-organic-desc')
export const OrganicCardFooter = part('OrganicCardFooter', 'div', 'cu-organic-footer')
export const OrganicCardImage = part('OrganicCardImage', 'img', 'cu-organic-img', {
  loading: 'lazy',
  alt: '',
})
export const OrganicCardBand = defineComponent({
  name: 'OrganicCardBand',
  setup() {
    return () =>
      h(
        'svg',
        {
          class: 'cu-organic-band',
          viewBox: '0 0 670 111',
          preserveAspectRatio: 'none',
          'aria-hidden': true,
        },
        [
          h('path', {
            fill: 'currentColor',
            d: 'M670 0H0V91C0 102.046 8.9543 111 20 111H518.641C526.216 111 533.14 106.721 536.529 99.9469L570.988 31.0531C574.377 24.2789 581.301 20 588.875 20H650C661.046 20 670 11.0457 670 0Z',
          }),
        ],
      )
  },
})
export const OrganicCardFooterLabel = defineComponent({
  name: 'OrganicCardFooterLabel',
  slots: Object as SlotsType<{ default?: Slot }>,
  setup(_, { slots }) {
    return () => h('p', { class: 'cu-organic-label' }, slots.default?.() ?? 'Read more')
  },
})
export const OrganicCardFooterIcon = defineComponent({
  name: 'OrganicCardFooterIcon',
  slots: Object as SlotsType<{ default?: Slot }>,
  setup(_, { slots }) {
    return () =>
      h('div', { class: 'cu-organic-foot-icon' }, slots.default?.() ?? h(ArrowUpRight, { size: 20 }))
  },
})
`;export{e as default};