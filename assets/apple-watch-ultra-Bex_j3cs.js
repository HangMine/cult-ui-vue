var e=`<script setup lang="ts">
import { ref, onBeforeUnmount, computed } from 'vue'
import { Compass, Mountain, Sun, Thermometer } from '@lucide/vue'
withDefaults(defineProps<{ time?: string; date?: string; bandColor?: string }>(), {
  time: '10:09',
  date: 'TUESDAY, APR 1',
  bandColor: '#446995',
})
const emit = defineEmits<{ complication: [name: string]; rotate: [degrees: number]; action: [] }>()
const topics = [
  { icon: Sun, label: 'UV Index', value: '3', detail: 'Moderate', unit: 'UV', color: '#ffbf33' },
  {
    icon: Thermometer,
    label: 'Temperature',
    value: '72',
    detail: 'Partly Cloudy',
    unit: '°',
    color: '#58bbff',
  },
  { icon: Compass, label: 'Heading', value: 'NW', detail: '315°', unit: '315°', color: '#ff8032' },
  { icon: Mountain, label: 'Altitude', value: '1,247', detail: 'ft', unit: 'ft', color: '#54d28a' },
]
const rotation = ref(0),
  flash = ref(false),
  active = ref(-1),
  current = computed(() => topics[active.value])
let clear: ReturnType<typeof setTimeout>, reset: ReturnType<typeof setTimeout>
function rotate() {
  rotation.value += 15
  emit('rotate', rotation.value)
}
function action() {
  flash.value = true
  emit('action')
  clearTimeout(reset)
  reset = setTimeout(() => (flash.value = false), 200)
}
function select(index: number) {
  const topic = topics[index]
  if (!topic) return
  clearTimeout(clear)
  active.value = index
  emit('complication', topic.label)
  clear = setTimeout(() => (active.value = -1), 2000)
}
onBeforeUnmount(() => {
  clearTimeout(clear)
  clearTimeout(reset)
})
<\/script>
<template>
  <div class="cu-watch" :style="{ '--band': bandColor }">
    <div class="cu-watch-band" aria-hidden="true" />
    <div class="cu-watch-body">
      <div class="cu-crown-guard">
        <button
          class="cu-crown"
          type="button"
          @click="rotate"
          aria-label="Rotate compass"
          title="Click to rotate compass"
        />
      </div>
      <button class="cu-watch-action" type="button" @click="action" aria-label="Action Button" />
      <div class="cu-watch-glass" :data-flash="flash">
        <div class="cu-watch-compass" aria-hidden="true" :style="{ '--turn': rotation + 'deg' }">
          <div class="cu-watch-rose">
            <span v-for="n in 36" :key="n" :style="{ '--tick': (n - 1) * 10 + 'deg' }">
              <b v-if="(n - 1) % 9 === 0">{{ ['N', 'E', 'S', 'W'][(n - 1) / 9] }}</b>
            </span>
          </div>
        </div>
        <div class="cu-watch-center" role="status">
          <Transition name="cu-watch-detail" mode="out-in">
            <div v-if="current" :key="active" :style="{ '--topic': current.color }">
              <small>{{ current.label }}</small><b style="color: var(--topic); font-size: 9.4cqi">{{
                current.value
              }}</b
              ><small>{{ current.detail }}</small>
            </div>
            <div v-else key="clock">
              <slot
                ><b>{{ time }}</b
                ><small>{{ date }}</small></slot
              >
            </div>
          </Transition>
        </div>
        <button
          v-for="(item, i) in topics"
          :key="item.label"
          type="button"
          class="cu-watch-topic"
          :data-index="i"
          :aria-pressed="active === i"
          :aria-label="item.label + ' ' + item.value + item.unit"
          :style="{ '--topic': item.color }"
          @click="select(i)"
        >
          <component :is="item.icon" :size="16" :stroke-width="2.1" />
          <span>{{ item.value }}{{ i === 1 ? item.unit : '' }}</span
          ><small v-if="i !== 1">{{ item.unit }}</small>
        </button>
      </div>
    </div>
  </div>
</template>
`;export{e as default};