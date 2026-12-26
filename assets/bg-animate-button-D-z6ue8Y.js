var e=`<script setup lang="ts">
import { Primitive as Base } from 'reka-ui'
import { withNativeAttrs } from '../shared/native-attrs'
const Primitive = withNativeAttrs('button', Base)
const radii = {
  full: '999px',
  xl: '12px',
  '2xl': '16px',
  '3xl': '24px',
  sm: '6px',
  xs: '3px',
  base: '8px',
}
withDefaults(
  defineProps<{
    variant?: 'primary' | 'success' | 'secondary' | 'destructive' | 'ghost'
    size?: 'sm' | 'lg' | 'default'
    shadow?: 'flat' | 'soft' | 'base' | 'deep' | 'deeper'
    rounded?: keyof typeof radii
    asChild?: boolean
    showBackground?: boolean
    animation?: 'spin' | 'pulse' | 'spin-slow' | 'spin-fast'
    gradient?: 'sunrise' | 'ocean' | 'candy' | 'default' | 'forest' | 'sunset' | 'nebula'
  }>(),
  { size: 'default', variant: 'primary', shadow: 'soft', rounded: 'full', animation: 'spin' },
)
const emit = defineEmits<{ click: [event: MouseEvent] }>()
<\/script>
<template>
  <Primitive
    @click="emit('click', $event)"
    as="button"
    :type="asChild ? undefined : 'button'"
    :as-child="asChild"
    class="cu-press cu-bg-btn"
    :data-variant="variant"
    :data-size="size"
    :data-shadow="shadow"
    :data-anim="animation"
    :data-gradient="gradient || (showBackground ? 'forest' : undefined)"
    :style="{ borderRadius: radii[rounded] }"
    ><slot>Button</slot></Primitive
  >
</template>
`;export{e as default};