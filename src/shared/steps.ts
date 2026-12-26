import {
  type Slot,
  type SlotsType,
  computed,
  defineComponent,
  h,
  inject,
  provide,
  reactive,
  ref,
  toRaw,
  useId,
  watch,
  nextTick,
  isVNode,
  type Component,
  type InjectionKey,
  type PropType,
  type VNode,
} from 'vue'
import { ChevronDown, ArrowLeft, ArrowRight, Check } from '@lucide/vue'
import { useControllable } from './model'
export interface WizardStep {
  id: string
  title: string
  description?: string
  icon?: Component | VNode
  content?: Component | VNode | string
}
export interface WizardNavigateContext {
  fromStepId: string | null
  toStepId: string
  fromIndex: number
  toIndex: number
}
export interface WizardExpandableContextValue {
  activeStepId: string | null
  activeIndex: number
  totalSteps: number
  isLastStep: boolean
  canGoBack: boolean
  canGoNext: boolean
  goNext: () => void
  goBack: () => void
  complete: () => void
}
const wizardKey: InjectionKey<WizardExpandableContextValue> = Symbol('WizardExpandable')
export function useWizardExpandable() {
  const ctx = inject(wizardKey)
  if (!ctx) throw new Error('useWizardExpandable requires a WizardExpandable')
  return ctx
}
const renderPart = (value: WizardStep['content'], props = {}) =>
  !value || typeof value === 'string' || isVNode(value) ? value : h(toRaw(value), props)
export function createSteps(wizard: boolean) {
  return defineComponent({
    name: wizard ? 'WizardExpandable' : 'ToolbarExpandable',
    slots: Object as SlotsType<{
      default?: Slot<WizardExpandableContextValue & { step: WizardStep }>
      navigation?: Slot<WizardExpandableContextValue>
      [stepId: string]: Slot<WizardExpandableContextValue & { step: WizardStep }> | undefined
    }>,
    props: {
      steps: { type: Array as PropType<WizardStep[]>, required: true },
      badgeText: String,
      expanded: { type: Boolean, default: undefined },
      defaultExpanded: Boolean,
      activeStep: { type: String as PropType<string | null>, default: undefined },
      canNavigateToStep: Function as PropType<(ctx: WizardNavigateContext) => boolean>,
      skipValidationForBackward: { type: Boolean, default: true },
      canGoNext: { type: Boolean, default: true },
      showNavigation: { type: Boolean, default: wizard },
      backLabel: { type: String, default: 'Back' },
      nextLabel: { type: String, default: 'Next' },
      completeLabel: { type: String, default: 'Finish' },
    },
    emits: [
      'update:expanded',
      'expandedChange',
      'update:activeStep',
      'activeStepChange',
      'navigateBlocked',
      'complete',
    ],
    setup(p, { slots, emit, expose }) {
      const open = useControllable(
        () => p.expanded,
        p.defaultExpanded,
        (v) => {
          emit('update:expanded', v)
          emit('expandedChange', v)
        },
      )
      const active = useControllable<string | null>(
        () => p.activeStep,
        open.value ? (p.steps[0]?.id ?? null) : null,
        (v) => {
          emit('update:activeStep', v)
          emit('activeStepChange', v)
        },
      )
      const current = computed(
        () => p.steps.find((x) => x.id === active.value) ?? (open.value ? p.steps[0] : undefined),
      )
      const index = computed(() => p.steps.findIndex((s) => s.id === current.value?.id))
      const last = computed(() => index.value >= 0 && index.value === p.steps.length - 1)
      const direction = ref(1),
        id = useId()
      const buttons: HTMLButtonElement[] = []
      function context(i: number, toStepId: string): WizardNavigateContext {
        return {
          fromStepId: current.value?.id ?? null,
          toStepId,
          fromIndex: index.value,
          toIndex: i,
        }
      }
      function allowed(i: number) {
        if (!p.steps[i]) return false
        if (index.value < 0 || index.value === i) return true
        if (i < index.value && p.skipValidationForBackward) return true
        if (i > index.value && !p.canGoNext) return false
        return p.canNavigateToStep?.(context(i, p.steps[i].id)) ?? true
      }
      function go(i: number, allowToggle = false) {
        if (!p.steps[i]) return
        if (!allowed(i)) {
          emit('navigateBlocked', context(i, p.steps[i].id))
          return
        }
        if (allowToggle && open.value && i === index.value && !wizard) {
          open.value = false
          active.value = null
          return
        }
        if (active.value !== p.steps[i].id) active.value = p.steps[i].id
        if (!open.value) open.value = true
      }
      function complete() {
        if (last.value && p.canGoNext) emit('complete')
      }
      const api = reactive<WizardExpandableContextValue>({
        get activeStepId() {
          return current.value?.id ?? null
        },
        get activeIndex() {
          return index.value
        },
        get totalSteps() {
          return p.steps.length
        },
        get isLastStep() {
          return last.value
        },
        get canGoBack() {
          return index.value > 0
        },
        get canGoNext() {
          return p.canGoNext && (last.value || allowed(index.value + 1))
        },
        goNext: () => (last.value ? complete() : go(index.value + 1)),
        goBack: () => go(index.value - 1),
        complete,
      })
      provide(wizardKey, api)
      expose({ go, open, active, ...{ navigation: api } })
      watch(index, (value, old) => {
        direction.value = value >= old ? 1 : -1
      })
      function key(e: KeyboardEvent, i: number) {
        const n = p.steps.length
        const j = (
          { ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 } as Record<
            string,
            number
          >
        )[e.key]
        if (j === undefined) return
        e.preventDefault()
        go(j)
        nextTick(() => buttons[j]?.focus())
      }
      return () => {
        const step = current.value
        const navigation = () =>
          h('footer', { class: 'cu-step-actions' }, [
            h(
              'button',
              {
                type: 'button',
                class: 'cu-action cu-subtle',
                disabled: !api.canGoBack,
                onClick: api.goBack,
              },
              [h(ArrowLeft, { size: 14 }), p.backLabel],
            ),
            h('span', { 'aria-live': 'polite' }, index.value + 1 + ' / ' + p.steps.length),
            h(
              'button',
              { type: 'button', class: 'cu-action', disabled: !api.canGoNext, onClick: api.goNext },
              [
                last.value ? p.completeLabel : p.nextLabel,
                h(last.value ? Check : ArrowRight, { size: 14 }),
              ],
            ),
          ])
        return h(
          'section',
          {
            class: 'cu-steps cu-surface',
            'data-open': open.value,
            'data-direction': direction.value,
            onKeydown: (e: KeyboardEvent) => {
              if (e.key === 'Escape') {
                open.value = false
                buttons[index.value]?.focus()
              }
            },
          },
          [
            h('div', { class: 'cu-step-strip' }, [
              h(
                'div',
                { class: 'cu-step-list', role: 'tablist', 'aria-label': p.badgeText || 'Steps' },
                p.steps.map((s, i) =>
                  h(
                    'button',
                    {
                      key: s.id,
                      type: 'button',
                      role: 'tab',
                      id: id + '-tab-' + i,
                      'aria-selected': open.value && index.value === i,
                      'aria-controls': id + '-panel',
                      tabindex: i === Math.max(0, index.value) ? 0 : -1,
                      title: s.title,
                      class: 'cu-step-tab',
                      ref: (el: unknown) => {
                        if (el) buttons[i] = el as HTMLButtonElement
                      },
                      onKeydown: (e: KeyboardEvent) => key(e, i),
                      onClick: () => go(i, true),
                    },
                    [
                      renderPart(s.icon, { size: 17, 'aria-hidden': true }) ?? h('span', i + 1),
                      h('span', s.title),
                    ],
                  ),
                ),
              ),
              p.badgeText ? h('small', p.badgeText) : null,
              h(
                'button',
                {
                  type: 'button',
                  class: 'cu-icon-btn',
                  'aria-label': open.value ? 'Collapse' : 'Expand',
                  'aria-expanded': open.value,
                  'aria-controls': id + '-panel',
                  onClick: () => (open.value ? (open.value = false) : go(Math.max(0, index.value))),
                },
                [h(ChevronDown, { size: 16 })],
              ),
            ]),
            h(
              'div',
              {
                class: 'cu-step-panel',
                role: 'tabpanel',
                id: id + '-panel',
                inert: !open.value,
                'aria-labelledby': step ? id + '-tab-' + index.value : undefined,
              },
              [
                h(
                  'div',
                  step
                    ? [
                        h('div', { class: 'cu-step-body', key: step.id }, [
                          h('h3', { class: 'cu-card-title' }, step.title),
                          step.description
                            ? h('p', { class: 'cu-card-description' }, step.description)
                            : null,
                          h(
                            'div',
                            { class: 'cu-step-content' },
                            slots[step.id]?.({ step, ...api }) ??
                              slots.default?.({ step, ...api }) ??
                              renderPart(step.content),
                          ),
                          p.showNavigation ? (slots.navigation?.(api) ?? navigation()) : null,
                        ]),
                      ]
                    : [],
                ),
              ],
            ),
          ],
        )
      }
    },
  })
}
