var e=`<script setup lang="ts">
import { BackgroundImageTexture } from 'cult-ui-vue'
import { ref } from 'vue'
const variants = [
  'fabric-of-squares',
  'grid-noise',
  'inflicted',
  'debut-light',
  'groovepaper',
  'none',
] as const
const value = ref<(typeof variants)[number]>('fabric-of-squares')
<\/script>
<template>
  <div style="display: grid; justify-items: center; gap: 14px; width: min(100%, 480px)">
    <BackgroundImageTexture
      :variant="value"
      :opacity="1"
      style="overflow: hidden; width: 100%; background: var(--cu-bg); border-radius: 12px"
    >
      <div
        style="min-height: 205px; display: grid; place-items: center; font: italic 40px Georgia"
        :style="{
          color: value === 'inflicted' ? 'white' : value === 'none' ? 'var(--cu-ink)' : '#243933',
        }"
      >
        Paper study
      </div>
    </BackgroundImageTexture>
    <div class="cu-inline" role="group" aria-label="Texture samples">
      <button
        v-for="texture in variants.slice(0, 5)"
        :key="texture"
        type="button"
        :aria-label="texture"
        :aria-pressed="texture === value"
        @click="value = texture"
        style="
          cursor: pointer;
          width: 42px;
          height: 42px;
          border: 1px solid var(--cu-line);
          border-radius: 12px;
          padding: 0;
          background: transparent;
          outline-offset: 2px;
        "
        :style="{ outline: texture === value ? '2px solid var(--cu-ink)' : undefined }"
      >
        <BackgroundImageTexture
          :variant="texture"
          :opacity="1"
          style="height: 100%; border-radius: inherit; overflow: hidden"
        />
      </button>
    </div>
    <select class="cu-action cu-subtle" v-model="value" aria-label="Paper texture">
      <option v-for="name in variants" :key="name">{{ name }}</option>
    </select>
  </div>
</template>
`;export{e as default};