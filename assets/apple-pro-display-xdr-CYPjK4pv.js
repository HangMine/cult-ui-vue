var e=`<script lang="ts">
export type StudioScreenMode = 'grading' | 'wallpaper' | 'photo' | 'gradient'
<\/script>
<script setup lang="ts">
import { ref, useId, onBeforeUnmount, watch, useSlots, type Component } from 'vue'
import wallpaper from '../assets/glass-ridge.webp'
import { makeDockIcons } from '../shared/studioIcons'
import { useReducedMotion } from '../shared/motion'
const p = withDefaults(
  defineProps<{ initialMode?: StudioScreenMode; screenContent?: Component; className?: string }>(),
  { initialMode: 'wallpaper' },
)
const emit = defineEmits<{ modeChange: [mode: StudioScreenMode]; app: [name: string] }>()
const modes = ['grading', 'wallpaper', 'photo', 'gradient'] as const
const tints = ['#3680c2', '#43d4ac', '#e4a05a', '#ec4b56']
const mode = ref(p.initialMode),
  led = ref(false),
  dock = ref<number | null>(null),
  slots = useSlots()
const reduced = useReducedMotion()
const icons = makeDockIcons(useId())
let off: ReturnType<typeof setTimeout>
function pulse() {
  led.value = true
  clearTimeout(off)
  off = setTimeout(() => (led.value = false), 700)
}
onBeforeUnmount(() => clearTimeout(off))
watch(
  () => p.initialMode,
  (value) => (mode.value = value),
)
function cycle() {
  if (slots.default || slots.screenContent || p.screenContent) return
  mode.value = modes[(modes.indexOf(mode.value) + 1) % modes.length]
  emit('modeChange', mode.value)
}
function magnify(i: number) {
  return !reduced.value && dock.value !== null
    ? 1 + 0.44 * Math.exp(-((dock.value - i) ** 2) / 1.75)
    : 1
}
defineExpose({ cycle, mode })
<\/script>
<template>
  <div
    class="cu-studio"
    :class="className"
    role="group"
    aria-label="Studio display"
    :style="{ '--glow': tints[modes.indexOf(mode)] }"
  >
    <div class="cu-studio-frame">
      <div class="cu-studio-glass">
        <div class="cu-studio-camera" :data-led="led" @pointerenter="pulse"><i /></div>
        <div class="cu-studio-screen" :data-mode="mode">
          <slot name="screenContent"
            ><slot>
              <component v-if="screenContent" :is="screenContent" />
              <template v-else>
                <Transition name="cu-screen-switch">
                  <div class="cu-studio-view" :key="mode">
                    <img v-if="mode === 'wallpaper'" :src="wallpaper" alt="" draggable="false" />
                    <div v-else-if="mode === 'gradient'" class="cu-studio-gradient" />
                    <div v-else-if="mode === 'photo'" class="cu-studio-photo">
                      <header>Library <span>All Photos</span><span>Adjust</span></header>
                      <aside><i v-for="n in 7" :key="n" :style="{ width: 35 + n * 6 + '%' }" /></aside>
                      <img :src="wallpaper" alt="" />
                      <aside>
                        <span>Light</span
                        ><i
                          v-for="n in 9"
                          :key="n"
                          :style="{ width: 54 + Math.sin(n * 5) * 29 + '%' }"
                        /><span>Color</span>
                      </aside>
                    </div>
                    <div v-else class="cu-studio-grading">
                      <header>
                        <span
                          v-for="s in ['File', 'Edit', 'Trim', 'Color', 'Audio', 'Deliver']"
                          :key="s"
                          >{{ s }}</span><b>5K</b>
                      </header>
                      <div class="cu-studio-canvas">
                        <img :src="wallpaper" alt="" />
                        <div><i v-for="n in 3" :key="n" /></div>
                      </div>
                      <div class="cu-studio-timeline">
                        <span
                          v-for="i in 36"
                          :key="i"
                          :style="{
                            flexGrow: 1 + (i % 4),
                            background: 'hsl(' + (184 + (i % 7) * 18) + ' 44% 46%)',
                          }"
                        />
                      </div>
                    </div>
                  </div>
                </Transition>
                <button
                  type="button"
                  class="cu-studio-cycle"
                  aria-label="Cycle demo screen content"
                  @click="cycle"
                />
                <div
                  v-if="mode === 'wallpaper' || mode === 'gradient'"
                  class="cu-studio-dock"
                  role="group"
                  aria-label="Applications"
                  @pointerleave="dock = null"
                >
                  <button
                    v-for="(app, i) in icons"
                    :key="app.name"
                    :aria-label="app.name"
                    type="button"
                    :style="{ '--app': app.color, '--scale': magnify(i) }"
                    @click="emit('app', app.name)"
                    @pointerenter="dock = i"
                    @focus="dock = i"
                    @blur="dock = null"
                  >
                    <component :is="app.icon" aria-hidden="true" /><span>{{ app.name }}</span>
                  </button>
                </div>
              </template>
            </slot></slot
          >
        </div>
      </div>
    </div>
    <div class="cu-studio-neck" />
    <div class="cu-studio-foot" />
  </div>
</template>
`;export{e as default};