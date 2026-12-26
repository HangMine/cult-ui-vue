var e=`import { h, defineComponent, type PropType } from 'vue'
const layers = [1, 2, 3, 6, 12]
function makeEdge(name: string, initial: 'top' | 'bottom') {
  return defineComponent({
    name,
    props: {
      position: { type: String as PropType<'top' | 'bottom'>, default: initial },
      height: { type: Number, default: 75 },
      contained: Boolean,
    },
    setup(p) {
      return () => {
        const mask =
          'linear-gradient(to ' + (p.position === 'top' ? 'bottom' : 'top') + ',black,transparent)'
        return h(
          'div',
          {
            class: 'cu-edge-blur',
            'aria-hidden': true,
            style: {
              position: p.contained ? 'absolute' : 'fixed',
              height: p.height + 'px',
              [p.position]: 0,
            },
          },
          layers.map((n) => {
            const filter = 'blur(' + n + 'px)'
            return h('div', {
              key: n,
              class: 'cu-overlay',
              style: {
                backdropFilter: filter,
                WebkitBackdropFilter: filter,
                maskImage: mask,
                WebkitMaskImage: mask,
              },
            })
          }),
        )
      }
    },
  })
}
export const EdgeBlur = makeEdge('EdgeBlur', 'bottom')
export const TopBlur = makeEdge('TopBlur', 'top')
export const BottomBlur = makeEdge('BottomBlur', 'bottom')
`;export{e as default};