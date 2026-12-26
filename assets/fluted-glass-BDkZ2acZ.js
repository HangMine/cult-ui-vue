var e=`<script setup lang="ts">
import { FlutedGlass } from 'cult-ui-vue'
import { ref } from 'vue'
import { twilightPoster } from '../src/demo/demo-media'
const choices = ['lines', 'linesIrregular', 'wave', 'zigzag', 'pattern'] as const
const shape = ref<(typeof choices)[number]>('lines'),
  amount = ref(0.62)
<\/script>
<template>
  <div style="width: min(100%, 530px); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px">
    <FlutedGlass
      :image="twilightPoster"
      :shape="shape"
      :distortion="amount"
      :size="0.35"
      :highlights="0.33"
      style="border-radius: 16px"
    />
    <div class="cu-inline">
      <select class="cu-action cu-subtle" v-model="shape" aria-label="Glass shape">
        <option v-for="choice in choices" :key="choice">{{ choice }}</option>
      </select>
      <input
        aria-label="Distortion"
        type="range"
        v-model.number="amount"
        min="0"
        max="1"
        step=".01"
        style="accent-color: currentColor; min-width: 0; flex: 1"
      />
    </div>
  </div>
</template>
`;export{e as default};