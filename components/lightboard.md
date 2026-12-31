# LightBoard · Cult UI Vue

Type your local station name, then try 08:45. The demo switches to seven-segment digits automatically.

## Why does 08:45 look different in my app?

For a fixed time, install lightboard.json and pass text="08:45" and font="7segment". Update text in your app for a live clock. The demo selects the font in its digital computed property. Choose Include demo (lightboard-demo.json) to get that logic, the input, pencil and playback controls.

```vue
<LightBoard text="08:45" font="7segment" />
```

## Can LightBoard drive a physical LED sign?

LightBoard draws an LED matrix on a web canvas. It has no hardware interface. For a plain scrolling announcement, a CSS animation may be enough.

## Is this an official port? Can I use @cult-ui-vue directly?

Cult UI Vue is an independent Vue 3 port of Cult UI. Configure the @cult-ui-vue registry in components.json before using the namespace, or install by URL without that step.

[Live example](https://hangmine.github.io/cult-ui-vue/components/lightboard/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/lightboard.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/lightboard-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/lightboard.json
```

`src/cult-ui/items/lightboard.ts`

Vite · `src/App.vue`

```ts
import { LightBoard } from './cult-ui/items/lightboard'
```

```vue
<script setup lang="ts">
import { LightBoard } from './cult-ui/items/lightboard'
</script>

<template>
  <LightBoard
    text="HELLO VUE"
    :rows="8"
    :update-interval="82"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { LightBoard } from '~~/src/cult-ui/items/lightboard'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/lightboard`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { LightBoard } from 'cult-ui-vue/lightboard'
import 'cult-ui-vue/styles/lightboard.css'
```

```vue
<script setup lang="ts">
import { LightBoard } from 'cult-ui-vue/lightboard'
import 'cult-ui-vue/styles/lightboard.css'
</script>

<template>
  <LightBoard
    text="HELLO VUE"
    :rows="8"
    :update-interval="82"
  />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/lightboard-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./lightboard-demo.json
```

`src/cult-ui/examples/lightboard.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import LightBoardDemo from './cult-ui/examples/lightboard.vue'
</script>

<template>
  <LightBoardDemo language="en" />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import LightBoardDemo from '~~/src/cult-ui/examples/lightboard.vue'
</script>

<template>
  <LightBoardDemo language="en" />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `LightBoard`
- `text: string` (required)
- `gap?: number`
- `lightSize?: number`
- `rows?: number`
- `font?: "default" | "7segment"`
- `updateInterval?: number`
- `colors?: Partial<LightBoardColors>`
- `controlledDrawState?: PatternCell`
- `disableDrawing?: boolean`
- `controlledHoverState?: boolean`
- `paused?: boolean`
- `@update:paused (paused: boolean) => void`
- `@drawStateChange (state: PatternCell) => void`
- `@hoverStateChange (hovered: boolean) => void`
- `@update:controlledHoverState (value: boolean) => void`
- `@update:controlledDrawState (value: PatternCell) => void`
- `@draw (row: number, column: number, state: PatternCell) => void`
- `@textRendered () => void`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { LightBoard } from './cult-ui/items/lightboard'
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue'
import { useMediaQuery, useResizeObserver } from '@vueuse/core'
import { Play, Pause, Pencil, RotateCcw } from '@lucide/vue'

const props = defineProps<{ compact?: boolean; language?: 'zh' | 'en' }>()
const emit = defineEmits<{ textRendered: [] }>()
const narrow = useMediaQuery('(max-width: 670px)')
const width = ref(0)
// Use the same initial markup for SSR and hydration, then adapt to the measured board.
const mobile = computed(() => narrow.value && width.value > 0)
const cover = computed(() => mobile.value && props.compact)
const chinese = computed(() => props.language === 'zh')
const presets = computed(
  () =>
    [
      { label: chinese.value ? '中文' : 'Chinese', text: '你好 VUE' },
      { label: chinese.value ? '英文' : 'English', text: 'CULT UI' },
      { label: chinese.value ? '数字' : 'Digits', text: '08:45' },
    ] as const,
)
const greeting = 'HELLO VUE'
const text = ref(props.compact ? 'CULT UI   VUE 3' : greeting)
const paused = ref(!props.compact)
const drawing = ref(false)
const pristine = ref(true)
watch(
  [text, paused, drawing],
  () => {
    pristine.value = false
  },
  { once: true },
)
const board = useTemplateRef<InstanceType<typeof LightBoard>>('board')
const display = useTemplateRef<HTMLDivElement>('display')
onMounted(() => {
  width.value = display.value?.clientWidth ?? 0
})
let frame = 0
// The pitch also changes the canvas height. Resize it outside the observer callback.
useResizeObserver(display, ([entry]) => {
  if (!entry) return
  const nextWidth = entry.contentRect.width
  cancelAnimationFrame(frame)
  if (nextWidth !== width.value) frame = requestAnimationFrame(() => (width.value = nextWidth))
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
const detailed = computed(() => !cover.value && /[^\x00-\x7f]/.test(text.value))
const digital = computed(() => !cover.value && /^[\d:.\s-]+$/.test(text.value))
const welcome = computed(() => !props.compact && text.value === greeting)
const holding = computed(() => board.value?.isPaused ?? paused.value)

// Fit the starting messages and leave room to draw. Longer text scrolls.
const pitch = computed(() => {
  if (cover.value || welcome.value) return (width.value || 360) / 55
  if (detailed.value) return Math.min(4.5, width.value / 109)
  if (digital.value)
    return Math.max(5.5, Math.min(12, width.value / Math.max(26, 4 * text.value.length)))
  // The default font uses a three-space word break. Fit short station names
  // while the preview is paused, but keep the dots readable for long messages.
  const words = text.value.trim().split(/\s+/)
  const columns = words.join('').length * 5 + (words.length - 1) * 15
  return Math.min(8, width.value / Math.max(47, Math.min(columns, 80)))
})
function selectPreset(message: string) {
  drawing.value = false
  if (text.value === message) board.value?.reset()
  else text.value = message
}
</script>
<template>
  <div class="cu-board-example">
    <div class="cu-board-demo" :class="{ 'cu-board-cover': cover }">
      <div class="cu-board-status">
        <span><i></i>MATRIX / 01</span
        ><span>{{
          drawing ? 'DRAW' : holding ? (pristine && welcome ? 'READY' : 'PAUSED') : 'LIVE'
        }}</span>
      </div>
      <div ref="display" class="cu-board-display">
        <LightBoard
          ref="board"
          :text="cover ? greeting : text"
          :font="digital ? '7segment' : 'default'"
          :light-size="mobile || welcome ? pitch * 0.77 : detailed ? 2 : 5"
          :gap="mobile || welcome ? pitch * 0.23 : detailed ? 0.5 : 1.5"
          :rows="detailed ? 16 : 8"
          :update-interval="82"
          :paused="cover || paused || drawing"
          @update:paused="paused = $event"
          @text-rendered="emit('textRendered')"
          :disable-drawing="!drawing"
          :colors="{ textBright: '#48ffaf', drawLine: '#ffe37c', background: '#142b26' }"
        />
        <!-- Leave the canvas unobstructed for playback and freehand drawing. -->
        <svg
          v-if="cover || (welcome && pristine && holding && !drawing)"
          aria-hidden="true"
          class="cu-board-heart"
          viewBox="0 0 55 7.77"
        >
          <g fill="#ffe37c" transform="translate(28 1)">
            <g
              v-for="(line, y) in ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000']"
              :key="y"
            >
              <template v-for="(cell, x) in line" :key="x">
                <rect v-if="cell === '1'" :x="x" :y="y" width=".77" height=".77" />
              </template>
            </g>
          </g>
        </svg>
      </div>
      <div v-if="!cover" class="cu-board-tools">
        <label class="cu-board-field">
          <span>{{ chinese ? '灯牌文字' : 'Message' }}</span>
          <input
            v-model="text"
            maxlength="60"
            :placeholder="chinese ? '站名或 08:45' : 'Station name'"
          />
        </label>
        <button
          type="button"
          @click="drawing = !drawing"
          :aria-pressed="drawing"
          :aria-label="chinese ? '绘画' : 'Draw'"
          :title="chinese ? '绘画' : 'Draw'"
        >
          <Pencil :size="16" />
        </button>
        <button
          type="button"
          v-if="drawing"
          @click="board?.reset()"
          :aria-label="chinese ? '重置' : 'Reset'"
        >
          <RotateCcw :size="16" />
        </button>
        <button
          type="button"
          v-else
          @click="board?.togglePlayback()"
          :aria-label="holding ? (chinese ? '播放' : 'Play') : chinese ? '暂停' : 'Pause'"
        >
          <Play v-if="holding" :size="16" /><Pause v-else :size="16" />
        </button>
      </div>
    </div>
    <div
      v-if="mobile && !compact"
      class="cu-board-presets"
      role="group"
      :aria-label="chinese ? '灯牌预设' : 'Message presets'"
    >
      <button
        v-for="entry in presets"
        :key="entry.text"
        type="button"
        :aria-pressed="text === entry.text && !drawing"
        @click="selectPreset(entry.text)"
      >
        {{ entry.label }}
      </button>
    </div>
  </div>
</template>
<style scoped>
.cu-board-example {
  width: min(100%, 520px);
}
.cu-board-demo {
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  padding: 17px;
  background: linear-gradient(145deg, #191f20, #090d0d);
  border-radius: 20px;
  box-shadow:
    0 8px 24px #08141430,
    inset 0 1px 1px #fff3;
  color: #91a69f;
}
.cu-board-status,
.cu-board-tools {
  display: flex;
  gap: 6px;
  align-items: center;
  justify-content: space-between;
  font:
    11px var(--font-mono, ui-monospace),
    monospace;
  letter-spacing: 0.09em;
}
.cu-board-display {
  position: relative;
  margin: 19px 0;
}
.cu-board-demo i {
  display: inline-block;
  width: 6px;
  height: 6px;
  background: #45ffbe;
  box-shadow: 0 0 8px #45ffbe;
  border-radius: 100%;
  margin-right: 8px;
}
.cu-board-demo :is(button, input) {
  box-sizing: border-box;
  border-radius: 9px;
  background: #ffffff0d;
  box-shadow: inset 0 0 0 1px #fff1;
  color: #e3f4ee;
  height: 33px;
  border: 0;
}
.cu-board-field {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
  color: #c7dad4;
  font:
    500 12px system-ui,
    sans-serif;
  white-space: nowrap;
  letter-spacing: normal;
}
.cu-board-demo input {
  flex: 1;
  width: 0;
  min-width: 0;
  padding: 0 10px;
  font:
    13px var(--font-mono, ui-monospace),
    monospace;
}
.cu-board-demo input::placeholder {
  color: #a5b7b0;
  opacity: 1;
}
.cu-board-demo :is(button, input):focus-visible {
  outline: 2px solid #48ffaf;
  outline-offset: 2px;
}
.cu-board-demo button {
  display: grid;
  place-items: center;
  width: 33px;
  cursor: pointer;
}
.cu-board-demo button:is(:hover, [aria-pressed='true']) {
  color: #8cffc6;
  background: #224134;
}
@container (max-width: 262px) {
  .cu-board-tools {
    align-items: end;
  }
  .cu-board-field {
    display: grid;
    gap: 5px;
  }
  .cu-board-field input {
    width: 100%;
  }
}
.cu-board-presets {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 14px;
}
.cu-board-presets button {
  position: relative;
  border-radius: 99px;
  border: 1px solid var(--line-dark, var(--border, #d4dbd8));
  background: var(--surface, var(--card, white));
  color: var(--lab-muted, var(--card-foreground, #46544f));
  min-height: 36px;
  font-size: 13px;
  padding: 0 clamp(12px, 4.6vw, 20px);
  cursor: pointer;
}
.cu-board-presets button::after {
  content: '';
  position: absolute;
  inset: -5px -2px;
}
.cu-board-presets button[aria-pressed='true'] {
  color: var(--lab-accent, var(--accent-foreground, #06644a));
  background: var(--active, var(--accent, #ddf8ea));
  border-color: color-mix(in srgb, var(--mint, #12bc83) 45%, transparent);
}
.cu-board-heart {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
@media (max-width: 670px) {
  .cu-board-demo {
    padding: 15px;
    border-radius: 18px;
    color: #a1b5af;
    border: 1px solid #68968742;
  }
  .cu-board-status {
    font: 500 10px var(--font-mono, monospace);
  }
  .cu-board-display {
    margin: 22px 0;
  }
  .cu-board-tools input {
    height: 42px;
    font-family: 'Geist Variable', system-ui, sans-serif;
    font-size: 16px;
  }
  .cu-board-tools button {
    width: 42px;
    height: 42px;
  }
  .cu-board-cover {
    padding: 25px 17px 12px;
    border: none;
  }
  .cu-board-cover .cu-board-status {
    font-size: 14px;
  }
  .cu-board-cover .cu-board-display {
    margin: 25px 0 21px;
  }
}
</style>
```

## Component source · `lightboard.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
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
  const fallback = /[^\x00-\x7F]/.test(props.text) ? 16 : 5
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
</script>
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
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
