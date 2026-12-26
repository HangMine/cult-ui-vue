var e=`<script setup lang="ts">
import { Primitive as Base } from 'reka-ui'
import { withNativeAttrs } from '../shared/native-attrs'
const Primitive = withNativeAttrs('button', Base)
withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'accent' | 'destructive' | 'minimal' | 'icon'
    size?: 'default' | 'sm' | 'lg' | 'icon'
    asChild?: boolean
  }>(),
  { variant: 'primary', size: 'default' },
)
const emit = defineEmits<{ click: [event: MouseEvent] }>()
<\/script>
<template>
  <Primitive
    @click="emit('click', $event)"
    class="cu-press cu-texture-btn"
    :type="asChild ? undefined : 'button'"
    :as-child="asChild"
    as="button"
    :data-variant="variant"
    :data-size="size"
    ><slot
  /></Primitive>
</template>
`;export{e as default};