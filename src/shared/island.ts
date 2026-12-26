import {
  type Slot,
  type SlotsType,
  defineComponent,
  reactive,
  inject,
  provide,
  onBeforeUnmount,
  onMounted,
  watch,
  type PropType,
  type InjectionKey,
} from 'vue'
import { DynamicIslandSizePresets, type SizePresets } from './presets'
import { part } from './primitive'
export * from './presets'
export const stiffness = 400
export const damping = 30
export interface IslandStep {
  size: SizePresets
  delay: number
}
interface IslandModel {
  state: {
    size: SizePresets
    previousSize?: SizePresets
    animationQueue: IslandStep[]
    isAnimating: boolean
  }
  presets: typeof DynamicIslandSizePresets
  setSize: (size: SizePresets) => void
  scheduleAnimation: (steps: IslandStep[]) => void
  cancel: () => void
}
export const BlobContext: InjectionKey<IslandModel> = Symbol('CultDynamicIsland')
export const DynamicIslandProvider = defineComponent({
  name: 'DynamicIslandProvider',
  slots: Object as SlotsType<{ default?: Slot<IslandModel> }>,
  props: {
    initialSize: { type: String as PropType<SizePresets>, default: 'default' },
    modelValue: String as PropType<SizePresets>,
    initialAnimation: Array as PropType<IslandStep[]>,
  },
  emits: ['update:modelValue', 'change', 'animationEnd'],
  setup(p, { emit, expose, slots }) {
    const state = reactive<IslandModel['state']>({
      size: p.modelValue ?? p.initialSize,
      animationQueue: [],
      isAnimating: false,
    })
    let timer: ReturnType<typeof setTimeout> | undefined
    const cancel = () => {
      clearTimeout(timer)
      state.animationQueue = []
      state.isAnimating = false
    }
    const apply = (size: SizePresets, notify = true) => {
      if (size === state.size) return
      state.previousSize = state.size
      state.size = size
      if (notify) {
        emit('update:modelValue', size)
        emit('change', size)
      }
    }
    const setSize = (size: SizePresets) => {
      cancel()
      apply(size)
    }
    function next() {
      const step = state.animationQueue.shift()
      if (!step) {
        state.isAnimating = false
        emit('animationEnd')
        return
      }
      state.isAnimating = true
      timer = setTimeout(
        () => {
          apply(step.size)
          next()
        },
        Math.max(0, step.delay),
      )
    }
    function scheduleAnimation(steps: IslandStep[]) {
      cancel()
      state.animationQueue = steps.slice()
      if (steps.length) next()
    }
    watch(
      () => p.modelValue,
      (v) => {
        if (v && v !== state.size) {
          cancel()
          apply(v, false)
        }
      },
    )
    const value = { state, presets: DynamicIslandSizePresets, setSize, scheduleAnimation, cancel }
    provide(BlobContext, value)
    expose(value)
    onMounted(() => {
      if (p.initialAnimation) scheduleAnimation(p.initialAnimation)
    })
    onBeforeUnmount(cancel)
    return () => slots.default?.(value)
  },
})
export function useDynamicIslandSize() {
  const value = inject(BlobContext)
  if (!value) throw new Error('useDynamicIslandSize requires a DynamicIslandProvider')
  return value
}
export function useScheduledAnimations(animations: IslandStep[]) {
  const { scheduleAnimation, cancel } = useDynamicIslandSize()
  const play = () => scheduleAnimation(animations)
  onMounted(play)
  onBeforeUnmount(cancel)
  return { play, cancel }
}
export const DynamicContainer = part('DynamicContainer', 'div', 'cu-island-container')
export const DynamicTitle = part('DynamicTitle', 'h3', 'cu-island-title')
export const DynamicDiv = part('DynamicDiv', 'div', 'cu-island-div')
export const DynamicDescription = part('DynamicDescription', 'p', 'cu-island-description')
