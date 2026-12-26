<script setup lang="ts">
import { onBeforeUnmount, ref, watch, useTemplateRef } from 'vue'
import { ShaderMount, getShaderNoiseTexture, type ShaderMountUniforms } from '@paper-design/shaders'
import { useReducedMotion, useVisible } from './motion'
const p = withDefaults(
  defineProps<{
    fragment: string
    uniforms: ShaderMountUniforms
    speed?: number
    frame?: number
    fallback?: string
    maxPixels?: number
    minPixelRatio?: number
    paused?: boolean
  }>(),
  { speed: 1, frame: 0, maxPixels: 1500000 },
)
const root = useTemplateRef('host')
const live = useVisible(root),
  reduce = useReducedMotion()
const ready = ref(false)
const emit = defineEmits<{ ready: []; fallback: [reason: unknown] }>()
let mount: ShaderMount | undefined, release: ReturnType<typeof setTimeout> | undefined
let revision = 0
function dispose() {
  revision++
  clearTimeout(release)
  mount?.dispose()
  mount = undefined
  ready.value = false
}
function restart() {
  dispose()
  if (live.value) void create()
}
function sync() {
  mount?.setSpeed(!live.value || reduce.value || p.paused ? 0 : p.speed)
}
async function create() {
  const el = root.value
  if (!el || mount) return
  const id = ++revision
  try {
    if (typeof WebGL2RenderingContext === 'undefined') throw new Error('WebGL 2 unavailable')
    const u = { ...p.uniforms }
    if (p.fragment.includes('u_noiseTexture') && !u.u_noiseTexture)
      u.u_noiseTexture = getShaderNoiseTexture()
    const images = Object.values(u).filter(
      (val): val is HTMLImageElement => val instanceof HTMLImageElement,
    )
    await Promise.all(images.filter((img) => !img.complete).map((img) => img.decode()))
    if (id !== revision || !live.value || root.value !== el) return
    mount = new ShaderMount(el, p.fragment, u, undefined, 0, p.frame, p.minPixelRatio ?? 1, p.maxPixels)
    ready.value = true
    sync()
    emit('ready')
  } catch (reason) {
    if (id === revision) {
      dispose()
      emit('fallback', reason)
    }
  }
}
watch(live, (v) => {
  clearTimeout(release)
  if (v) {
    if (!mount) void create()
    else sync()
  } else {
    sync()
    release = setTimeout(dispose, 1500)
  }
})
watch([reduce, () => p.speed, () => p.paused], sync)
watch([() => p.fragment, () => p.frame, () => p.maxPixels, () => p.minPixelRatio], restart)
watch(
  () => p.uniforms,
  (u) => {
    if (!mount) return
    try {
      mount.setUniforms({ ...u })
    } catch {
      restart()
    }
  },
  { deep: true },
)
onBeforeUnmount(dispose)
</script>
<template>
  <div
    ref="host"
    aria-hidden="true"
    class="cu-shader"
    :style="{ background: ready ? undefined : fallback }"
    :data-shader="ready ? 'webgl' : 'fallback'"
  />
</template>
