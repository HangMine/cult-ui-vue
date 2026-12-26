var e=`import {
  defineComponent,
  h,
  shallowRef,
  TransitionGroup,
  Teleport,
  onMounted,
  onBeforeUnmount,
  ref,
  type PropType,
} from 'vue'
import { createNotice, type RimVariant } from './halo-notification'
type Id = string | number
export interface PolishedToastOptions {
  title: string
  id?: Id
  description?: string
  messageKey?: string
  politeness?: 'alert' | 'status'
  rimVariant?: RimVariant
  duration?: number
  closeButton?: boolean
  translucent?: boolean
  onDismiss?: (toast: PolishedToastOptions) => void
  onAutoClose?: (toast: PolishedToastOptions) => void
  action?: { label: string; onClick: () => void }
}
type RecordWithId = PolishedToastOptions & { id: Id }
interface Subscription {
  show: (data: RecordWithId) => void
  dismiss: (id?: Id) => void
}
let nextId = 0
const listeners = new Set<Subscription>()
/** Mounted hosts subscribe on the client, avoiding server-side shared queues. */
export function showPolishedToast(options: PolishedToastOptions | string) {
  const data = typeof options === 'string' ? { title: options } : options
  const id = data.id ?? ++nextId
  listeners.forEach((listener) => listener.show({ ...data, id }))
  return id
}
export function dismissPolishedToast(id?: Id) {
  listeners.forEach((listener) => listener.dismiss(id))
}
export const PolishedToastSurface = createNotice('PolishedToastSurface', false, dismissPolishedToast)
export const HaloToast = PolishedToastSurface
export const PolishedToaster = defineComponent({
  name: 'PolishedToaster',
  inheritAttrs: false,
  props: {
    duration: { type: Number, default: 4000 },
    visibleToasts: { type: Number, default: 3 },
    gap: { type: Number, default: 12 },
    position: {
      type: String as PropType<
        'bottom-right' | 'bottom-left' | 'bottom-center' | 'top-right' | 'top-left' | 'top-center'
      >,
      default: 'bottom-right',
    },
    theme: String,
    closeButton: { type: Boolean, default: true },
  },
  setup(p, { attrs }) {
    const items = shallowRef<RecordWithId[]>([]),
      ready = ref(false)
    const timers = new Map<
      Id,
      { start: number; remaining: number; timer?: ReturnType<typeof setTimeout> }
    >()
    function remove(id: Id, auto = false) {
      clearTimeout(timers.get(id)?.timer)
      timers.delete(id)
      const item = items.value.find((t) => t.id === id)
      items.value = items.value.filter((t) => t.id !== id)
      if (item) (auto ? item.onAutoClose : item.onDismiss)?.(item)
    }
    function pause(id: Id) {
      const t = timers.get(id)
      if (!t?.timer) return
      clearTimeout(t.timer)
      t.timer = undefined
      t.remaining = Math.max(0, t.remaining - (Date.now() - t.start))
    }
    function resume(id: Id) {
      const t = timers.get(id)
      if (!t || t.timer || !Number.isFinite(t.remaining)) return
      t.start = Date.now()
      t.timer = setTimeout(() => remove(id, true), t.remaining)
    }
    const subscription: Subscription = {
      show(data) {
        const { id } = data
        clearTimeout(timers.get(id)?.timer)
        items.value = [...items.value.filter((t) => t.id !== id), data]
        while (items.value.length > Math.max(1, p.visibleToasts)) {
          const oldest = items.value[0]
          if (!oldest) break
          remove(oldest.id)
        }
        timers.set(id, { start: Date.now(), remaining: data.duration ?? p.duration })
        resume(id)
      },
      dismiss(id) {
        if (id !== undefined) remove(id)
        else items.value.forEach((item) => remove(item.id))
      },
    }
    onMounted(() => {
      listeners.add(subscription)
      ready.value = true
    })
    onBeforeUnmount(() => {
      listeners.delete(subscription)
      timers.forEach((t) => clearTimeout(t.timer))
      timers.clear()
    })
    return () =>
      !ready.value
        ? null
        : h(Teleport, { to: 'body' }, [
            h(
              'section',
              {
                ...attrs,
                class: ['cu-toaster', attrs.class],
                'data-position': p.position,
                'data-theme': p.theme,
                'aria-label': 'Notifications',
                style: [{ gap: p.gap + 'px' }, attrs.style],
              },
              [
                h(
                  TransitionGroup,
                  { name: 'cu-toast' },
                  {
                    default: () =>
                      items.value.map((t) =>
                        h(
                          PolishedToastSurface,
                          {
                            key: t.id,
                            toastId: t.id,
                            title: t.title,
                            description: t.description,
                            messageKey: t.messageKey,
                            rimVariant: t.rimVariant,
                            politeness: t.politeness,
                            translucent: t.translucent,
                            closeButton: t.closeButton ?? p.closeButton,
                            onDismiss: () => remove(t.id),
                            onPointerenter: () => pause(t.id),
                            onPointerleave: () => resume(t.id),
                            onFocusin: () => pause(t.id),
                            onFocusout: () => resume(t.id),
                          },
                          {
                            default: () =>
                              t.action
                                ? h(
                                    'button',
                                    {
                                      type: 'button',
                                      class: 'cu-action',
                                      onClick: () => {
                                        t.action?.onClick()
                                        remove(t.id)
                                      },
                                    },
                                    t.action.label,
                                  )
                                : null,
                          },
                        ),
                      ),
                  },
                ),
              ],
            ),
          ])
  },
})
`;export{e as default};