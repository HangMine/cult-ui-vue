var e=`import { defineComponent, h, ref, type PropType } from 'vue'
import { CursorSvg, makeCursors, type CursorSide } from '../shared/cursor'
import { useFrame } from '../shared/motion'
export { CursorSvg }
export const Cursor = defineComponent({
  name: 'Cursor',
  props: {
    name: { type: String, required: true },
    color: { type: String, required: true },
    side: { type: String as PropType<CursorSide>, default: 'right' },
    delay: Boolean,
  },
  setup(p) {
    const float = ref<HTMLElement | null>(null)
    const phase = [...p.name].reduce((sum, v) => sum + v.charCodeAt(0), 0)
    useFrame(float, (ms) => {
      if (!float.value) return
      const t = ms / 1000
      const dx = Math.sin(t * 0.77 + phase) * 6 + Math.sin(t * 1.31 + phase * 0.5) * 1.6
      const dy = Math.sin(t * 0.91 + phase * 0.8) * 4 + Math.cos(t * 1.08 + phase * 0.7)
      float.value.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'
    })
    return () =>
      h(
        'span',
        {
          class: 'cu-illus-cursor',
          'data-slot': 'collab-cursor',
          'data-side': p.side,
          style: { color: p.color, animationDelay: p.delay ? '.8s' : '0s' },
        },
        [
          h('span', { ref: float }, [
            h(CursorSvg, { flip: p.side === 'right' }),
            h('b', { style: { backgroundColor: p.color } }, p.name),
          ]),
        ],
      )
  },
})
export const CursorDemo = defineComponent({
  name: 'CursorDemo',
  setup() {
    const cursors = makeCursors()
    return () =>
      h(
        'div',
        { class: 'cu-cursor-demo' },
        cursors.map((v) => h(Cursor, { ...v, key: v.name })),
      )
  },
})
`;export{e as default};