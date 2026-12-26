var e=`<script setup lang="ts">
import { MetalButton, MetalIconButton } from 'cult-ui-vue'
import { ref, useTemplateRef } from 'vue'
import { WandSparkles, Pause, Play } from '@lucide/vue'
const controls = useTemplateRef<HTMLDivElement>('controls')
const finishes = ['chromatic', 'silver', 'gold'] as const
const preset = ref<(typeof finishes)[number]>('chromatic'),
  paused = ref(false)
const cycle = () => {
  preset.value = finishes[(finishes.indexOf(preset.value) + 1) % finishes.length]
}
<\/script>
<template>
  <div style="display: grid; justify-items: center; gap: 17px">
    <div class="cu-inline">
      <MetalButton
        :ring-css-px="2"
        :reflection-targets="[controls]"
        :preset="preset"
        :paused="paused"
        @click="cycle"
        ><WandSparkles :size="16" />Change finish</MetalButton
      >
      <MetalIconButton
        preset="silver"
        :paused="paused"
        :aria-label="paused ? 'Play' : 'Pause'"
        @click="paused = !paused"
        ><Play v-if="paused" :size="14" /><Pause v-else :size="14"
      /></MetalIconButton>
    </div>
    <div class="cu-inline" ref="controls" style="border-radius: 12px">
      <button
        class="cu-action cu-subtle"
        v-for="p in finishes"
        :key="p"
        @click="preset = p"
        :aria-pressed="preset === p"
        :style="{ fontSize: '12px', opacity: p === preset ? 1 : 0.65 }"
      >
        {{ p }}
      </button>
    </div>
  </div>
</template>
`;export{e as default};