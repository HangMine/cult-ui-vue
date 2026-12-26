var e=`<script lang="ts">
export * from '../shared/timer'
<\/script>
<script setup lang="ts">
import { TimerRoot, TimerDisplay, TimerIcon, useTimer, type TimerFormat } from '../shared/timer'
const props = withDefaults(
  defineProps<{
    loading?: boolean
    resetOnLoadingChange?: boolean
    format?: TimerFormat
    variant?: 'default' | 'ghost' | 'outline' | 'destructive'
    size?: 'sm' | 'md' | 'lg'
    label?: string
  }>(),
  { loading: false, resetOnLoadingChange: true },
)
const emit = defineEmits<{ tick: [seconds: number, milliseconds: number] }>()
const api = useTimer({
  loading: () => props.loading,
  format: () => props.format,
  resetOnLoadingChange: () => props.resetOnLoadingChange,
  onTick: (s, m) => emit('tick', s, m),
})
const { formattedTime, isRunning } = api
defineExpose(api)
<\/script>
<template>
  <TimerRoot :variant="variant" :size="size" :loading="isRunning">
    <slot v-bind="api">
      <slot name="icon"><TimerIcon :loading="isRunning" :size="size" /></slot>
      <TimerDisplay :label="label" :time="formattedTime.display" :size="size" />
    </slot>
  </TimerRoot>
</template>
`;export{e as default};