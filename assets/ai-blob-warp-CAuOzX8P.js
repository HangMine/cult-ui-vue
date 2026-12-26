var e=`<script setup lang="ts">
import { AiBlobWarpAvatar } from 'cult-ui-vue'
import { ref } from 'vue'
const colors = [
  ['#ff0080', '#7928ca', '#00d4ff', '#0070f3'],
  ['#ffb35b', '#f22468', '#b215ce'],
  ['#76ff92', '#037f65', '#00f7fe', '#0f93fa'],
]
const current = ref(0)
<\/script>
<template>
  <div style="display: grid; place-items: center; gap: 20px">
    <AiBlobWarpAvatar :size="120" :warp-props="{ colors: colors[current], speed: 1.4 }" />
    <div class="cu-inline">
      <button
        v-for="(palette, i) in colors"
        :key="i"
        type="button"
        :aria-label="'Palette ' + (i + 1)"
        :aria-pressed="current === i"
        @click="current = i"
        :style="{
          width: '27px',
          height: '27px',
          borderRadius: '50%',
          border: '2px solid white',
          background: 'linear-gradient(140deg,' + palette.join(',') + ')',
          boxShadow: current === i ? '0 0 0 1.5px currentColor' : '0 1px 4px #0002',
          cursor: 'pointer',
        }"
      />
    </div>
  </div>
</template>
`;export{e as default};