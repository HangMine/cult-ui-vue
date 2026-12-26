var e=`import { type Slot, type SlotsType, h, defineComponent, getCurrentInstance, type PropType } from 'vue'
import { X, CircleCheck, TriangleAlert, Sparkles } from '@lucide/vue'
import { HaloCard } from './halo-card'
export type RimVariant = 'default' | 'success' | 'destructive'
export const noticeProps = {
  title: { type: String, required: true as const },
  description: String,
  messageKey: String,
  politeness: { type: String as PropType<'status' | 'alert'>, default: 'status' },
  rimVariant: { type: String as PropType<RimVariant>, default: 'default' },
  translucent: { type: Boolean, default: true },
  closeButton: { type: Boolean, default: undefined },
  slideFrom: { type: String as PropType<'top' | 'bottom'>, default: 'bottom' },
  toastId: [String, Number],
}
function line(text: string, desc = false) {
  const letters = Array.from(text)
  return h(desc ? 'p' : 'strong', { class: 'cu-notice-line' }, [
    h('span', { class: 'cu-sr-only' }, text),
    h(
      'span',
      { 'aria-hidden': true },
      letters.map((char, i) =>
        h(
          'span',
          { style: { animationDelay: Math.min(i, 55) * 0.008 + (desc ? 0.085 : 0) + 's' } },
          char,
        ),
      ),
    ),
  ])
}
export function createNotice(
  name: string,
  animated: boolean,
  dismissById?: (id: string | number) => void,
) {
  return defineComponent({
    name,
    slots: Object as SlotsType<{ icon?: Slot; default?: Slot }>,
    props: noticeProps,
    emits: ['dismiss'],
    setup(p, { slots, emit }) {
      const vm = getCurrentInstance()
      function dismiss() {
        if (p.toastId != null && !vm?.vnode.props?.onDismiss) dismissById?.(p.toastId)
        emit('dismiss', p.toastId)
      }
      return () =>
        h(
          HaloCard,
          {
            class: ['cu-notice', { 'cu-notice-slide': animated }],
            role: p.politeness,
            'aria-atomic': true,
            'data-toast-id': p.toastId,
            'data-rim': p.rimVariant,
            'data-from': p.slideFrom,
            translucent: p.translucent,
            padding: 'sm',
          },
          {
            default: () => [
              h(
                'span',
                { class: 'cu-notice-icon' },
                slots.icon?.() ??
                  h(
                    p.rimVariant === 'success'
                      ? CircleCheck
                      : p.rimVariant === 'destructive'
                        ? TriangleAlert
                        : Sparkles,
                    { size: 17 },
                  ),
              ),
              h('div', { class: 'cu-notice-text', key: p.messageKey ?? p.title + p.description }, [
                line(p.title),
                p.description ? line(p.description, true) : null,
                slots.default?.(),
              ]),
              (p.closeButton ?? !!vm?.vnode.props?.onDismiss)
                ? h(
                    'button',
                    { class: 'cu-icon-btn', type: 'button', 'aria-label': 'Dismiss', onClick: dismiss },
                    [h(X, { size: 15 })],
                  )
                : null,
            ],
          },
        )
    },
  })
}
export const HaloPolishedToastSurface = createNotice('HaloPolishedToastSurface', false)
export const HaloPolishedNotification = createNotice('HaloPolishedNotification', true)
export const HaloNotification = HaloPolishedNotification
`;export{e as default};