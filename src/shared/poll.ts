import {
  type Slot,
  type SlotsType,
  defineComponent,
  h,
  inject,
  provide,
  reactive,
  computed,
  ref,
  watch,
  onBeforeUnmount,
  mergeProps,
  type Component,
  type PropType,
  type InjectionKey,
} from 'vue'
import {
  PopoverRoot,
  PopoverTrigger,
  PopoverPortal,
  PopoverContent,
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogContent,
  DialogOverlay,
  DialogTitle,
  DialogClose,
} from 'reka-ui'
import { Check, X, ChartNoAxesColumn } from '@lucide/vue'
import { part } from './primitive'
import { useControllable, clamp } from './model'
import { useReducedMotion } from './motion'
import RollingNumber from '../components/rolling-number.vue'
export interface PollOption {
  id: string
  label: string
  description?: string
  icon?: Component
}
export type PollSelection = string | string[]
export type PollMode = 'inline' | 'dialog' | 'popover'
export interface PollState {
  question: string
  description?: string
  options: PollOption[]
  mode: PollMode
  open: boolean
  setOpen: (v: boolean) => void
  selected: string[]
  multiple: boolean
  votes: Record<string, number>
  hasVoted: boolean
  totalVotes: number
  disabled: boolean
  showResults: boolean
  select: (id: string) => void
  isSelected: (id: string) => boolean
  getPercentage: (id: string) => number
  canSubmit: boolean
  submitVote: () => void
  animationPhase: 'idle' | 'voting' | 'results' | 'success'
  successTitle: string
  successDescription: string
}
const selection = [String, Array] as PropType<PollSelection>
export function createPoll(prefix: 'ChoicePoll' | 'FeaturePoll' | 'PollWidget') {
  const widget = prefix === 'PollWidget'
  const key: InjectionKey<PollState> = Symbol(prefix)
  const option: InjectionKey<{ value: string; disabled: boolean }> = Symbol(prefix + 'Option')
  const usePoll = () => {
    const ctx = inject(key)
    if (!ctx) throw new Error(prefix + ' requires a poll root')
    return ctx
  }
  const Root = defineComponent({
    name: prefix,
    slots: Object as SlotsType<{ default?: Slot<PollState> }>,
    inheritAttrs: false,
    props: {
      modelValue: selection,
      value: selection,
      defaultValue: selection,
      multiple: Boolean,
      disabled: Boolean,
      showResults: Boolean,
      votes: Object as PropType<Record<string, number>>,
      hasVoted: Boolean,
      question: String,
      description: String,
      options: Array as PropType<PollOption[]>,
      mode: { type: String as PropType<PollMode>, default: 'inline' },
      open: { type: Boolean, default: undefined },
      autoCollapseDelay: { type: Number, default: 2500 },
      successDuration: { type: Number, default: 1500 },
      successTitle: { type: String, default: 'Thanks for voting!' },
      successDescription: { type: String, default: 'Your vote has been recorded' },
    },
    emits: ['update:modelValue', 'update:value', 'valueChange', 'vote', 'update:open', 'openChange'],
    setup(p, { slots, emit, attrs, expose }) {
      const reduce = useReducedMotion()
      const choice = useControllable<PollSelection>(
        () => p.modelValue ?? p.value,
        p.defaultValue ?? (p.multiple ? [] : ''),
        (v) => {
          emit('update:modelValue', v)
          emit('update:value', v)
          emit('valueChange', v)
        },
      )
      const open = useControllable(
        () => p.open,
        false,
        (v) => {
          emit('update:open', v)
          emit('openChange', v)
        },
      )
      const selected = computed(() =>
        Array.isArray(choice.value) ? choice.value : choice.value ? [choice.value] : [],
      )
      const sum = computed(() =>
        Object.values(p.votes ?? {}).reduce((n, x) => n + (Number.isFinite(x) ? Math.max(0, x) : 0), 0),
      )
      const voted = ref(false)
      let timer: ReturnType<typeof setTimeout>
      function stop() {
        clearTimeout(timer)
        ctx.animationPhase = 'idle'
      }
      function submitVote() {
        if (!ctx.canSubmit) return
        const values = selected.value.slice()
        ctx.animationPhase = 'voting'
        timer = setTimeout(
          () => {
            voted.value = true
            ctx.animationPhase = 'results'
            emit('vote', values)
            if (p.mode === 'inline' || p.autoCollapseDelay <= 0) return
            timer = setTimeout(() => {
              ctx.animationPhase = 'success'
              timer = setTimeout(
                () => {
                  ctx.setOpen(false)
                  stop()
                },
                Math.max(0, p.successDuration),
              )
            }, p.autoCollapseDelay)
          },
          reduce.value ? 0 : 320,
        )
      }
      const ctx: PollState = reactive<PollState>({
        get mode() {
          return p.mode
        },
        get open() {
          return open.value
        },
        setOpen(v) {
          open.value = v
          if (!v) stop()
        },
        get successTitle() {
          return p.successTitle
        },
        get successDescription() {
          return p.successDescription
        },
        get question() {
          return p.question || ''
        },
        get description() {
          return p.description
        },
        get options() {
          return p.options ?? []
        },
        get selected() {
          return selected.value
        },
        get multiple() {
          return p.multiple
        },
        get disabled() {
          return p.disabled
        },
        get votes() {
          return p.votes ?? {}
        },
        get hasVoted() {
          return p.hasVoted || voted.value
        },
        get totalVotes() {
          return sum.value
        },
        get showResults() {
          return widget ? ctx.hasVoted : p.showResults && p.hasVoted
        },
        select(id) {
          if (ctx.disabled || ctx.hasVoted || ctx.animationPhase !== 'idle') return
          const values = selected.value,
            has = values.includes(id)
          choice.value = p.multiple
            ? has
              ? values.filter((v) => v !== id)
              : values.concat(id)
            : has
              ? ''
              : id
        },
        isSelected: (id) => selected.value.includes(id),
        getPercentage: (id) =>
          sum.value ? clamp(Math.round(((p.votes?.[id] || 0) / sum.value) * 100), 0, 100) : 0,
        get canSubmit() {
          return (
            !ctx.disabled && !ctx.hasVoted && ctx.animationPhase === 'idle' && selected.value.length > 0
          )
        },
        animationPhase: 'idle',
        submitVote,
      })
      watch(open, (v) => {
        if (!v) stop()
      })
      watch(
        () => p.hasVoted,
        (v) => {
          if (!v) {
            voted.value = false
            stop()
          }
        },
      )
      onBeforeUnmount(() => clearTimeout(timer))
      provide(key, ctx)
      expose(ctx)
      const defaults = () => [h(Question), h(Options), h(Results), h(Submit)]
      return () => {
        if (widget && ctx.mode !== 'inline') {
          const Comp = ctx.mode === 'popover' ? PopoverRoot : DialogRoot
          return h(
            Comp,
            { open: ctx.open, 'onUpdate:open': ctx.setOpen },
            { default: () => slots.default?.(ctx) ?? [h(Trigger), h(Content)] },
          )
        }
        return h(
          'div',
          mergeProps({ class: 'cu-poll cu-surface', 'data-kind': prefix }, attrs),
          slots.default?.(ctx) ?? defaults(),
        )
      }
    },
  })
  const Indicator = defineComponent({
    name: prefix + 'Indicator',
    slots: Object as SlotsType<{ default?: Slot }>,
    setup(_, { slots }) {
      const ctx = usePoll(),
        item = inject(option)!
      return () =>
        h(
          'span',
          { class: 'cu-poll-check', 'aria-hidden': true, 'data-multi': ctx.multiple },
          slots.default?.() ?? (ctx.isSelected(item.value) ? [h(Check, { size: 12 })] : []),
        )
    },
  })
  const Progress = defineComponent({
    name: prefix + 'Progress',
    setup() {
      const ctx = usePoll(),
        item = inject(option)!
      return () =>
        h('span', {
          class: 'cu-poll-bar',
          'aria-hidden': true,
          style: { width: (ctx.showResults ? ctx.getPercentage(item.value) : 0) + '%' },
        })
    },
  })
  const Percentage = defineComponent({
    name: prefix + 'Percentage',
    slots: Object as SlotsType<{ default?: Slot }>,
    setup(_, { slots }) {
      const ctx = usePoll(),
        item = inject(option)!
      return () =>
        ctx.showResults
          ? h(
              'span',
              { class: 'cu-poll-percent' },
              slots.default?.() ?? [h(RollingNumber, { value: ctx.getPercentage(item.value) }), '%'],
            )
          : null
    },
  })
  const Option = defineComponent({
    name: prefix + 'Option',
    slots: Object as SlotsType<{ default?: Slot<{ selected: boolean; percentage: number }> }>,
    props: { value: { type: String, required: true }, disabled: Boolean },
    setup(p, { slots }) {
      const ctx = usePoll()
      provide(option, p)
      return () => {
        const marked = ctx.isSelected(p.value),
          opt = ctx.options.find((x) => x.id === p.value)
        const disabled = ctx.disabled || p.disabled || ctx.hasVoted || ctx.animationPhase !== 'idle'
        return h(
          'button',
          {
            class: 'cu-poll-option',
            type: 'button',
            'aria-selected': marked,
            disabled,
            role: 'option',
            'data-result': ctx.showResults,
            onClick: () => ctx.select(p.value),
          },
          slots.default?.({ selected: marked, percentage: ctx.getPercentage(p.value) }) ?? [
            h(Progress),
            h(Indicator),
            opt?.icon ? h(opt.icon, { size: 16 }) : null,
            h('span', { class: 'cu-poll-label' }, [
              opt?.label ?? p.value,
              opt?.description ? h('small', opt.description) : null,
            ]),
            h(Percentage),
          ],
        )
      }
    },
  })
  const Options = defineComponent({
    name: prefix + 'Options',
    slots: Object as SlotsType<{ default?: Slot<PollState> }>,
    setup(_, { slots }) {
      const ctx = usePoll()
      return () =>
        h(
          'div',
          {
            class: 'cu-poll-options',
            role: 'listbox',
            'aria-multiselectable': ctx.multiple,
            'aria-label': ctx.question || 'Choices',
            onKeydown: (e: KeyboardEvent) => {
              const buttons = Array.from(
                (e.currentTarget as Element).querySelectorAll<HTMLButtonElement>(
                  'button:not(:disabled)',
                ),
              )
              const i = buttons.indexOf(e.target as HTMLButtonElement)
              if (i === -1) return
              const next = (
                {
                  ArrowDown: (i + 1) % buttons.length,
                  ArrowUp: (i + buttons.length - 1) % buttons.length,
                  Home: 0,
                  End: buttons.length - 1,
                } as Record<string, number>
              )[e.key]
              if (next !== undefined) {
                e.preventDefault()
                buttons[next]?.focus()
              }
            },
          },
          slots.default?.(ctx) ?? ctx.options.map((opt) => h(Option, { key: opt.id, value: opt.id })),
        )
    },
  })
  const Footer = defineComponent({
    name: prefix + 'Footer',
    slots: Object as SlotsType<{ default?: Slot<PollState> }>,
    props: { totalVotes: Number },
    setup(p, { slots }) {
      const ctx = usePoll()
      return () =>
        ctx.showResults || slots.default
          ? h(
              'footer',
              { class: 'cu-poll-foot' },
              slots.default?.(ctx) ?? [
                String(p.totalVotes ?? ctx.totalVotes) + ' votes',
                ctx.hasVoted ? h('span', 'Voted ✓') : null,
              ],
            )
          : null
    },
  })
  const Trigger = defineComponent({
    name: prefix + 'Trigger',
    slots: Object as SlotsType<{ default?: Slot<PollState> }>,
    props: { label: String },
    setup(p, { slots }) {
      const ctx = usePoll()
      return () =>
        ctx.mode === 'inline'
          ? null
          : h(
              ctx.mode === 'dialog' ? DialogTrigger : PopoverTrigger,
              { class: 'cu-action' },
              {
                default: () =>
                  slots.default?.(ctx) ?? [h(ChartNoAxesColumn, { size: 15 }), p.label ?? 'Vote'],
              },
            )
    },
  })
  const Question = defineComponent({
    name: prefix + 'Question',
    slots: Object as SlotsType<{ default?: Slot<PollState> }>,
    setup(_, { slots }) {
      const ctx = usePoll()
      return () =>
        h(
          'header',
          { class: 'cu-poll-head' },
          slots.default?.(ctx) ?? [
            h('h3', { class: 'cu-card-title' }, ctx.question),
            ctx.description ? h('p', { class: 'cu-card-description' }, ctx.description) : null,
          ],
        )
    },
  })
  const Success = defineComponent({
    name: prefix + 'Success',
    slots: Object as SlotsType<{ default?: Slot }>,
    props: { title: String, description: String },
    setup(p, { slots }) {
      const ctx = usePoll()
      return () =>
        h(
          'div',
          { class: 'cu-form-success', role: 'status' },
          slots.default?.() ?? [
            h(Check, { size: 24 }),
            h('strong', p.title ?? ctx.successTitle),
            h('small', p.description ?? ctx.successDescription),
          ],
        )
    },
  })
  const Results = defineComponent({
    name: prefix + 'Results',
    setup(_, { slots }) {
      const ctx = usePoll()
      return () => (ctx.showResults ? h(Footer, null, slots) : null)
    },
  })
  const Submit = defineComponent({
    name: prefix + 'Submit',
    slots: Object as SlotsType<{ default?: Slot<PollState> }>,
    props: { loadingText: String },
    setup(p, { slots }) {
      const ctx = usePoll()
      return () =>
        ctx.hasVoted
          ? null
          : h(
              'button',
              { class: 'cu-action', type: 'button', disabled: !ctx.canSubmit, onClick: ctx.submitVote },
              ctx.animationPhase === 'voting'
                ? (p.loadingText ?? 'Submitting…')
                : (slots.default?.(ctx) ?? 'Submit vote'),
            )
    },
  })
  const Dialog = defineComponent({
    name: prefix + 'Dialog',
    slots: Object as SlotsType<{ default?: Slot<PollState> }>,
    setup(_, { slots }) {
      const ctx = usePoll()
      return () =>
        h(DialogPortal, null, {
          default: () => [
            h(DialogOverlay, { class: 'cu-screen-overlay' }),
            h(
              DialogContent,
              { class: 'cu-poll cu-poll-modal cu-surface', 'aria-describedby': undefined },
              {
                default: () => [
                  h(DialogTitle, { class: 'cu-sr-only' }, { default: () => ctx.question }),
                  h(
                    DialogClose,
                    { class: 'cu-icon-btn', 'aria-label': 'Close' },
                    { default: () => h(X, { size: 16 }) },
                  ),
                  slots.default?.(ctx),
                ],
              },
            ),
          ],
        })
    },
  })
  const Content = defineComponent({
    name: prefix + 'Content',
    slots: Object as SlotsType<{ default?: Slot<PollState> }>,
    inheritAttrs: false,
    setup(_, { slots, attrs }) {
      const ctx = usePoll()
      const inside = () =>
        ctx.animationPhase === 'success'
          ? h(Success)
          : (slots.default?.(ctx) ?? [h(Question), h(Options), h(Results), h(Submit)])
      return () => {
        if (ctx.mode === 'inline')
          return h('div', mergeProps({ class: 'cu-poll-content' }, attrs), [inside()])
        if (ctx.mode === 'dialog') return h(Dialog, attrs, { default: inside })
        return h(PopoverPortal, null, {
          default: () =>
            h(
              PopoverContent,
              mergeProps(
                {
                  class: 'cu-note-panel cu-poll cu-surface',
                  sideOffset: 9,
                  collisionPadding: 12,
                  'aria-label': ctx.question,
                },
                attrs,
              ),
              { default: inside },
            ),
        })
      }
    },
  })
  return {
    Root,
    Header: part(prefix + 'Header', 'header', 'cu-poll-head'),
    Title: part(prefix + 'Title', 'h3', 'cu-card-title'),
    Description: part(prefix + 'Description', 'p', 'cu-card-description'),
    Label: part(prefix + 'Label', 'span', 'cu-poll-label'),
    Option,
    Options,
    Indicator,
    Progress,
    Percentage,
    Footer,
    Trigger,
    Question,
    Submit,
    Success,
    Content,
    Dialog,
    Results,
    usePoll,
  }
}
