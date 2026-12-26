var e=`<script setup lang="ts">
import {
  onBeforeUpdate,
  onUpdated,
  onBeforeUnmount,
  Text,
  useSlots,
  useTemplateRef,
  type HTMLAttributes,
} from 'vue'
import { useReducedMotion } from '../shared/motion'

const props = withDefaults(
  defineProps<{
    role?: HTMLAttributes['role']
    variant?: 'default' | 'success' | 'destructive' | 'secondary' | 'outline' | 'ghost' | 'link'
    live?: boolean
    layout?: boolean
    tabularNums?: boolean
    translucent?: boolean
    interactive?: boolean
    pressScale?: boolean
  }>(),
  { variant: 'default', layout: true, translucent: true, interactive: true, pressScale: true },
)
const slots = useSlots()
const root = useTemplateRef('root')
const reduced = useReducedMotion()
let oldWidth = 0
let transition: Animation | undefined
function numberShape() {
  if (!props.tabularNums || props.live) return
  const nodes = slots.default?.()
  if (nodes?.length !== 1 || nodes[0]?.type !== Text) return
  const text = String(nodes[0].children ?? '').trim()
  if (!text) return
  return Array.from(text).length === 1 ? 'single' : 'multi'
}
onBeforeUpdate(() => {
  const node = root.value
  if (!node) return
  oldWidth = transition ? parseFloat(getComputedStyle(node).width) : node.offsetWidth
  transition?.cancel()
  transition = undefined
})
onUpdated(() => {
  const node = root.value
  if (!node || !props.layout || reduced.value || !oldWidth || !node.animate) return
  const width = node.offsetWidth
  if (!width || Math.abs(width - oldWidth) < 1) return
  transition = node.animate([{ width: oldWidth + 'px' }, { width: width + 'px' }], {
    duration: 260,
    easing: 'cubic-bezier(.22,.84,.24,1)',
  })
})
onBeforeUnmount(() => transition?.cancel())
<\/script>
<template>
  <span
    ref="root"
    :role="role"
    class="cu-halo cu-halo-badge"
    :data-numeric="numberShape()"
    :data-variant="variant"
    :data-solid="!translucent"
    :data-interactive="interactive"
    :data-press="pressScale && interactive"
    :data-layout="layout"
    :style="{ fontVariantNumeric: tabularNums ? 'tabular-nums' : undefined }"
  >
    <i v-if="live" class="cu-live" aria-hidden="true" /><slot />
  </span>
</template>
`;export{e as default};