import { isImeKey } from './keyboard'
import { withNativeAttrs } from './native-attrs'
import {
  type Slot,
  type SlotsType,
  defineComponent,
  inject,
  provide,
  h,
  mergeProps,
  useId,
  ref,
  type Ref,
  type InjectionKey,
} from 'vue'
import {
  PopoverRoot,
  PopoverTrigger,
  PopoverPortal,
  PopoverContent,
  PopoverClose,
  Primitive,
} from 'reka-ui'
import { X, ArrowUp } from '@lucide/vue'
import { part } from './primitive'
import { useControllable } from './model'
interface PanelState {
  note: Ref<string>
  id: string
  open: Ref<boolean>
  title: Ref<string>
}
export function createNotePanel(prefix: string) {
  const key: InjectionKey<PanelState> = Symbol(prefix)
  const floating = prefix === 'FloatingPanel'
  const context = () => {
    const value = inject(key)
    if (!value) throw new Error(prefix + ' components need a ' + prefix + 'Root')
    return value
  }
  const Root = defineComponent({
    name: prefix + 'Root',
    slots: Object as SlotsType<{ default?: Slot<{ note: string; open: boolean }> }>,
    props: { open: { type: Boolean, default: undefined }, defaultOpen: Boolean, modelValue: String },
    emits: ['update:open', 'openChange', 'update:modelValue'],
    setup(p, { slots, emit }) {
      const note = useControllable(
        () => p.modelValue,
        '',
        (n) => emit('update:modelValue', n),
      )
      const open = useControllable(
        () => p.open,
        p.defaultOpen,
        (v) => {
          emit('update:open', v)
          emit('openChange', v)
        },
      )
      provide(key, { note, id: useId(), open, title: ref('Note') })
      return () =>
        h('div', { class: 'cu-note-root' }, [
          h(
            PopoverRoot,
            { open: open.value, modal: floating, 'onUpdate:open': (v: boolean) => (open.value = v) },
            { default: () => slots.default?.({ note: note.value, open: open.value }) },
          ),
        ])
    },
  })
  const Trigger = defineComponent({
    name: prefix + 'Trigger',
    props: { title: String, asChild: Boolean },
    setup(p, { slots }) {
      const ctx = context()
      return () =>
        h(
          PopoverTrigger,
          {
            type: 'button',
            asChild: p.asChild,
            class: 'cu-action cu-note-trigger',
            onClick: () => (ctx.title.value = p.title || 'Note'),
          },
          slots,
        )
    },
  })
  const Content = defineComponent({
    name: prefix + 'Content',
    inheritAttrs: false,
    setup(_, { slots, attrs }) {
      const { title } = context()
      return () =>
        h(PopoverPortal, null, {
          default: () =>
            h(
              PopoverContent,
              mergeProps(
                {
                  class: ['cu-note-panel', { 'cu-note-floating': floating }],
                  sideOffset: floating ? 14 : 8,
                  collisionPadding: 12,
                  'aria-label': title.value,
                },
                attrs,
              ),
              slots,
            ),
        })
    },
  })
  const Form = defineComponent({
    name: prefix + 'Form',
    slots: Object as SlotsType<{ default?: Slot<{ note: string }> }>,
    emits: ['submit'],
    setup(_, { slots, emit }) {
      const ctx = context()
      function submit(e: Event) {
        e.preventDefault()
        emit('submit', ctx.note.value)
        ctx.open.value = false
      }
      return () =>
        h(
          'form',
          { class: 'cu-note-form', onSubmit: submit },
          slots.default?.({ note: ctx.note.value }),
        )
    },
  })
  const Label = defineComponent({
    name: prefix + 'Label',
    slots: Object as SlotsType<{ default?: Slot }>,
    props: { htmlFor: String },
    setup(p, { slots }) {
      const ctx = context()
      return () => h('label', { class: 'cu-note-label', for: p.htmlFor ?? ctx.id }, slots.default?.())
    },
  })
  const Textarea = defineComponent({
    name: prefix + 'Textarea',
    inheritAttrs: false,
    props: { modelValue: String },
    emits: ['update:modelValue'],
    setup(p, { attrs, emit }) {
      const ctx = context()
      return () =>
        h(
          'textarea',
          mergeProps(
            {
              id: ctx.id,
              autofocus: true,
              class: 'cu-note-textarea',
              value: p.modelValue ?? ctx.note.value,
              rows: 4,
              onInput: (e: Event) => {
                ctx.note.value = (e.target as HTMLTextAreaElement).value
                emit('update:modelValue', ctx.note.value)
              },
              onKeydown: (e: KeyboardEvent) => {
                if (e.key === 'Enter' && !isImeKey(e) && (e.ctrlKey || e.metaKey)) {
                  e.preventDefault()
                  ;(e.target as HTMLTextAreaElement).form?.requestSubmit()
                }
              },
            },
            attrs,
          ),
        )
    },
  })
  const CloseButton = defineComponent({
    name: prefix + 'CloseButton',
    slots: Object as SlotsType<{ default?: Slot }>,
    setup(_, { slots }) {
      return () =>
        h(
          PopoverClose,
          { class: 'cu-icon-btn', 'aria-label': 'Close', type: 'button' },
          { default: () => slots.default?.() ?? h(X, { size: 15 }) },
        )
    },
  })
  const SubmitButton = defineComponent({
    name: prefix + 'SubmitButton',
    slots: Object as SlotsType<{ default?: Slot }>,
    setup(_, { slots }) {
      return () =>
        h(
          'button',
          { class: 'cu-action', type: 'submit' },
          slots.default?.() ?? [h(ArrowUp, { size: 15 }), 'Submit'],
        )
    },
  })
  const Title = defineComponent({
    name: prefix + 'Title',
    slots: Object as SlotsType<{ default?: Slot }>,
    setup(_, { slots }) {
      const ctx = context()
      return () => h('h3', { class: 'cu-card-title' }, slots.default?.() ?? ctx.title.value)
    },
  })
  return {
    Root,
    Trigger,
    Content,
    Form,
    Label,
    Textarea: withNativeAttrs('textarea', Textarea),
    CloseButton,
    SubmitButton,
    Title,
    Header: part(prefix + 'Header', 'header', 'cu-note-head'),
    Body: part(prefix + 'Body', 'div', 'cu-note-body'),
    Footer: part(prefix + 'Footer', 'footer', 'cu-note-foot'),
    Button: part(prefix + 'Button', 'button', 'cu-action cu-subtle', { type: 'button' }),
  }
}
