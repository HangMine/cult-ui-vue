var e=`<script setup lang="ts">
import { ref, computed, type Component } from 'vue'
import * as shapes from 'cult-ui-vue/svg-shapes-animated'
const all = Object.entries(shapes).filter(([key]) => key.endsWith('Svg') && !key.startsWith('Animated'))
const selected = ref('SeedOfLifeSvg'),
  play = ref(0)
const current = computed(() => all.find(([key]) => key === selected.value)?.[1] as Component)
<\/script>
<template>
  <div class="geometry">
    <div class="main-shape"><component :is="current" :key="selected + play" /></div>
    <div class="cu-inline" style="justify-content: center; width: 100%">
      <select aria-label="Shape" v-model="selected" class="cu-action cu-subtle">
        <option v-for="[key] in all" :key="key" :value="key">
          {{ key.replace(/(Shape)?Svg$/, '') }}
        </option>
      </select>
      <button class="cu-action" type="button" @click="play++">Replay</button>
    </div>
  </div>
</template>
<style scoped>
.geometry {
  width: min(100%, 560px);
  min-width: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 18px;
  justify-items: center;
}
.main-shape {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  place-items: center;
  width: 100%;
  height: 210px;
}
.main-shape :deep(svg) {
  max-height: 210px;
  max-width: 100%;
}
.main-shape :deep(:is(path, polygon, line, circle, rect, ellipse, polyline)) {
  vector-effect: non-scaling-stroke;
  stroke-width: 1.2px;
}
.cu-inline {
  flex-wrap: wrap;
}
select {
  min-width: 0;
  max-width: min(100%, max(65%, 180px));
}
</style>
`;export{e as default};