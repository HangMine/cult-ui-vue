# Onboarding · Cult UI Vue

Step through a three-part introduction with a feature carousel and a required choice.

Install onboarding.json to use the component in your own layout. Choose Include demo (onboarding-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/onboarding/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/onboarding.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/onboarding-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/onboarding.json
```

`src/cult-ui/items/onboarding.ts`

Vite · `src/App.vue`

```ts
import { Onboarding } from './cult-ui/items/onboarding'
```

```vue
<script setup lang="ts">
import {
  Onboarding,
  OnboardingStep,
  OnboardingHeader,
  OnboardingNavigation,
} from './cult-ui/items/onboarding'
</script>

<template>
  <Onboarding :total-steps="2">
    <OnboardingStep :step="1"><OnboardingHeader title="Welcome" /></OnboardingStep>
    <OnboardingStep :step="2"><OnboardingHeader title="Ready" /></OnboardingStep>
    <OnboardingNavigation complete-label="Finish" />
  </Onboarding>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { Onboarding } from '~~/src/cult-ui/items/onboarding'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/onboarding`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { Onboarding } from 'cult-ui-vue/onboarding'
import 'cult-ui-vue/styles/onboarding.css'
```

```vue
<script setup lang="ts">
import {
  Onboarding,
  OnboardingStep,
  OnboardingHeader,
  OnboardingNavigation,
} from 'cult-ui-vue/onboarding'
import 'cult-ui-vue/styles/onboarding.css'
</script>

<template>
  <Onboarding :total-steps="2">
    <OnboardingStep :step="1"><OnboardingHeader title="Welcome" /></OnboardingStep>
    <OnboardingStep :step="2"><OnboardingHeader title="Ready" /></OnboardingStep>
    <OnboardingNavigation complete-label="Finish" />
  </Onboarding>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/onboarding-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./onboarding-demo.json
```

`src/cult-ui/examples/onboarding.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import OnboardingDemo from './cult-ui/examples/onboarding.vue'
</script>

<template>
  <OnboardingDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import OnboardingDemo from '~~/src/cult-ui/examples/onboarding.vue'
</script>

<template>
  <OnboardingDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `Onboarding`
- `totalSteps: number` (required)
- `defaultValue?: number`
- `defaultStepValue?: number`
- `maxStepValue?: number`
- `modelValue?: number`
- `value?: number`
- `stepValue?: number`
- `canGoNext?: ((step: number, n: number) => boolean)`
- `@update:modelValue (...args: any[]) => void`
- `@update:value (...args: any[]) => void`
- `@valueChange (...args: any[]) => void`
- `@complete (...args: any[]) => void`
- `@update:stepValue (...args: any[]) => void`
- `@stepValueChange (...args: any[]) => void`
- `#default { currentStep, totalSteps, stepValue, maxStepValue, canGoNext, canGoBack, setStep, setStepValue, handleNext, handleBack, handleComplete }`

### `OnboardingStep`
- `step?: number`
- `#default { currentStep, totalSteps, stepValue, maxStepValue, canGoNext, canGoBack, setStep, setStepValue, handleNext, handleBack, handleComplete }`

### `OnboardingStepIndicator`
- `variant?: string`
- `dotClassName?: string`

### `OnboardingHeader`
- `title?: string`
- `description?: string`
- `#default`

### `OnboardingNavigation`
- `canGoNext?: boolean`
- `backLabel?: string`
- `nextLabel?: string`
- `completeLabel?: string`
- `#default { currentStep, totalSteps, stepValue, maxStepValue, canGoNext, canGoBack, setStep, setStepValue, handleNext, handleBack, handleComplete }`

### `StepIndicator`
- `totalSteps: number` (required)
- `currentStep: number` (required)
- `variant?: string`
- `dotClassName?: string`

### `ChoiceGroup`
- `name: string` (required)
- `modelValue?: string | null`
- `value?: string | null`
- `defaultValue?: string`
- `orientation?: string`
- `@update:modelValue (...args: any[]) => void`
- `@update:value (...args: any[]) => void`
- `@valueChange (...args: any[]) => void`
- `#default`

### `ChoiceGroupItem`
- `value: string` (required)
- `#default { selected }`

### `OnboardingFeatureCarousel`
- `modelValue?: number`
- `value?: number`
- `defaultValue?: number`
- `totalItems?: number`
- `@update:modelValue (...args: any[]) => void`
- `@update:value (...args: any[]) => void`
- `@valueChange (...args: any[]) => void`
- `#default { active }`

### `OnboardingFeatureCarouselItem`
- `index: number` (required)
- `#default { isActive }`

### `TipsList`
- `title?: string`
- `#default`

### `TipsListItem`
- `number?: number`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { Onboarding, OnboardingStep, OnboardingStepIndicator, OnboardingHeader, OnboardingNavigation, ChoiceGroup, ChoiceGroupItem, OnboardingFeatureCarousel, OnboardingFeatureCarouselItem, TipsList, TipsListItem } from './cult-ui/items/onboarding'
import { ref } from 'vue'
import { LayoutTemplate, FolderPlus, Check } from '@lucide/vue'
const cards = [
  { icon: LayoutTemplate, name: 'Use a template' },
  { icon: FolderPlus, name: 'Start fresh' },
]
const choice = ref<string | null>(null),
  slide = ref(0),
  done = ref(false)
function restart() {
  done.value = false
  slide.value = 0
  choice.value = null
}
</script>
<template>
  <Onboarding
    v-if="!done"
    :total-steps="3"
    :max-step-value="1"
    v-model:step-value="slide"
    :can-go-next="(step) => step !== 2 || !!choice"
    @complete="done = true"
  >
    <OnboardingStepIndicator variant="pills" />
    <OnboardingStep :step="1">
      <OnboardingHeader title="Set up your studio" description="Two ways to begin." />
      <OnboardingFeatureCarousel v-model="slide" :total-items="2">
        <OnboardingFeatureCarouselItem v-for="(card, i) of cards" :key="i" :index="i">
          <component :is="card.icon" :size="25" />{{ card.name }}
        </OnboardingFeatureCarouselItem>
      </OnboardingFeatureCarousel>
    </OnboardingStep>
    <OnboardingStep :step="2">
      <OnboardingHeader title="Who is joining?" description="Select a team size to continue." />
      <ChoiceGroup name="studio" v-model="choice"
        ><ChoiceGroupItem value="Solo">Just me</ChoiceGroupItem
        ><ChoiceGroupItem value="Team">A team</ChoiceGroupItem></ChoiceGroup
      >
    </OnboardingStep>
    <OnboardingStep :step="3"
      ><OnboardingHeader title="All set" :description="choice + ' workspace'" />
      <TipsList title="Try this next"
        ><TipsListItem :number="1">Give the space a name.</TipsListItem
        ><TipsListItem :number="2">Add your first project.</TipsListItem></TipsList
      >
    </OnboardingStep>
    <OnboardingNavigation complete-label="Finish" />
  </Onboarding>
  <button v-else class="cu-action" @click="restart"><Check :size="17" />Started · Restart</button>
</template>
```

## Component source · `onboarding.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import {
  type Slot,
  type SlotsType,
  h,
  defineComponent,
  reactive,
  computed,
  provide,
  inject,
  mergeProps,
  type PropType,
  type InjectionKey,
  type WritableComputedRef,
} from 'vue'
import { Check } from '@lucide/vue'
import { useControllable, clamp } from '../shared/model'
type StepUpdate = number | ((n: number) => number)
export interface OnboardingState {
  currentStep: number
  totalSteps: number
  stepValue: number
  maxStepValue: number
  canGoNext: boolean
  canGoBack: boolean
  setStep: (v: StepUpdate) => void
  setStepValue: (v: StepUpdate) => void
  handleNext: () => void
  handleBack: () => void
  handleComplete: () => void
}
const key: InjectionKey<OnboardingState> = Symbol('Onboarding')
export function useOnboarding() {
  const ctx = inject(key)
  if (!ctx) throw new Error('Onboarding components require an Onboarding root')
  return ctx
}
export const StepIndicator = defineComponent({
  name: 'StepIndicator',
  props: {
    currentStep: { type: Number, required: true },
    totalSteps: { type: Number, required: true },
    variant: String,
    dotClassName: String,
  },
  setup(p) {
    return () =>
      h(
        'div',
        {
          class: 'cu-steps-indicator',
          'data-variant': p.variant,
          role: 'progressbar',
          'aria-label': 'Steps',
          'aria-valuenow': p.currentStep,
          'aria-valuemin': 1,
          'aria-valuemax': p.totalSteps,
        },
        Array.from({ length: p.totalSteps }, (_, i) =>
          h('span', {
            class: p.dotClassName,
            'data-state':
              i + 1 === p.currentStep ? 'active' : i + 1 < p.currentStep ? 'completed' : 'inactive',
          }),
        ),
      )
  },
})
export const OnboardingStepIndicator = defineComponent({
  name: 'OnboardingStepIndicator',
  props: { variant: String, dotClassName: String },
  setup(p) {
    const s = useOnboarding()
    return () => h(StepIndicator, { ...p, currentStep: s.currentStep, totalSteps: s.totalSteps })
  },
})
export const OnboardingStep = defineComponent({
  name: 'OnboardingStep',
  slots: Object as SlotsType<{ default?: Slot<OnboardingState> }>,
  props: { step: Number },
  setup(p, { slots }) {
    const s = useOnboarding()
    return () =>
      s.currentStep === p.step ? h('section', { class: 'cu-onboard-step' }, slots.default?.(s)) : null
  },
})
export const OnboardingHeader = defineComponent({
  name: 'OnboardingHeader',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { title: String, description: String },
  setup(p, { slots }) {
    return () =>
      h(
        'header',
        { class: 'cu-onboard-head' },
        slots.default?.() ?? [
          h('h2', { class: 'cu-drawer-title' }, p.title),
          h('p', { class: 'cu-card-description' }, p.description),
        ],
      )
  },
})
export const OnboardingNavigation = defineComponent({
  name: 'OnboardingNavigation',
  slots: Object as SlotsType<{ default?: Slot<OnboardingState> }>,
  props: {
    backLabel: String,
    nextLabel: String,
    completeLabel: String,
    canGoNext: { type: Boolean, default: undefined },
  },
  setup(p, { slots }) {
    const s = useOnboarding()
    return () => {
      const last =
        s.currentStep === s.totalSteps && !(s.currentStep === 1 && s.stepValue < s.maxStepValue)
      return h(
        'fieldset',
        { class: 'cu-step-actions' },
        slots.default?.(s) ?? [
          h(
            'button',
            {
              type: 'button',
              class: 'cu-action cu-subtle',
              disabled: !s.canGoBack,
              onClick: s.handleBack,
            },
            p.backLabel || 'Back',
          ),
          h(
            'button',
            {
              type: 'button',
              class: 'cu-action',
              disabled: !(p.canGoNext ?? s.canGoNext),
              onClick: last ? s.handleComplete : s.handleNext,
            },
            last ? p.completeLabel || 'Start creating' : p.nextLabel || 'Next',
          ),
        ],
      )
    }
  },
})
const OnboardingRoot = defineComponent({
  name: 'Onboarding',
  slots: Object as SlotsType<{ default?: Slot<OnboardingState> }>,
  props: {
    value: Number,
    modelValue: Number,
    defaultValue: { type: Number, default: 1 },
    stepValue: Number,
    defaultStepValue: { type: Number, default: 0 },
    totalSteps: { type: Number, required: true },
    maxStepValue: { type: Number, default: 0 },
    canGoNext: Function as PropType<(step: number, n: number) => boolean>,
  },
  emits: [
    'update:modelValue',
    'update:value',
    'valueChange',
    'update:stepValue',
    'stepValueChange',
    'complete',
  ],
  setup(p, { slots, emit, expose }) {
    const step = useControllable(
      () => p.modelValue ?? p.value,
      p.defaultValue,
      (v) => {
        emit('update:modelValue', v)
        emit('update:value', v)
        emit('valueChange', v)
      },
    )
    const sub = useControllable(
      () => p.stepValue,
      p.defaultStepValue,
      (v) => {
        emit('update:stepValue', v)
        emit('stepValueChange', v)
      },
    )
    const update = (v: StepUpdate, num: number) => (typeof v === 'function' ? v(num) : v)
    const api: OnboardingState = reactive({
      get currentStep() {
        return step.value
      },
      get totalSteps() {
        return p.totalSteps
      },
      get stepValue() {
        return sub.value
      },
      get maxStepValue() {
        return p.maxStepValue
      },
      get canGoNext() {
        return p.canGoNext?.(step.value, sub.value) ?? true
      },
      get canGoBack() {
        return step.value > 1 || sub.value > 0
      },
      setStep: (v: StepUpdate) => (step.value = clamp(update(v, step.value), 1, p.totalSteps)),
      setStepValue: (v: StepUpdate) => (sub.value = clamp(update(v, sub.value), 0, p.maxStepValue)),
      handleComplete() {
        emit('complete')
      },
      handleNext() {
        if (step.value === 1 && sub.value < p.maxStepValue) sub.value++
        else if (step.value < p.totalSteps) {
          sub.value = 0
          step.value++
        } else emit('complete')
      },
      handleBack() {
        if (step.value === 1 && sub.value > 0) sub.value--
        else if (step.value === 2) {
          step.value = 1
          sub.value = p.maxStepValue
        } else if (step.value > 2) step.value--
      },
    })
    expose(api)
    provide(key, api)
    return () => h('div', { class: 'cu-onboarding cu-surface' }, slots.default?.(api))
  },
})
export const Onboarding = Object.assign(OnboardingRoot, {
  Step: OnboardingStep,
  StepIndicator: OnboardingStepIndicator,
  Header: OnboardingHeader,
  Navigation: OnboardingNavigation,
})
interface Choices {
  choice: WritableComputedRef<string | null>
  name: string
}
const choiceKey: InjectionKey<Choices> = Symbol('ChoiceGroup')
export const ChoiceGroupItem = defineComponent({
  name: 'ChoiceGroupItem',
  slots: Object as SlotsType<{ default?: Slot<{ selected: boolean }> }>,
  props: { value: { type: String, required: true } },
  setup(p, { slots }) {
    const ctx = inject(choiceKey)!
    return () =>
      h('label', { class: 'cu-choice', 'data-active': ctx.choice.value === p.value }, [
        h('input', {
          type: 'radio',
          name: ctx.name,
          value: p.value,
          checked: ctx.choice.value === p.value,
          onChange: () => (ctx.choice.value = p.value),
        }),
        slots.default?.({ selected: ctx.choice.value === p.value }),
      ])
  },
})
const ChoiceGroupRoot = defineComponent({
  name: 'ChoiceGroup',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: {
    name: { type: String, required: true },
    value: String as PropType<string | null>,
    modelValue: String as PropType<string | null>,
    defaultValue: String,
    orientation: String,
  },
  emits: ['update:modelValue', 'update:value', 'valueChange'],
  setup(p, { slots, emit }) {
    const choice = useControllable<string | null>(
      () => (p.modelValue === undefined ? p.value : p.modelValue),
      p.defaultValue ?? null,
      (v) => {
        emit('update:modelValue', v)
        emit('update:value', v)
        emit('valueChange', v)
      },
    )
    provide(choiceKey, {
      choice,
      get name() {
        return p.name
      },
    })
    return () =>
      h(
        'div',
        {
          class: 'cu-choices',
          role: 'radiogroup',
          'aria-label': p.name,
          'data-orientation': p.orientation ?? 'grid',
        },
        slots.default?.(),
      )
  },
})
export const ChoiceGroup = Object.assign(ChoiceGroupRoot, { Item: ChoiceGroupItem })
const carouselKey: InjectionKey<WritableComputedRef<number>> = Symbol('OnboardingCarousel')
export const OnboardingFeatureCarouselItem = defineComponent({
  name: 'OnboardingFeatureCarouselItem',
  slots: Object as SlotsType<{ default?: Slot<{ isActive: boolean }> }>,
  props: { index: { type: Number, required: true } },
  setup(p, { slots }) {
    const active = inject(carouselKey)!
    return () =>
      h(
        'button',
        {
          class: 'cu-choice cu-choice-feature',
          type: 'button',
          'aria-pressed': active.value === p.index,
          'data-active': active.value === p.index,
          onClick: () => (active.value = p.index),
        },
        slots.default?.({ isActive: active.value === p.index }),
      )
  },
})
export const OnboardingFeatureCarousel = Object.assign(
  defineComponent({
    name: 'OnboardingFeatureCarousel',
    slots: Object as SlotsType<{ default?: Slot<{ active: number }> }>,
    props: { value: Number, modelValue: Number, defaultValue: Number, totalItems: Number },
    emits: ['update:modelValue', 'update:value', 'valueChange'],
    setup(p, { slots, emit }) {
      const active = useControllable(
        () => p.modelValue ?? p.value,
        p.defaultValue ?? 0,
        (v) => {
          emit('update:modelValue', v)
          emit('update:value', v)
          emit('valueChange', v)
        },
      )
      provide(carouselKey, active)
      return () =>
        h(
          'div',
          {
            class: 'cu-choices',
            onKeydown: (e: KeyboardEvent) => {
              if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                e.preventDefault()
                const buttons = (e.currentTarget as HTMLElement).querySelectorAll('button')
                active.value = clamp(
                  active.value + (e.key === 'ArrowLeft' ? -1 : 1),
                  0,
                  (p.totalItems ?? buttons.length) - 1,
                )
                buttons[active.value]?.focus()
              }
            },
          },
          slots.default?.({ active: active.value }),
        )
    },
  }),
  { Item: OnboardingFeatureCarouselItem },
)
export const TipsListItem = defineComponent({
  name: 'TipsListItem',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { number: Number },
  setup(p, { slots }) {
    return () => h('li', { value: p.number }, slots.default?.())
  },
})
export const TipsList = Object.assign(
  defineComponent({
    name: 'TipsList',
    slots: Object as SlotsType<{ default?: Slot }>,
    props: { title: String },
    setup(p, { slots }) {
      return () =>
        h('div', { class: 'cu-tips' }, [
          p.title ? h('strong', p.title) : null,
          h('ol', slots.default?.()),
        ])
    },
  }),
  { Item: TipsListItem },
)
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
