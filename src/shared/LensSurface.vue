<script setup lang="ts">
import { ref, useTemplateRef, computed, onMounted, onBeforeUnmount } from 'vue'
import { fragment as theme } from './lens0'
import { fragment as plain } from './lens1'
import type { ShaderConfig } from './lens'
import ShaderLayer from './ShaderLayer.vue'
import { shaderColor } from './shader'
import { clamp } from './model'
const p = withDefaults(
  defineProps<{ config: ShaderConfig; mode?: 'theme' | 'plain'; darkMode?: boolean }>(),
  { mode: 'plain', darkMode: undefined },
)
const host = useTemplateRef('host')
const target = ref([0, 0]),
  press = ref(false),
  dark = ref(false)
let observer: MutationObserver | undefined
onMounted(() => {
  const root = host.value
  const sync = () => {
    dark.value = !!root?.closest('.dark,[data-theme=dark],[data-cu-theme=dark]')
  }
  sync()
  observer = new MutationObserver(sync)
  for (let node: HTMLElement | null = root; node; node = node.parentElement)
    observer.observe(node, {
      attributes: true,
      attributeFilter: ['class', 'data-theme', 'data-cu-theme'],
    })
})
onBeforeUnmount(() => observer?.disconnect())
function move(e: PointerEvent) {
  if (!host.value || (!p.config.enableHover && !press.value)) return
  const r = host.value.getBoundingClientRect()
  target.value = [
    ((e.clientX - r.left) * host.value.clientWidth) / r.width,
    ((r.bottom - e.clientY) * host.value.clientHeight) / r.height,
  ]
}
const fragment = computed(
  () =>
    '#version 300 es\nprecision highp float;\nout vec4 outColor;\n#define VAR ' +
    clamp(Math.floor(p.config.variation) || 0, 0, 3) +
    '\n' +
    (p.mode === 'theme' ? theme : plain),
)
function linear(value: string) {
  return shaderColor(value)
    .slice(0, 3)
    .map((v) => (v < 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
}
const uniforms = computed(() => ({
  u_color1: linear(p.config.color1),
  u_color2: linear(p.config.color2),
  u_color3: linear(p.config.color3),
  u_color4: linear(p.config.color4),
  u_mouse: target.value,
  u_hoverStrength: press.value || p.config.enableHover ? 0.3 : 0,
  u_invertMouse: p.config.invertMouse,
  ...(p.mode === 'theme' ? { u_isDarkMode: p.darkMode ?? dark.value } : {}),
}))
const fallback = computed(
  () =>
    'radial-gradient(circle at 30% 60%,' +
    p.config.color1 +
    ',transparent 48%),radial-gradient(ellipse at 62% 45%,' +
    p.config.color3 +
    ',' +
    p.config.color2 +
    ' 26%,transparent 63%)',
)
function startPress(event: PointerEvent) {
  press.value = true
  move(event)
}
</script>
<template>
  <div
    ref="host"
    class="cu-lens"
    :style="{ width: config.width, height: config.height }"
    @pointermove="move"
    @pointerdown="startPress"
    @pointerup="press = false"
    @pointercancel="press = false"
    @pointerleave="press = false"
  >
    <ShaderLayer :fragment="fragment" :uniforms="uniforms" :fallback="fallback" />
    <slot />
  </div>
</template>
