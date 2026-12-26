var e=`<script setup lang="ts">
import { useTemplateRef, watch } from 'vue'
import { defaultGradients, type GradientType } from '../shared/gradients'
import { useFrame } from '../shared/motion'
const p = withDefaults(
  defineProps<{ gradients?: GradientType[]; animationDuration?: number; className?: string }>(),
  { gradients: () => defaultGradients, animationDuration: 20 },
)
const root = useTemplateRef('root')
function gradient(g: GradientType) {
  return (
    'radial-gradient(circle at ' +
    g.centerX +
    '% ' +
    g.centerY +
    '%, ' +
    g.stops.map((stop) => stop.color + ' ' + stop.position + '%').join(', ') +
    ')'
  )
}
function paint(ms: number) {
  const phases = p.gradients.length - 1
  const duration = Math.max(1, p.animationDuration * 1000)
  const at =
    p.animationDuration > 0 ? Math.max(0, phases) * (1 - Math.abs(((ms / duration) % 2) - 1)) : 0
  if (!root.value) return
  for (const [i, node] of Array.from(root.value.children).entries()) {
    ;(node as HTMLElement).style.opacity = String(Math.max(0, 1 - Math.abs(at - i)))
  }
}
useFrame(root, paint, () => p.gradients.length > 1 && p.animationDuration > 0)
watch(
  () => p.gradients,
  () => paint(0),
  { flush: 'post' },
)
<\/script>
<template>
  <div ref="root" class="cu-overlay cu-gradient-frames" :class="className" aria-hidden="true">
    <div
      v-for="(g, i) in gradients"
      class="cu-overlay"
      :key="i"
      :style="{ background: gradient(g), opacity: i ? 0 : 1 }"
    />
  </div>
</template>
`;export{e as default};