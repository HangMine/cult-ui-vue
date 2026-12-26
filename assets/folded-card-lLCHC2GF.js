var e=`import { defineComponent, h, type PropType } from 'vue'
import { part } from '../shared/primitive'
export const FoldedCard = part('FoldedCard', 'article', 'cu-folded')
export const FoldedCardFold = part('FoldedCardFold', 'div', 'cu-fold')
export const FoldedCardLink = part('FoldedCardLink', 'a', 'cu-folded cu-fold-link')
export const FoldedCardBorder = part('FoldedCardBorder', 'div', 'cu-fold-border')
export const FoldedCardPreview = part('FoldedCardPreview', 'div', 'cu-fold-preview')
export const FoldedCardFooter = part('FoldedCardFooter', 'footer', 'cu-fold-footer')
export const FoldedCardHeading = part('FoldedCardHeading', 'div', 'cu-fold-heading')
export const FoldedCardTitle = part('FoldedCardTitle', 'h3', 'cu-card-title')
export const FoldedCardBadge = part('FoldedCardBadge', 'span', 'cu-fold-badge')
export const FoldedCardDescription = part('FoldedCardDescription', 'p', 'cu-card-description')
export const FoldedCardGrid = defineComponent({
  name: 'FoldedCardGrid',
  props: { rows: { type: Number, default: 4 }, columns: { type: Number, default: 4 } },
  setup(p) {
    return () =>
      h('div', { class: 'cu-fold-grid', 'aria-hidden': true }, [
        ...Array.from({ length: Math.max(0, p.rows - 1) }, (_, i) =>
          h('i', { style: { top: (100 * (i + 1)) / p.rows + '%' } }),
        ),
        ...Array.from({ length: Math.max(0, p.columns - 1) }, (_, i) =>
          h('b', { style: { left: (100 * (i + 1)) / p.columns + '%' } }),
        ),
      ])
  },
})
export const ChatTail = defineComponent({
  name: 'ChatTail',
  props: { isLight: { type: Boolean, default: true }, side: String as PropType<'left' | 'right'> },
  setup(p) {
    return () =>
      h(
        'svg',
        { class: 'cu-chat-tail', 'aria-hidden': true, width: 24, height: 24, viewBox: '0 0 24 24' },
        [
          h('path', {
            d: 'M20 0v21c-5 1-12 0-18-2 8-2 10-7 10-19',
            fill: p.isLight ? 'var(--cu-surface)' : 'var(--cu-muted)',
            stroke: 'var(--cu-line)',
            transform: p.side === 'right' ? 'translate(24 0) scale(-1 1)' : undefined,
          }),
        ],
      )
  },
})
`;export{e as default};