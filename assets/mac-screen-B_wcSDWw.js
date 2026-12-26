var e=`<script setup lang="ts">
import { MacScreen } from 'cult-ui-vue'

// Draw one column per pixel so the illustration scales with the curved glass.
function ridge(color: string, heights: number[]) {
  const points = heights.flatMap((h, i) =>
    i === 0
      ? []
      : Array.from({ length: 8 }, (_, n) =>
          Math.round(heights[i - 1]! + ((h - heights[i - 1]!) * n) / 8),
        ),
  )
  return \`<path fill="\${color}" d="M0 64\${points.map((h) => 'V' + h + 'h1').join('')}V64Z"/>\`
}
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(\`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 64" shape-rendering="crispEdges">
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop stop-color="#ef967c"/><stop offset=".58" stop-color="#ffd39d"/>
    </linearGradient>
  </defs>
  <rect width="96" height="64" fill="url(#sky)"/>
  <circle cx="49" cy="33" r="20" fill="#fff3ba"/>
  \${ridge('#91d4a1', [43, 41, 39, 38, 40, 38, 35, 32, 28, 32, 38, 36, 39])}
  \${ridge('#47b596', [39, 36, 32, 34, 38, 41, 44, 43, 40, 36, 32, 36, 38])}
  \${ridge('#1d8e79', [45, 42, 44, 46, 49, 47, 44, 42, 37, 34, 38, 41, 43])}
  \${ridge('#09665c', [50, 48, 46, 47, 51, 53, 55, 54, 52, 50, 48, 51, 52])}
  \${ridge('#03413e', [47, 43, 46, 49, 51, 55, 57, 60, 58, 56, 54, 52, 49])}
</svg>\`)
<\/script>
<template>
  <MacScreen :gif-url="art" alt="Pixel mountains" />
</template>
`;export{e as default};