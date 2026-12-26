<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount, useId, watch } from 'vue'
import { Pause, Play } from '@lucide/vue'
import { useElementSize } from '@vueuse/core'
import type { Globe, COBEOptions } from 'cobe'
import { useReducedMotion, useVisible } from './motion'
import { projection, arcMidpoint, createFlatRenderer, vector, type Arc } from './globe-projection'
import { showcaseConfigs, showcaseDefaultArcs, showcaseDefaultMarkers } from './globe-presets'

export interface DefaultShowcaseGlobeProps {
  globeSize?: number
  title?: string
  orbitPhrase?: string
  hideCenterTitle?: boolean
}
const props = withDefaults(defineProps<DefaultShowcaseGlobeProps>(), {
  globeSize: 520,
  title: 'CULT PRO',
  orbitPhrase: 'Ship-ready sections · ',
})
const wrap = ref<HTMLElement | null>(null)
const surface = ref<HTMLDivElement | null>(null)
const { width } = useElementSize(surface)
const visible = useVisible(wrap)
const reduce = useReducedMotion()
const paused = ref(false)
const dragging = ref(false)
const renderer = ref<'idle' | 'webgl' | '2d'>('idle')
const orbitId = useId()
const orbitText = computed(() => props.orbitPhrase.repeat(12))
const config = showcaseConfigs.default
const locations = showcaseDefaultMarkers.map(({ id, label, location }) => ({
  id,
  label,
  arc: false,
  position: vector(location),
}))
const routes = showcaseDefaultArcs.map(({ id, label, from, to }) => ({
  id,
  label,
  arc: true,
  from,
  to,
  position: arcMidpoint(from, to, 0.8 + config.markerElevation, 0.25),
}))
const markers = locations.map((m) => m.position)
const arcs = routes.map<Arc>(({ from, position, to }) => [vector(from), position, vector(to)])
const labels = [...locations, ...routes]
const running = computed(() => visible.value && !paused.value && !reduce.value)
let gl: Globe | undefined
let draw2D: Awaited<ReturnType<typeof createFlatRenderer>>
let canvas: HTMLCanvasElement | undefined
let phi = 0,
  theta = config.theta,
  velocity = 0,
  tilt = 0
const hover = ref(false)
let dark = false,
  epoch = 0
let pointer: { id: number; x: number; y: number; t: number } | undefined
let frame = 0,
  releaseTimer = 0
let labelElements: HTMLElement[] = []
let labelBoxes: { width: number; height: number }[] = []
let lastAngle = -1

function themeOptions(): Partial<COBEOptions> {
  return dark
    ? {
        baseColor: [0.16, 0.18, 0.22],
        markerColor: [0.42, 0.86, 0.96],
        arcColor: [0.42, 0.79, 0.99],
        glowColor: [0.12, 0.16, 0.21],
        dark: 1,
        mapBrightness: 7,
        opacity: 0.96,
      }
    : {
        baseColor: config.baseColor,
        markerColor: config.markerColor,
        arcColor: config.arcColor,
        glowColor: [0.91, 0.93, 0.99],
        dark: config.dark,
        mapBrightness: config.mapBrightness,
        opacity: 0.86,
      }
}
function paint() {
  if (!surface.value || !canvas || !visible.value) return
  const project = projection(phi, theta)
  gl?.update({ phi, theta })
  draw2D?.(project, dark, markers, arcs)
  const angle = Math.round((((phi * 180) / Math.PI) % 360) + 360) % 360
  if (lastAngle !== angle) {
    surface.value.setAttribute('aria-valuenow', String(angle))
    lastAngle = angle
  }
  const occupied: { x: number; y: number; w: number; h: number }[] = []
  const size = width.value
  labelElements.forEach((el, i) => {
    const label = labels[i]
    if (!label) return
    const p = project(label.position, label.arc ? 1 : 0.8 + config.markerElevation)
    const { width: w, height: h } = labelBoxes[i] ?? { width: 0, height: 0 }
    const x = Math.max(0, Math.min(size - w, p.x * size - w / 2)),
      y = Math.max(0, p.y * size - h * 1.15)
    // City names have priority over route names as adjacent anchors converge near the rim.
    const show =
      p.visible &&
      w > 0 &&
      !occupied.some(
        (b) => x < b.x + b.w + 3 && x + w + 3 > b.x && y < b.y + b.h + 3 && y + h + 3 > b.y,
      )
    if (show) occupied.push({ x, y, w, h })
    el.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'
    el.style.opacity = show ? '1' : '0'
  })
}
function resize() {
  if (!canvas || width.value < 1) return
  const size = Math.round(width.value)
  labelBoxes = labelElements.map((el) => ({ width: el.offsetWidth, height: el.offsetHeight }))
  if (gl) gl.update({ width: size, height: size })
  else canvas.width = canvas.height = Math.ceil(size * Math.min(window.devicePixelRatio || 1, 2))
  paint()
}
function dispose() {
  epoch++
  canvas?.removeEventListener('webglcontextlost', lost)
  gl?.destroy()
  gl = undefined
  draw2D = undefined
  canvas = undefined
  // COBE wraps the canvas. Own just this empty mount point, never Vue's children.
  surface.value?.replaceChildren()
  renderer.value = 'idle'
}
function lost(event: Event) {
  event.preventDefault()
  dispose()
  void mount(true)
}
async function mount(force2D = false) {
  const host = surface.value
  if (!host || canvas || !visible.value || width.value < 1) return
  const ticket = ++epoch
  let target = document.createElement('canvas')
  target.setAttribute('aria-hidden', 'true')
  canvas = target
  host.replaceChildren(target)
  if (!force2D) {
    try {
      const { default: createGlobe } = await import('cobe')
      if (ticket !== epoch) return
      const size = Math.round(width.value)
      const options: COBEOptions = {
        width: size,
        height: size,
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, size < 400 ? 1.8 : 2),
        phi,
        theta,
        dark: config.dark,
        diffuse: 1.5,
        mapSamples: 16000,
        mapBrightness: config.mapBrightness,
        baseColor: config.baseColor,
        markerColor: config.markerColor,
        glowColor: [0.96, 0.97, 1],
        markers: showcaseDefaultMarkers.map((m) => ({ location: m.location, size: config.markerSize })),
        arcs: showcaseDefaultArcs.map(({ from, to }) => ({ from, to })),
        arcColor: config.arcColor,
        arcWidth: 0.5,
        arcHeight: 0.25,
        markerElevation: config.markerElevation,
        ...themeOptions(),
      }
      gl = createGlobe(target, options)
      if (target.parentElement !== host) {
        target.addEventListener('webglcontextlost', lost)
        renderer.value = 'webgl'
        resize()
        return
      }
    } catch {
      // A disabled GPU, context limits or an unsupported shader may leave an unusable canvas.
    }
  }
  if (ticket !== epoch) return
  gl?.destroy()
  gl = undefined
  target = document.createElement('canvas')
  target.setAttribute('aria-hidden', 'true')
  canvas = target
  host.replaceChildren(target)
  const fallback = await createFlatRenderer(target)
  if (ticket !== epoch) return
  draw2D = fallback
  renderer.value = '2d'
  resize()
}
let observer: MutationObserver | undefined
function syncTheme() {
  dark = !!wrap.value?.closest('.dark,[data-theme="dark"],[data-cu-theme="dark"]')
  gl?.update(themeOptions())
  paint()
}
onMounted(() => {
  labelElements = Array.from(wrap.value?.querySelectorAll<HTMLElement>('.cu-planet-tag') ?? [])
  syncTheme()
  observer = new MutationObserver(syncTheme)
  for (let node: HTMLElement | null = wrap.value; node; node = node.parentElement) {
    observer.observe(node, {
      attributes: true,
      attributeFilter: ['class', 'data-theme', 'data-cu-theme'],
    })
  }
  watch(
    [visible, width],
    ([show, size]) => {
      window.clearTimeout(releaseTimer)
      if (show && size > 0) {
        if (canvas) resize()
        else void mount()
      } else if (canvas) releaseTimer = window.setTimeout(dispose, 1500)
    },
    { immediate: true },
  )
  watch(
    running,
    (play, _, cleanup) => {
      if (!play) {
        velocity = tilt = 0
        paint()
        return
      }
      let previous = 0
      function tick(t: number) {
        const dt = previous ? Math.min(t - previous, 60) / 16.667 : 0
        previous = t
        if (!pointer) {
          phi += (0.003 * (hover.value ? 0.8 : 1) + velocity) * dt
          theta = Math.max(-0.45, Math.min(0.65, theta + tilt * dt))
          velocity *= 0.95 ** dt
          tilt *= 0.95 ** dt
          paint()
        }
        frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
      cleanup(() => cancelAnimationFrame(frame))
    },
    { immediate: true },
  )
})
onBeforeUnmount(() => {
  observer?.disconnect()
  window.clearTimeout(releaseTimer)
  cancelAnimationFrame(frame)
  dispose()
})

function grab(e: PointerEvent) {
  if (pointer || e.button !== 0 || !e.isPrimary) return
  surface.value?.setPointerCapture?.(e.pointerId)
  pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp }
  velocity = tilt = 0
  dragging.value = true
}
function move(e: PointerEvent) {
  if (pointer?.id !== e.pointerId) return
  const dx = (e.clientX - pointer.x) / Math.max(120, width.value * 0.6)
  const dy = (e.clientY - pointer.y) / Math.max(350, width.value * 2)
  const scale = 16 / Math.max(e.timeStamp - pointer.t, 8)
  velocity = Math.max(-0.13, Math.min(0.13, dx * scale))
  tilt = Math.max(-0.04, Math.min(0.04, dy * scale))
  phi += dx
  theta = Math.max(-0.45, Math.min(0.65, theta + dy))
  pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp }
  paint()
}
function release(e: PointerEvent) {
  if (pointer?.id !== e.pointerId) return
  if (!running.value || e.timeStamp - pointer.t > 90 || e.type === 'pointercancel') velocity = tilt = 0
  pointer = undefined
  dragging.value = false
}
function key(e: KeyboardEvent) {
  switch (e.key) {
    case 'ArrowRight':
      phi += Math.PI / 18
      break
    case 'ArrowLeft':
      phi -= Math.PI / 18
      break
    case 'ArrowUp':
      theta = Math.min(0.65, theta + 0.09)
      break
    case 'ArrowDown':
      theta = Math.max(-0.45, theta - 0.09)
      break
    case 'Home':
      phi = 0
      theta = config.theta
      break
    case 'End':
      phi = (Math.PI * 359) / 180
      break
    case ' ':
      paused.value = !paused.value
      break
    default:
      return
  }
  e.preventDefault()
  velocity = tilt = 0
  paint()
}
</script>
<template>
  <div
    ref="wrap"
    class="cu-planet"
    data-slot="default-showcase-globe"
    :data-renderer="renderer"
    :style="{ maxWidth: globeSize + 'px' }"
  >
    <svg
      class="cu-planet-orbit"
      viewBox="0 0 300 300"
      aria-hidden="true"
      :style="{ animationPlayState: running ? 'running' : 'paused' }"
    >
      <defs>
        <path :id="orbitId" d="M 150,150 m -137,0 a 137,137 0 1,0 274,0 a 137,137 0 1,0 -274,0" />
      </defs>
      <text>
        <textPath :href="'#' + orbitId">{{ orbitText }}</textPath>
      </text>
    </svg>
    <div
      ref="surface"
      class="cu-planet-space"
      :class="{ 'is-grabbed': dragging }"
      role="slider"
      aria-label="Rotate globe"
      aria-valuemin="0"
      aria-valuemax="359"
      aria-valuenow="0"
      tabindex="0"
      @pointerdown="grab"
      @pointermove="move"
      @pointerup="release"
      @pointercancel="release"
      @lostpointercapture="release"
      @pointerenter="hover = true"
      @pointerleave="hover = false"
      @keydown="key"
    />
    <div v-if="!hideCenterTitle" class="cu-planet-title">{{ title }}</div>
    <span
      v-for="label in labels"
      :key="label.id"
      class="cu-planet-tag"
      :class="{ 'is-arc': label.arc }"
      aria-hidden="true"
      >{{ label.label }}</span
    >
    <button
      v-if="!reduce"
      class="cu-icon-btn"
      type="button"
      :aria-label="paused ? 'Resume rotation' : 'Pause rotation'"
      @click="paused = !paused"
    >
      <component :is="paused ? Play : Pause" :size="14" />
    </button>
  </div>
</template>
