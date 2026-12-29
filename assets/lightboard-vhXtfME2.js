var e=`<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useTemplateRef, watch } from 'vue'
import type { PatternCell } from '../shared/board-font'
import { buildBoardPattern } from '../shared/board-pattern'
import { useFrame, useReducedMotion } from '../shared/motion'
import { clamp, useControllable } from '../shared/model'
export interface LightBoardColors {
  background: string
  drawLine: string
  textDim: string
  textBright: string
}
const props = withDefaults(
  defineProps<{
    text: string
    gap?: number
    lightSize?: number
    rows?: number
    font?: 'default' | '7segment'
    updateInterval?: number
    colors?: Partial<LightBoardColors>
    controlledDrawState?: PatternCell
    disableDrawing?: boolean
    controlledHoverState?: boolean
    paused?: boolean
  }>(),
  {
    gap: 1,
    lightSize: 4,
    paused: undefined,
    font: 'default',
    updateInterval: 10,
    disableDrawing: true,
    controlledHoverState: undefined,
  },
)
const emit = defineEmits<{
  'update:paused': [paused: boolean]
  drawStateChange: [state: PatternCell]
  hoverStateChange: [hovered: boolean]
  'update:controlledHoverState': [value: boolean]
  'update:controlledDrawState': [value: PatternCell]
  draw: [row: number, column: number, state: PatternCell]
  textRendered: []
}>()
const canvas = useTemplateRef('canvas')
const hovering = ref(false)
const drawing = ref(false)
const cursor = ref<[number, number]>()
const reduced = useReducedMotion()
const optedIn = ref(false)
watch(reduced, () => {
  optedIn.value = false
})
const paused = useControllable(
  () => props.paused,
  false,
  (value) => emit('update:paused', value),
)
const isPaused = computed(() => paused.value || (reduced.value && !optedIn.value))
function togglePlayback() {
  const play = isPaused.value
  optedIn.value = play && reduced.value
  paused.value = !play
}
const stopped = computed(
  () =>
    isPaused.value || drawing.value || !!cursor.value || (props.controlledHoverState ?? hovering.value),
)
const rows = computed(() => {
  const fallback = /[^\\x00-\\x7F]/.test(props.text) ? 16 : 5
  return clamp(Math.round(props.rows ?? fallback) || fallback, 1, 128)
})
const led = computed(() => clamp(props.lightSize, 1, 80))
const step = computed(() => led.value + clamp(props.gap, 0, 80))
const height = computed(() => rows.value * step.value - (step.value - led.value))
const colors = computed(
  () =>
    [
      props.colors?.background ?? 'rgba(30,30,40,.3)',
      props.colors?.textDim ?? 'rgba(100,100,140,.5)',
      props.colors?.drawLine ?? 'rgba(160,160,200,.7)',
      props.colors?.textBright ?? 'rgba(220,220,255,.9)',
    ] as const,
)
const cells = shallowRef<Uint8Array[]>([])
let offset = 0,
  rest = 0,
  columns = 0,
  period = 1
const pen = ref<PatternCell>('2')
function setDrawState(state: PatternCell) {
  pen.value = state
  emit('update:controlledDrawState', state)
  emit('drawStateChange', state)
}
// Store a single tiled strip. Pointer edits are written in strip coordinates, so they scroll with the text.
function renderText() {
  const { data, start } = buildBoardPattern(
    props.text,
    rows.value,
    props.font,
    canvas.value?.ownerDocument,
  )
  cells.value = data
  period = data[0]?.length ?? 1
  offset = start
  cursor.value = undefined
  rest = 0
  return paint()
}
function reset() {
  renderText()
}
function paint() {
  const el = canvas.value
  if (!el || !columns || !el.width || !el.height || !cells.value.length) return
  const ctx = el.getContext('2d')
  if (!ctx || ctx.isContextLost?.()) return
  const size = led.value,
    s = step.value,
    palette = colors.value
  ctx.clearRect(0, 0, el.width, el.height)
  for (const [r, row] of cells.value.entries())
    for (let c = 0; c < columns; c++) {
      ctx.fillStyle = palette[row[(c + offset) % period] ?? 0] ?? palette[0]
      ctx.fillRect(c * s, r * s, size, size)
    }
  if (cursor.value) {
    const [x, y] = cursor.value
    ctx.strokeStyle = '#fff'
    ctx.lineWidth = 1
    ctx.strokeRect(x * s - 0.5, y * s - 0.5, size + 1, size + 1)
  }
  return true
}
function resize() {
  const el = canvas.value
  if (!el) return
  const pixelRatio = Math.min(3, window.devicePixelRatio || 1)
  columns = Math.ceil(el.clientWidth / step.value)
  const w = Math.round(el.clientWidth * pixelRatio)
  const h = Math.round(height.value * pixelRatio)
  if (el.width !== w) el.width = w
  if (el.height !== h) el.height = h
  el.getContext('2d')?.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
  paint()
}
let resizeObserver: ResizeObserver | undefined
let resizeFrame = 0
onMounted(() => {
  reset()
  resize()
  if (canvas.value && typeof ResizeObserver !== 'undefined') {
    // Updating the canvas backing size affects its intrinsic aspect ratio.
    // Defer the write so WebKit can finish observing the current layout.
    resizeObserver = new ResizeObserver(() => {
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(resize)
    })
    resizeObserver.observe(canvas.value)
  }
})
onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  cancelAnimationFrame(resizeFrame)
})
watch([() => props.text, () => props.font, rows], ([text], [previous]) => {
  // A content lifecycle signal, independent of animation frames, playback and drawing.
  if (renderText() && text !== previous && cells.value.some((row) => row.includes(3)))
    emit('textRendered')
})
watch([step, height], resize, { flush: 'post' })
watch(colors, paint)
useFrame(
  canvas,
  (_, dt) => {
    if (stopped.value) return
    rest += dt
    const ms = Math.max(1, props.updateInterval)
    if (rest >= ms) {
      offset = (offset + Math.floor(rest / ms)) % period
      rest %= ms
      paint()
    }
  },
  () => !stopped.value,
  () => optedIn.value,
)
function hover(v: boolean) {
  hovering.value = v
  emit('hoverStateChange', v)
  emit('update:controlledHoverState', v)
}
let pointer: number | undefined
let last: [number, number] | undefined
function ink(row: number, x: number, state = props.controlledDrawState ?? pen.value) {
  const col = (x + offset) % period
  if (!cells.value[row] || cells.value[row][col] === Number(state)) return
  cells.value[row][col] = Number(state)
  emit('draw', row, col, state)
}
function clearCursor() {
  if (!cursor.value) return
  cursor.value = undefined
  paint()
}
function keyboard(e: KeyboardEvent) {
  const activate = e.key === ' ' || e.key === 'Enter'
  if (props.disableDrawing) {
    if (activate) {
      e.preventDefault()
      if (!e.repeat) togglePlayback()
    }
    return
  }
  if (e.key === 'Escape') {
    clearCursor()
    return
  }
  if (e.metaKey || e.altKey || e.ctrlKey || !columns) return
  const arrows: Record<string, [number, number]> = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
  }
  const erase = e.key === 'Backspace' || e.key === 'Delete'
  if (!activate && !erase && !Object.hasOwn(arrows, e.key)) return
  e.preventDefault()
  const [x, y] = cursor.value ?? [0, 0],
    [dx, dy] = arrows[e.key] ?? [0, 0]
  cursor.value = [clamp(x + dx, 0, columns - 1), clamp(y + dy, 0, rows.value - 1)]
  if (activate || erase) ink(cursor.value[1], cursor.value[0], erase ? '0' : undefined)
  paint()
}
function move(e: PointerEvent) {
  if (!drawing.value || !canvas.value || props.disableDrawing || pointer !== e.pointerId) return
  const rect = canvas.value.getBoundingClientRect()
  const x = clamp(
    Math.floor(((e.clientX - rect.left) * canvas.value.clientWidth) / rect.width / step.value),
    0,
    Math.max(0, columns - 1),
  )
  const y = clamp(
    Math.floor(((e.clientY - rect.top) * height.value) / rect.height / step.value),
    0,
    rows.value - 1,
  )
  const [a, b] = last ?? [x, y],
    steps = Math.max(1, Math.abs(x - a), Math.abs(y - b))
  for (let i = 1; i <= steps; i++) {
    ink(Math.round(b + ((y - b) * i) / steps), Math.round(a + ((x - a) * i) / steps))
  }
  last = [x, y]
  paint()
}
function start(e: PointerEvent) {
  if (props.disableDrawing || e.button !== 0 || !e.isPrimary) return
  cursor.value = undefined
  pointer = e.pointerId
  canvas.value?.setPointerCapture(e.pointerId)
  drawing.value = true
  last = undefined
  move(e)
}
function end(e?: PointerEvent) {
  if (e && pointer !== e.pointerId) return
  pointer = undefined
  drawing.value = false
  last = undefined
}
watch(
  () => props.disableDrawing,
  () => {
    end()
    clearCursor()
  },
)
defineExpose({
  reset,
  setDrawState,
  togglePlayback,
  isPaused,
  getPattern: () => cells.value.map((row) => row.slice()),
})
<\/script>
<template>
  <canvas
    ref="canvas"
    class="cu-lightboard"
    :style="{
      display: 'block',
      width: '100%',
      height: height + 'px',
      cursor: disableDrawing ? 'pointer' : 'crosshair',
      touchAction: disableDrawing ? 'auto' : 'none',
    }"
    :aria-label="text || 'Lightboard'"
    :data-font="font"
    :aria-keyshortcuts="
      disableDrawing ? undefined : 'ArrowUp ArrowDown ArrowLeft ArrowRight Space Enter Delete'
    "
    :aria-pressed="disableDrawing ? isPaused : undefined"
    role="button"
    tabindex="0"
    @keydown="keyboard"
    @blur="clearCursor"
    @pointerenter="$event.pointerType !== 'touch' && hover(true)"
    @pointerleave="$event.pointerType !== 'touch' && hover(false)"
    @pointerdown="start"
    @pointermove="move"
    @lostpointercapture="end"
    @pointerup="end"
    @pointercancel="end"
    @click="disableDrawing && togglePlayback()"
    >{{ text }}</canvas
  >
</template>
`;export{e as default};