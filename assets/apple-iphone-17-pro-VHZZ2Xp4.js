var e=`<script setup lang="ts">
import { ref, computed, watch, getCurrentInstance } from 'vue'
import { Pause, SkipBack, SkipForward, Wifi, AudioLines, Radio } from '@lucide/vue'
import { FRAME_COLORS, DYNAMIC_ISLAND_SIZES, type DynamicIslandSize } from '../shared/phone'
import { clamp } from '../shared/model'
const p = withDefaults(
  defineProps<{
    dynamicIslandSize?: DynamicIslandSize
    frameColor?: keyof typeof FRAME_COLORS
    showStatusBar?: boolean
    showHomeIndicator?: boolean
    time?: string
    batteryLevel?: number
    signalStrength?: number
    className?: string
  }>(),
  {
    dynamicIslandSize: 'default',
    frameColor: 'graphite',
    showStatusBar: true,
    showHomeIndicator: true,
    time: '9:41',
    batteryLevel: 94,
    signalStrength: 2,
  },
)
const emit = defineEmits<{
  dynamicIslandTap: []
  screenTap: []
  'update:dynamicIslandSize': [size: DynamicIslandSize]
}>()
const current = ref(p.dynamicIslandSize),
  vm = getCurrentInstance()
watch(
  () => p.dynamicIslandSize,
  (v) => (current.value = v),
)
const detail = computed(() => current.value !== 'default' && current.value !== 'compact')
const size = computed(() => DYNAMIC_ISLAND_SIZES[current.value])
const color = computed(() => FRAME_COLORS[p.frameColor])
function tap() {
  const next = current.value === 'default' ? 'expanded' : 'default'
  if (!vm?.vnode.props?.onDynamicIslandTap) current.value = next
  emit('dynamicIslandTap')
  emit('update:dynamicIslandSize', next)
}
<\/script>
<template>
  <div
    class="cu-phone"
    :class="className"
    :data-frame="frameColor"
    :style="{ '--rail': color.button, '--titanium': color.gradient }"
  >
    <div class="cu-phone-frame">
      <i v-for="i in 4" :key="i" class="cu-phone-rail" aria-hidden="true" />
      <div class="cu-phone-display">
        <div class="cu-phone-wallpaper" @click="emit('screenTap')">
          <slot
            ><div class="cu-phone-time"><small>Tuesday, April 1</small>{{ time }}</div></slot
          >
        </div>
        <div v-if="showStatusBar" class="cu-phone-status" :data-hidden="detail">
          <strong>{{ time }}</strong>
          <div class="cu-phone-indicators">
            <span class="cu-phone-signal"
              ><i
                v-for="n in 4"
                :key="n"
                :style="{ height: n * 0.65 + 1 + 'cqi', opacity: signalStrength >= n ? 1 : 0.32 }"
            /></span>
            <Wifi :size="16" />
            <span class="cu-phone-battery" :title="batteryLevel + '%'"
              ><i :style="{ width: clamp(batteryLevel, 0, 100) + '%' }"
            /></span>
          </div>
        </div>
        <div
          role="button"
          aria-label="Dynamic Island"
          :aria-expanded="detail"
          tabindex="0"
          class="cu-phone-island"
          :data-size="current"
          :style="{
            width: size.width / 3.36 + 'cqi',
            height: size.height / 3.36 + 'cqi',
            borderRadius: size.borderRadius / 3.36 + 'cqi',
          }"
          @click.stop="tap"
          @keydown.enter.prevent.self="tap"
          @keydown.space.prevent.self="tap"
        >
          <slot name="dynamicIslandContent" :size="current" :toggle="tap">
            <div v-if="detail" class="cu-phone-media" :key="current" aria-hidden="true">
              <div class="cu-phone-song">
                <span class="cu-album"><AudioLines :size="18" /></span>
                <div><small>RY X</small><b>Only</b></div>
                <span class="cu-pause"><Pause :size="15" fill="currentColor" /></span>
              </div>
              <template v-if="current !== 'expanded'"
                ><div class="cu-phone-track" />
                <div class="cu-phone-timing"><small>1:42</small><small>−2:16</small></div></template
              >
              <div v-if="current === 'ultra'" class="cu-phone-skip">
                <SkipBack :size="20" /><Pause :size="22" fill="currentColor" /><SkipForward
                  :size="20"
                /><Radio :size="16" />
              </div>
            </div>
            <span v-else class="cu-phone-camera" aria-hidden="true" />
          </slot>
        </div>
        <div v-if="showHomeIndicator" class="cu-phone-indicator" />
      </div>
    </div>
  </div>
</template>
`;export{e as default};