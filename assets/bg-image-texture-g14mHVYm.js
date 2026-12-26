var e=`<script lang="ts">
export type TextureVariant =
  'fabric-of-squares' | 'grid-noise' | 'inflicted' | 'debut-light' | 'groovepaper' | 'none'
<\/script>
<script setup lang="ts">
// The public keys also accept configurations saved before the artwork refresh.
const weave =
  'linear-gradient(30deg,#ffffff49 12%,transparent 12% 88%,#ffffff49 88%),linear-gradient(150deg,#ffffff49 12%,transparent 12% 88%,#ffffff49 88%)'
const variants = {
  'fabric-of-squares': {
    backgroundColor: '#f5e7cf',
    backgroundImage:
      'repeating-linear-gradient(0deg,#ba955d18 0 1px,transparent 1px 4px),repeating-linear-gradient(90deg,#b18e5619 0 1px,transparent 1px 4px),repeating-linear-gradient(35deg,#fff3 0 1px,transparent 1px 3px)',
  },
  'grid-noise': {
    backgroundColor: '#c1e5d3',
    backgroundImage: 'radial-gradient(#397d6359 1px,transparent 1.25px)',
    backgroundSize: '6px 6px',
  },
  inflicted: {
    backgroundColor: '#223031',
    backgroundImage: 'repeating-linear-gradient(-45deg,#b8eaca1e 0 1px,transparent 1px 5px)',
  },
  'debut-light': {
    backgroundColor: '#eed4c8',
    backgroundImage:
      'repeating-radial-gradient(ellipse 110% 135% at 35% 130%,transparent 0 6px,#90514124 6px 7px)',
  },
  groovepaper: {
    backgroundColor: '#c4ccdf',
    backgroundImage: weave + ',' + weave,
    backgroundSize: '12px 21px',
    backgroundPosition: '0 0,0 0,6px 10.5px,6px 10.5px',
  },
}
withDefaults(defineProps<{ variant?: TextureVariant; opacity?: number; className?: string }>(), {
  variant: 'fabric-of-squares',
  opacity: 0.5,
})
<\/script>
<template>
  <div class="cu-image-texture" :class="className">
    <div
      v-if="variant !== 'none'"
      class="cu-overlay"
      aria-hidden="true"
      :style="{ ...variants[variant], opacity }"
    />
    <div v-if="$slots.default" style="position: relative"><slot /></div>
  </div>
</template>
`;export{e as default};