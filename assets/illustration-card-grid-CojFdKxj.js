var e=`import {
  type Slot,
  type SlotsType,
  defineComponent,
  h,
  isVNode,
  cloneVNode,
  type VNodeChild,
  type Component,
  type PropType,
} from 'vue'
import { GatewayEndpoint } from './gateway-endpoint-illustration'
import { GatewayOverhead } from './gateway-svg-illustration'
import { GatewayRouting } from './gateway-route-illustration'
export interface IllustrationCardGridItem {
  id?: string
  title: VNodeChild
  description: VNodeChild
  illustration: Component | VNodeChild
  className?: string
  contentClassName?: string
  titleClassName?: string
  descriptionClassName?: string
  illustrationClassName?: string
}
export const DEFAULT_ILLUSTRATION_CARD_GRID_ITEMS: IllustrationCardGridItem[] = [
  {
    id: 'gateway-endpoint',
    title: 'One API key, hundreds of models',
    description:
      'Unified billing and observability across your entire AI stack, with text, image, and video models.',
    illustration: GatewayEndpoint,
  },
  {
    id: 'gateway-overhead',
    title: 'Built-in failovers, better uptime',
    description:
      'Automatic fallbacks during provider outages so your app stays up even when a model goes down.',
    illustration: GatewayOverhead,
  },
  {
    id: 'gateway-routing',
    title: 'No markup, just list price',
    description: 'Pay exactly what providers charge with no platform fees.',
    illustration: GatewayRouting,
  },
]
function illustration(value: IllustrationCardGridItem['illustration']): VNodeChild {
  if (isVNode(value)) return cloneVNode(value)
  if (typeof value === 'function' || (value && typeof value === 'object' && !Array.isArray(value)))
    return h(value as Component)
  return value
}
export const IllustrationCardGrid = defineComponent({
  name: 'IllustrationCardGrid',
  slots: Object as SlotsType<{
    title?: Slot<{ item: IllustrationCardGridItem; index: number }>
    description?: Slot<{ item: IllustrationCardGridItem; index: number }>
    illustration?: Slot<{ item: IllustrationCardGridItem; index: number }>
  }>,
  props: {
    items: {
      type: Array as PropType<IllustrationCardGridItem[]>,
      default: () => DEFAULT_ILLUSTRATION_CARD_GRID_ITEMS,
    },
    className: String,
    cardClassName: String,
    contentClassName: String,
    titleClassName: String,
    descriptionClassName: String,
    illustrationClassName: String,
  },
  setup(p, { slots }) {
    return () =>
      h(
        'section',
        { class: ['cu-illustration-grid', p.className] },
        p.items.map((item, index) =>
          h('article', { key: item.id ?? index, class: [p.cardClassName, item.className] }, [
            h('div', { class: ['cu-illustration-body', p.contentClassName, item.contentClassName] }, [
              h(
                'h3',
                { class: [p.titleClassName, item.titleClassName] },
                slots.title?.({ item, index }) ?? [item.title],
              ),
              h(
                'p',
                { class: [p.descriptionClassName, item.descriptionClassName] },
                slots.description?.({ item, index }) ?? [item.description],
              ),
            ]),
            h(
              'div',
              { class: ['cu-illustration-foot', p.illustrationClassName, item.illustrationClassName] },
              slots.illustration?.({ item, index }) ?? [illustration(item.illustration)],
            ),
          ]),
        ),
      )
  },
})
`;export{e as default};