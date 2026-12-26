var e=`<script setup lang="ts">
import { paths, rotations } from '../shared/arrow'
withDefaults(
  defineProps<{
    width?: number
    height?: number
    strokeWidth?: number
    className?: string
    direction?: keyof typeof rotations
    variant?: keyof typeof paths
  }>(),
  { width: 200, height: 100, strokeWidth: 2.5, direction: 'right', variant: 'wavy' },
)
<\/script>
<template>
  <svg
    :width="width"
    :height="height"
    :viewBox="direction === 'up' || direction === 'down' ? '40 -45 120 220' : '-10 -10 220 120'"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    :class="className"
    role="img"
    aria-label="Squiggly arrow"
  >
    <g
      :transform="rotations[direction]"
      stroke="currentColor"
      :stroke-width="strokeWidth"
      stroke-linecap="round"
    >
      <path :d="paths[variant].body" />
      <path :d="paths[variant].head" />
    </g>
  </svg>
</template>
`;export{e as default};