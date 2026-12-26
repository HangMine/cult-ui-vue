import {
  type Slot,
  type SlotsType,
  defineComponent,
  provide,
  inject,
  h,
  reactive,
  Fragment,
  TransitionGroup,
  type InjectionKey,
  type PropType,
  type VNode,
} from 'vue'
import { ChevronUp } from '@lucide/vue'
import { part } from './primitive'
import { useControllable } from './model'
import RollingNumber from '../components/rolling-number.vue'
export type VoteCounts = Record<string, number>
export interface TallyState {
  votes: VoteCounts
  votedItems: Set<string>
  votedFeatures: Set<string>
  disabled: boolean
  vote: (id: string) => void
  unvote: (id: string) => void
  toggleVote: (id: string) => void
  hasVoted: (id: string) => boolean
  getVoteCount: (id: string) => number
}
function flatten(vnodes: VNode[]): VNode[] {
  return vnodes.flatMap((node) =>
    node.type === Fragment && Array.isArray(node.children) ? flatten(node.children as VNode[]) : [node],
  )
}
export function createTally(prefix: string) {
  const isFeatures = prefix === 'FeatureVoting'
  const key: InjectionKey<TallyState> = Symbol(prefix)
  const itemKey: InjectionKey<{ value: string; disabled: boolean }> = Symbol(prefix + 'Item')
  const useTally = () => {
    const ctx = inject(key)
    if (!ctx) throw new Error(prefix + ' requires a root')
    return ctx
  }
  const records = Object as PropType<VoteCounts>,
    set = Set as PropType<Set<string>>
  const Root = defineComponent({
    name: prefix + 'Root',
    slots: Object as SlotsType<{ default?: Slot<TallyState> }>,
    props: {
      modelValue: records,
      value: records,
      defaultValue: records,
      votedItems: set,
      defaultVotedItems: set,
      votedFeatures: set,
      defaultVotedFeatures: set,
      disabled: Boolean,
    },
    emits: [
      'update:modelValue',
      'update:value',
      'valueChange',
      'update:votedItems',
      'votedItemsChange',
      'update:votedFeatures',
      'votedFeaturesChange',
    ],
    setup(p, { slots, emit, expose }) {
      const votes = useControllable<VoteCounts>(
        () => p.modelValue ?? p.value,
        p.defaultValue ?? {},
        (v) => {
          emit('update:modelValue', v)
          emit('update:value', v)
          emit('valueChange', v)
        },
      )
      const voted = useControllable<Set<string>>(
        () => (isFeatures ? p.votedFeatures : p.votedItems),
        (isFeatures ? p.defaultVotedFeatures : p.defaultVotedItems) ?? new Set(),
        (v) => {
          if (isFeatures) {
            emit('update:votedFeatures', v)
            emit('votedFeaturesChange', v)
          } else {
            emit('update:votedItems', v)
            emit('votedItemsChange', v)
          }
        },
      )
      function change(id: string, yes: boolean) {
        if (p.disabled || voted.value.has(id) === yes) return
        const set = new Set(voted.value)
        if (yes) set.add(id)
        else set.delete(id)
        const count = Math.max(0, api.getVoteCount(id) + (yes ? 1 : -1))
        votes.value = { ...votes.value, [id]: count }
        voted.value = set
      }
      const api: TallyState = reactive<TallyState>({
        get votes() {
          return votes.value
        },
        get votedItems() {
          return voted.value
        },
        get votedFeatures() {
          return voted.value
        },
        get disabled() {
          return p.disabled
        },
        vote: (id) => change(id, true),
        unvote: (id) => change(id, false),
        hasVoted: (id) => voted.value.has(id),
        getVoteCount(id) {
          const count = votes.value[id] ?? 0
          return Number.isFinite(count) ? count : 0
        },
        toggleVote: (id) => change(id, !voted.value.has(id)),
      })
      provide(key, api)
      expose(api)
      return () =>
        h(
          'div',
          { role: 'list', class: ['cu-tally', isFeatures ? 'cu-tally-features' : 'cu-tally-compact'] },
          slots.default?.(api),
        )
    },
  })
  const Group = defineComponent({
    name: prefix + 'Group',
    slots: Object as SlotsType<{ default?: Slot<TallyState> }>,
    props: { sortBy: String as PropType<'votes-asc' | 'votes-desc' | 'none'> },
    setup(p, { slots }) {
      const ctx = useTally()
      return () =>
        h(
          TransitionGroup,
          { name: 'cu-rank', tag: 'div', class: 'cu-tally-group' },
          {
            default: () => {
              const nodes = flatten(slots.default?.(ctx) ?? []).filter(
                (n) => n.props?.value !== undefined || n.key != null,
              )
              if (p.sortBy && p.sortBy !== 'none')
                nodes.sort(
                  (a, b) =>
                    (ctx.getVoteCount(a.props?.value) - ctx.getVoteCount(b.props?.value)) *
                    (p.sortBy === 'votes-asc' ? 1 : -1),
                )
              return nodes.map((node) =>
                node.key == null
                  ? h(
                      node.type as never,
                      { ...node.props, key: node.props?.value },
                      node.children as never,
                    )
                  : node,
              )
            },
          },
        )
    },
  })
  const Item = defineComponent({
    name: prefix + 'Item',
    slots: Object as SlotsType<{ default?: Slot<{ voted: boolean; count: number }> }>,
    props: { value: { type: String, required: true }, disabled: Boolean },
    setup(p, { slots }) {
      const ctx = useTally()
      provide(itemKey, p)
      return () =>
        h(
          'div',
          { role: 'listitem', class: 'cu-tally-item', 'data-voted': ctx.hasVoted(p.value) },
          slots.default?.({ voted: ctx.hasVoted(p.value), count: ctx.getVoteCount(p.value) }),
        )
    },
  })
  const Count = defineComponent({
    name: prefix + 'Count',
    slots: Object as SlotsType<{ default?: Slot }>,
    setup(_, { slots }) {
      const ctx = useTally(),
        item = inject(itemKey)!
      return () =>
        h(
          'span',
          { class: 'cu-tally-count' },
          slots.default?.() ?? h(RollingNumber, { value: ctx.getVoteCount(item.value) }),
        )
    },
  })
  const Trigger = defineComponent({
    name: prefix + 'Trigger',
    slots: Object as SlotsType<{ default?: Slot<{ voted: boolean }> }>,
    setup(_, { slots }) {
      const ctx = useTally(),
        item = inject(itemKey)!
      return () =>
        h(
          'button',
          {
            class: 'cu-tally-trigger',
            disabled: ctx.disabled || item.disabled,
            type: 'button',
            'aria-pressed': ctx.hasVoted(item.value),
            'aria-label': 'Vote ' + item.value + ' · ' + ctx.getVoteCount(item.value),
            onClick: () => ctx.toggleVote(item.value),
          },
          slots.default?.({ voted: ctx.hasVoted(item.value) }) ?? [
            h(ChevronUp, { size: 16 }),
            h(Count),
          ],
        )
    },
  })
  return {
    Root,
    Group,
    Item,
    Trigger,
    Count,
    useTally,
    Title: part(prefix + 'Title', 'span', 'cu-tally-title'),
    Description: part(prefix + 'Description', 'span', 'cu-tally-desc'),
  }
}
