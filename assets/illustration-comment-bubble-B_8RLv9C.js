var e=`import { type Slot, type SlotsType, defineComponent, h, cloneVNode, type PropType } from 'vue'
import { icons } from '../shared/collab'
import CollabAvatar from './collab-avatar.vue'
import { part } from '../shared/primitive'
export const Code = part('Code', 'code', 'cu-comment-code')
export const CommentBubble = defineComponent({
  name: 'CommentBubble',
  slots: Object as SlotsType<{ avatar?: Slot; default?: Slot; cursor?: Slot }>,
  props: {
    user: { type: String, required: true },
    color: { type: String, default: '#3878ac' },
    deviceIcons: Array as PropType<Array<'phone' | 'compass' | 'desktop' | 'chrome'>>,
    imageUrl: String,
  },
  setup(p, { slots }) {
    return () =>
      h('div', { class: 'cu-comment', 'data-slot': 'collab-comment' }, [
        h('header', [
          slots.avatar?.() ??
            (p.imageUrl
              ? h('img', { src: p.imageUrl, alt: '', width: 24, height: 24 })
              : h(CollabAvatar, { name: p.user, color: p.color })),
          h('b', p.user),
          h(
            'div',
            p.deviceIcons?.map((v) => cloneVNode(icons[v], { key: v })),
          ),
        ]),
        h('div', { 'data-slot': 'collab-comment-content' }, slots.default?.()),
        slots.cursor?.(),
      ])
  },
})
export const CommentBubbleDemo = defineComponent({
  name: 'CommentBubbleDemo',
  setup() {
    return () =>
      h(
        CommentBubble,
        { user: 'Jane', color: '#7545bd', deviceIcons: ['desktop', 'chrome', 'phone'] },
        {
          default: () => [
            'Can we ship this behind ',
            h(Code, null, { default: () => 'beta' }),
            ' first and roll out to everyone next week?',
          ],
        },
      )
  },
})
`;export{e as default};