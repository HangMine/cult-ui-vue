var e=`<script setup lang="ts">
import { useTemplateRef, onMounted, onBeforeUnmount } from 'vue'
import { useCanvasFrame } from '../shared/canvas'
import { clamp } from '../shared/model'
import type { FractalGridProps } from '../shared/fractal'
import GradientAnimation from './bg-animated-gradient.vue'
const p = withDefaults(defineProps<FractalGridProps>(), {
  dotSize: 4,
  dotSpacing: 20,
  dotOpacity: 0.3,
  gradientAnimationDuration: 20,
  waveIntensity: 30,
  waveRadius: 200,
  dotColor: 'rgba(100,100,255,1)',
  glowColor: 'rgba(100,100,255,1)',
  enableNoise: true,
  noiseOpacity: 0.03,
  enableMouseGlow: true,
  initialPerformance: 'medium',
  enableGradient: false,
  mouseTrackingStiffness: 115,
  mouseTrackingDamping: 22,
})
const canvas = useTemplateRef('canvas'),
  root = useTemplateRef('root'),
  glow = useTemplateRef('glow')
const target = { x: 0.5, y: 0.5 },
  cursor = { x: 0.5, y: 0.5, vx: 0, vy: 0 }
function track(e: PointerEvent) {
  const box = root.value?.getBoundingClientRect()
  if (box && box.width && box.height) {
    target.x = clamp((e.clientX - box.left) / box.width, 0, 1)
    target.y = clamp((e.clientY - box.top) / box.height, 0, 1)
  }
}
let parent: HTMLElement | null | undefined
onMounted(() => {
  parent = root.value?.parentElement
  parent?.addEventListener('pointermove', track, { passive: true })
})
onBeforeUnmount(() => parent?.removeEventListener('pointermove', track))
let skip = 1,
  avg = 16,
  frames = 0
useCanvasFrame(canvas, ({ ctx, width, height, time, delta }) => {
  if (delta > 0) avg = avg * 0.92 + delta * 0.08
  if (frames++ % 100 === 0) skip = p.initialPerformance === 'low' || avg > 40 ? 2 : 1
  const dt = Math.min(0.03, delta * 0.001)
  const stiffness = clamp(p.mouseTrackingStiffness, 1, 900),
    damping = Math.max(0, 1 - p.mouseTrackingDamping * dt)
  cursor.vx = cursor.vx * damping + (target.x - cursor.x) * stiffness * dt
  cursor.vy = cursor.vy * damping + (target.y - cursor.y) * stiffness * dt
  cursor.x += cursor.vx * dt
  cursor.y += cursor.vy * dt
  const cx = cursor.x * width,
    cy = cursor.y * height
  if (glow.value)
    glow.value.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0) translate(-50%,-50%)'
  const spacing = Math.max(3, p.dotSpacing, Math.sqrt((width * height) / 36000)) * skip
  const radius = Math.max(0.1, p.dotSize * 0.5)
  for (let x = 0; x <= width; x += spacing) {
    for (let y = 0; y <= height; y += spacing) {
      const dx = x - cx,
        dy = y - cy,
        d = Math.hypot(dx, dy)
      const strength = d < p.waveRadius ? (1 - d / p.waveRadius) ** 2 : 0
      const offset = Math.sin(d * 0.05 - time * 0.005) * p.waveIntensity * strength
      const px = x + (dx / (d || 1)) * offset,
        py = y + (dy / (d || 1)) * offset
      ctx.fillStyle = strength > 0 ? p.glowColor : p.dotColor
      ctx.globalAlpha = clamp(p.dotOpacity * (1 + strength), 0, 1)
      ctx.beginPath()
      ctx.arc(px, py, radius, 0, Math.PI * 2)
      ctx.fill()
    }
  }
})
<\/script>
<template>
  <div ref="root" class="cu-overlay cu-dot-grid" :class="className" aria-hidden="true">
    <GradientAnimation
      v-if="enableGradient"
      :gradients="gradients"
      :animation-duration="gradientAnimationDuration"
    />
    <div v-if="enableNoise" class="cu-overlay cu-dot-noise" :style="{ opacity: noiseOpacity }" />
    <div
      v-if="enableMouseGlow"
      ref="glow"
      class="cu-dot-glow"
      :style="{
        width: waveRadius * 2 + 'px',
        background: 'radial-gradient(circle,' + glowColor + ',transparent 70%)',
      }"
    />
    <canvas class="cu-artboard" ref="canvas" />
  </div>
</template>
`;export{e as default};