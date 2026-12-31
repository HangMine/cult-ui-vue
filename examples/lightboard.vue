<script setup lang="ts">
import { LightBoard } from 'cult-ui-vue'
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
