var e=`import { defineComponent, h, type PropType } from 'vue'
import { Primitive } from 'reka-ui'
import { part } from '../shared/primitive'
import { DEFAULT_SHADOW_CARD_PIXEL_COLORS } from '../shared/shadow-colors'
export const ShadowCard = defineComponent({
  name: 'ShadowCard',
  props: { asChild: Boolean },
  setup(p, { slots }) {
    return () => h(Primitive, { asChild: p.asChild, as: 'div', class: 'cu-shadow-card' }, slots)
  },
})
export const ShadowCardBackdrop = part('ShadowCardBackdrop', 'div', 'cu-shadow-backdrop')
export const ShadowCardGlow = part('ShadowCardGlow', 'div', 'cu-shadow-glow')
export const ShadowCardVerticalText = part('ShadowCardVerticalText', 'div', 'cu-shadow-text')
export const ShadowCardFooter = part('ShadowCardFooter', 'div', 'cu-shadow-footer')
export const ShadowCardBevel = defineComponent({
  name: 'ShadowCardBevel',
  props: { barClassName: String },
  setup(p) {
    return () =>
      h('div', { class: 'cu-shadow-bevel', 'aria-hidden': true }, [
        h('div', { class: p.barClassName }),
        h('div', { class: p.barClassName }),
      ])
  },
})
export const ShadowCardPixelGradient = defineComponent({
  name: 'ShadowCardPixelGradient',
  props: { colors: Array as PropType<string[][]> },
  setup(p) {
    return () =>
      h(
        'div',
        { class: 'cu-shadow-pixels', 'aria-hidden': true },
        (p.colors ?? DEFAULT_SHADOW_CARD_PIXEL_COLORS).map((row) =>
          h(
            'div',
            row.map((color) => h('span', { style: { backgroundColor: color } })),
          ),
        ),
      )
  },
})
`;export{e as default};