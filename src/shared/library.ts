import { isImeKey } from './keyboard'
import {
  type Slot,
  type SlotsType,
  defineComponent,
  h,
  inject,
  provide,
  ref,
  reactive,
  computed,
  toRaw,
  getCurrentInstance,
  nextTick,
  mergeProps,
  type PropType,
  type InjectionKey,
} from 'vue'
import {
  PopoverRoot,
  PopoverContent,
  PopoverPortal,
  PopoverTrigger,
  DialogRoot,
  DialogPortal,
  DialogContent,
  DialogOverlay,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from 'reka-ui'
import { Check, BookOpen, SlidersHorizontal, Search as SearchIcon, Plus, Trash2, X } from '@lucide/vue'
import { useControllable } from './model'
import { part } from './primitive'
export interface LibraryEntry {
  id: string
  title: string
  description: string
  category?: string
  prompt?: string
  content?: string
  isCustom?: boolean
}
export interface LibraryContext {
  prompts: LibraryEntry[]
  instructions: LibraryEntry[]
  items: LibraryEntry[]
  activeIds: string[]
  lastSelectedId: string | null
  open: boolean
  setOpen: (v: boolean) => void
  query: string
  createDialogOpen: boolean
  setCreateDialogOpen: (v: boolean) => void
  isActive: (id: string) => boolean
  toggle: (id: string) => void
  selectPrompt: (e: LibraryEntry) => void
  addCustom: (input: Omit<LibraryEntry, 'id' | 'isCustom'>) => void
  removeCustom: (id: string) => void
  matches: (entry: LibraryEntry) => boolean
  preview?: LibraryEntry
  error: string
}
const entry = Object as PropType<LibraryEntry>
const entries = Array as PropType<LibraryEntry[]>
const ids = Array as PropType<string[]>
let serial = 0
/** Each widget owns its injection key, so prompt and instruction panels can be nested. */
export function createLibrary(prefix: 'PromptLibrary' | 'Instructions') {
  const prompt = prefix === 'PromptLibrary'
  const noun = prompt ? 'Prompt' : 'Instruction'
  const key: InjectionKey<LibraryContext> = Symbol(prefix)
  const useLibrary = () => {
    const ctx = inject(key)
    if (!ctx) throw new Error(prefix + ' parts require ' + prefix)
    return ctx
  }
  const Root = defineComponent({
    name: prefix,
    slots: Object as SlotsType<{ default?: Slot<LibraryContext> }>,
    props: {
      open: { type: Boolean, default: undefined },
      defaultOpen: Boolean,
      prompts: entries,
      instructions: entries,
      value: ids,
      modelValue: ids,
      defaultValue: ids,
    },
    emits: [
      'select',
      'insert',
      'update:open',
      'openChange',
      'update:modelValue',
      'update:value',
      'valueChange',
      'update:prompts',
      'promptsChange',
      'update:instructions',
      'instructionsChange',
      'copyError',
    ],
    setup(p, { emit, slots, expose }) {
      const vm = getCurrentInstance()
      const open = useControllable(
        () => p.open,
        p.defaultOpen,
        (v) => {
          emit('update:open', v)
          emit('openChange', v)
        },
      )
      const values = useControllable<string[]>(
        () => p.modelValue ?? p.value,
        p.defaultValue ?? [],
        (v) => {
          emit('update:value', v)
          emit('update:modelValue', v)
          emit('valueChange', v)
        },
      )
      const list = useControllable<LibraryEntry[]>(
        () => (prompt ? p.prompts : p.instructions),
        [],
        (v) => {
          if (prompt) {
            emit('update:prompts', v)
            emit('promptsChange', v)
          } else {
            emit('update:instructions', v)
            emit('instructionsChange', v)
          }
        },
      )
      const ctx: LibraryContext = reactive<LibraryContext>({
        get prompts() {
          return list.value
        },
        get instructions() {
          return list.value
        },
        get activeIds() {
          return values.value
        },
        get items() {
          return list.value
        },
        lastSelectedId: null,
        query: '',
        error: '',
        createDialogOpen: false,
        get open() {
          return open.value
        },
        setOpen(v) {
          open.value = v
          if (!v) {
            ctx.query = ''
            ctx.preview = undefined
            ctx.error = ''
          }
        },
        setCreateDialogOpen(v) {
          ctx.createDialogOpen = v
          if (v) ctx.setOpen(false)
        },
        isActive(id) {
          return values.value.includes(id)
        },
        toggle(id) {
          values.value = ctx.isActive(id) ? values.value.filter((x) => x !== id) : [...values.value, id]
        },
        async selectPrompt(e) {
          if (!prompt) {
            ctx.toggle(e.id)
            return
          }
          const text = e.prompt ?? e.content ?? ''
          ctx.lastSelectedId = e.id
          emit('select', e)
          if (vm?.vnode.props?.onInsert) emit('insert', text)
          else if (!vm?.vnode.props?.onSelect) {
            try {
              await navigator.clipboard.writeText(text)
            } catch (error) {
              ctx.error = 'Copy unavailable. Select the text in the preview.'
              ctx.preview = e
              emit('copyError', error)
              return
            }
          }
          ctx.setOpen(false)
        },
        addCustom(input) {
          const record = { ...input, id: 'custom-' + Date.now() + '-' + ++serial, isCustom: true }
          list.value = [...list.value, record]
        },
        removeCustom(id) {
          if (!list.value.find((x) => x.id === id)?.isCustom) return
          list.value = list.value.filter((x) => x.id !== id)
          if (ctx.isActive(id)) ctx.toggle(id)
          if (ctx.preview?.id === id) ctx.preview = undefined
        },
        matches(e) {
          const q = ctx.query.trim().toLocaleLowerCase()
          return (
            !q ||
            [e.title, e.description, e.prompt, e.content, e.category].some((v) =>
              v?.toLocaleLowerCase().includes(q),
            )
          )
        },
      })
      provide(key, ctx)
      expose(ctx)
      return () =>
        h(
          PopoverRoot,
          { open: ctx.open, 'onUpdate:open': ctx.setOpen },
          { default: () => slots.default?.(ctx) ?? [h(Trigger), h(Content), h(CreateDialog)] },
        )
    },
  })
  const Trigger = defineComponent({
    name: prefix + 'Trigger',
    slots: Object as SlotsType<{ default?: Slot<LibraryContext> }>,
    props: { label: String, asChild: Boolean },
    setup(p, { slots }) {
      const ctx = useLibrary()
      return () =>
        h(
          PopoverTrigger,
          { class: 'cu-action cu-subtle cu-library-trigger', asChild: p.asChild },
          {
            default: () =>
              slots.default?.(ctx) ?? [
                h(prompt ? BookOpen : SlidersHorizontal, { size: 16 }),
                p.label ?? (prompt ? 'Prompt library' : 'Instructions'),
                !prompt && ctx.activeIds.length ? h('small', ctx.activeIds.length) : null,
              ],
          },
        )
    },
  })
  function navigate(e: KeyboardEvent) {
    if (isImeKey(e) || !['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) return
    const el = e.currentTarget as HTMLElement
    const buttons = Array.from(el.querySelectorAll<HTMLButtonElement>('[data-choice]:not(:disabled)'))
    if (!buttons.length) return
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement)
    if (e.key === 'Enter') {
      if ((e.target as HTMLElement).tagName === 'INPUT') {
        e.preventDefault()
        buttons[0]?.click()
      }
      return
    }
    e.preventDefault()
    if (e.key === 'ArrowUp' && current === 0) {
      el.querySelector('input')?.focus()
      return
    }
    const i =
      e.key === 'ArrowUp'
        ? current < 0
          ? buttons.length - 1
          : current - 1
        : (current + 1) % buttons.length
    buttons[i]?.focus()
  }
  const Content = defineComponent({
    name: prefix + 'Content',
    slots: Object as SlotsType<{ default?: Slot<LibraryContext> }>,
    inheritAttrs: false,
    setup(_, { slots, attrs }) {
      const ctx = useLibrary()
      return () =>
        h(PopoverPortal, null, {
          default: () =>
            h(
              PopoverContent,
              mergeProps(
                {
                  class: 'cu-library cu-note-panel',
                  'aria-label': noun + 's',
                  sideOffset: 8,
                  collisionPadding: 12,
                  onKeydown: navigate,
                },
                attrs,
              ),
              {
                default: () => [
                  slots.default?.(ctx) ?? [
                    h(Search),
                    h(List),
                    h(Footer, null, { default: () => h(CreateTrigger) }),
                  ],
                  ctx.error ? h('small', { role: 'alert' }, ctx.error) : null,
                  ctx.preview
                    ? h(
                        'aside',
                        { class: 'cu-library-preview' },
                        ctx.preview.prompt ?? ctx.preview.content ?? ctx.preview.description,
                      )
                    : null,
                ],
              },
            ),
        })
    },
  })
  const Search = defineComponent({
    name: prefix + 'Search',
    props: { placeholder: String },
    emits: ['update:modelValue'],
    setup(p, { emit }) {
      const ctx = useLibrary()
      return () =>
        h('label', { class: 'cu-library-search' }, [
          h(SearchIcon, { size: 16 }),
          h('input', {
            type: 'search',
            autofocus: true,
            'aria-label': 'Search ' + noun.toLowerCase() + 's',
            placeholder: p.placeholder ?? 'Search ' + noun.toLowerCase() + 's…',
            value: ctx.query,
            onInput: (e: Event) => {
              ctx.query = (e.target as HTMLInputElement).value
              ctx.preview = undefined
              emit('update:modelValue', ctx.query)
            },
          }),
        ])
    },
  })
  const List = defineComponent({
    name: prefix + 'List',
    slots: Object as SlotsType<{ default?: Slot<LibraryContext> }>,
    setup(_, { slots }) {
      const ctx = useLibrary()
      return () =>
        h(
          'div',
          { class: 'cu-library-list' },
          slots.default?.(ctx) ?? [
            h(Empty),
            ...ctx.items
              .filter(ctx.matches)
              .map((item) =>
                h(Item, { key: item.id, ...(prompt ? { prompt: item } : { instruction: item }) }),
              ),
          ],
        )
    },
  })
  const Item = defineComponent({
    name: prefix + 'Item',
    slots: Object as SlotsType<{ default?: Slot<{ entry: LibraryEntry; active: boolean }> }>,
    props: { prompt: entry, instruction: entry, disablePreview: Boolean, disabled: Boolean },
    setup(p, { slots }) {
      const ctx = useLibrary()
      return () => {
        const e = p.prompt ?? p.instruction
        if (!e || !ctx.matches(e)) return null
        const active = prompt ? ctx.lastSelectedId === e.id : ctx.isActive(e.id)
        const preview = () => {
          if (!p.disablePreview) ctx.preview = e
        }
        return h('div', { class: 'cu-library-row' }, [
          h(
            'button',
            {
              class: 'cu-library-item',
              disabled: p.disabled,
              'data-choice': '',
              type: 'button',
              'aria-pressed': active,
              onPointerenter: preview,
              onFocus: preview,
              onClick: () => ctx.selectPrompt(e),
            },
            [
              h(
                'span',
                { class: 'cu-library-copy' },
                slots.default?.({ entry: e, active }) ?? [h('b', e.title), h('small', e.description)],
              ),
              active ? h(Check, { size: 16 }) : null,
            ],
          ),
          e.isCustom
            ? h(
                'button',
                {
                  class: 'cu-icon-btn',
                  'aria-label': 'Remove ' + e.title,
                  type: 'button',
                  onClick: () => ctx.removeCustom(e.id),
                },
                [h(Trash2, { size: 15 })],
              )
            : null,
        ])
      }
    },
  })
  const HoverCard = defineComponent({
    name: prefix + 'HoverCard',
    slots: Object as SlotsType<{ default?: Slot }>,
    props: { prompt: entry, instruction: entry },
    setup(p, { slots }) {
      const ctx = useLibrary()
      const show = () => (ctx.preview = p.prompt ?? p.instruction)
      return () => h('div', { onPointerenter: show, onFocusin: show }, slots.default?.())
    },
  })
  const Empty = defineComponent({
    name: prefix + 'Empty',
    slots: Object as SlotsType<{ default?: Slot }>,
    setup(_, { slots }) {
      const ctx = useLibrary()
      return () =>
        ctx.items.some(ctx.matches)
          ? null
          : h(
              'div',
              { class: 'cu-library-empty', role: 'status' },
              slots.default?.() ?? 'No ' + noun.toLowerCase() + 's found.',
            )
    },
  })
  const Group = defineComponent({
    name: prefix + 'Group',
    slots: Object as SlotsType<{ default?: Slot }>,
    props: { heading: String },
    setup(p, { slots }) {
      return () =>
        h('div', { role: 'group', 'aria-label': p.heading }, [
          p.heading ? h('small', { class: 'cu-library-heading' }, p.heading) : null,
          slots.default?.(),
        ])
    },
  })
  const Footer = part(prefix + 'Footer', 'footer', 'cu-library-foot')
  const Separator = part(prefix + 'Separator', 'hr', 'cu-library-separator')
  const ItemTitle = part(prefix + 'ItemTitle', 'b', 'cu-library-title')
  const ItemDescription = part(prefix + 'ItemDescription', 'small', 'cu-library-description')
  const CreateTrigger = defineComponent({
    name: prefix + 'CreateTrigger',
    slots: Object as SlotsType<{ default?: Slot<LibraryContext> }>,
    props: { label: String },
    setup(p, { slots }) {
      const ctx = useLibrary()
      return () =>
        h(
          'button',
          {
            type: 'button',
            'data-choice': '',
            class: 'cu-action cu-subtle',
            onClick: () => ctx.setCreateDialogOpen(true),
          },
          slots.default?.(ctx) ?? [h(Plus, { size: 14 }), p.label ?? 'New ' + noun],
        )
    },
  })
  const CreateDialog = defineComponent({
    name: prefix + 'CreateDialog',
    slots: Object as SlotsType<{ default?: Slot<LibraryContext> }>,
    props: { title: String, description: String },
    setup(p, { slots }) {
      const ctx = useLibrary(),
        name = ref(''),
        description = ref(''),
        text = ref('')
      function save(e: Event) {
        e.preventDefault()
        if (!name.value.trim() || !text.value.trim()) return
        ctx.addCustom({
          title: name.value.trim(),
          description: description.value.trim() || text.value.slice(0, 50),
          [prompt ? 'prompt' : 'content']: text.value.trim(),
        })
        name.value = ''
        description.value = ''
        text.value = ''
        ctx.setCreateDialogOpen(false)
        nextTick(() => ctx.setOpen(true))
      }
      return () =>
        h(
          DialogRoot,
          { open: ctx.createDialogOpen, 'onUpdate:open': ctx.setCreateDialogOpen },
          {
            default: () =>
              h(DialogPortal, null, {
                default: () => [
                  h(DialogOverlay, { class: 'cu-screen-overlay' }),
                  h(
                    DialogContent,
                    { class: 'cu-library-create cu-surface' },
                    {
                      default: () => [
                        h(
                          DialogTitle,
                          { class: 'cu-drawer-title' },
                          { default: () => p.title ?? 'Create ' + noun },
                        ),
                        h(
                          DialogDescription,
                          { class: 'cu-card-description' },
                          {
                            default: () =>
                              p.description ??
                              'Save a custom ' + noun.toLowerCase() + ' for this session.',
                          },
                        ),
                        slots.default?.(ctx) ??
                          h('form', { onSubmit: save }, [
                            h('input', {
                              class: 'cu-flow-input',
                              placeholder: 'Title',
                              'aria-label': 'Title',
                              required: true,
                              maxlength: 100,
                              value: name.value,
                              onInput: (e: Event) =>
                                (name.value = (e.target as HTMLInputElement).value),
                            }),
                            h('input', {
                              class: 'cu-flow-input',
                              placeholder: 'Description',
                              'aria-label': 'Description',
                              value: description.value,
                              onInput: (e: Event) =>
                                (description.value = (e.target as HTMLInputElement).value),
                            }),
                            h('textarea', {
                              class: 'cu-flow-input',
                              placeholder: noun,
                              'aria-label': noun,
                              required: true,
                              rows: 4,
                              value: text.value,
                              onInput: (e: Event) =>
                                (text.value = (e.target as HTMLTextAreaElement).value),
                            }),
                            h('div', { class: 'cu-note-foot' }, [
                              h(
                                DialogClose,
                                { class: 'cu-action cu-subtle' },
                                { default: () => 'Cancel' },
                              ),
                              h(
                                'button',
                                {
                                  class: 'cu-action',
                                  type: 'submit',
                                  disabled: !name.value.trim() || !text.value.trim(),
                                },
                                'Save',
                              ),
                            ]),
                          ]),
                      ],
                    },
                  ),
                ],
              }),
          },
        )
    },
  })
  return {
    Root,
    Trigger,
    Content,
    Search,
    List,
    Empty,
    Group,
    Separator,
    Item,
    ItemTitle,
    ItemDescription,
    HoverCard,
    Footer,
    CreateTrigger,
    CreateDialog,
    useLibrary,
  }
}
