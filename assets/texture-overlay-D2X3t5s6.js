var e=`<script setup lang="ts">
import { TextureOverlay } from 'cult-ui-vue'
import { ref } from 'vue'
const names = [
  'dots',
  'grid',
  'noise',
  'crosshatch',
  'diagonal',
  'scatteredDots',
  'halftone',
  'triangular',
  'chevron',
  'paperGrain',
  'horizontalLines',
  'verticalLines',
  'none',
] as const
const type = ref<(typeof names)[number]>('dots')
<\/script>
<template>
  <div class="wrap">
    <div class="sample"><TextureOverlay :texture="type" /><span>Patterns</span></div>
    <select v-model="type" class="cu-action cu-subtle" aria-label="Texture">
      <option v-for="name in names" :key="name">{{ name }}</option>
    </select>
  </div>
</template>
<style scoped>
.wrap {
  width: min(100%, 420px);
  display: grid;
  gap: 14px;
  justify-items: center;
}
.sample {
  width: 100%;
  min-height: 210px;
  position: relative;
  background: linear-gradient(125deg, #8df2ca, #74bcdb);
  display: grid;
  place-items: center;
  border-radius: 16px;
  overflow: hidden;
}
.sample span {
  font-size: 42px;
  letter-spacing: -0.055em;
  font-weight: 720;
  color: #0c3340;
  position: relative;
}
</style>
`;export{e as default};