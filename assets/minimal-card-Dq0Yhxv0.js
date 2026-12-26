var e=`<script setup lang="ts">
import {
  MinimalCard,
  MinimalCardImage,
  MinimalCardContent,
  MinimalCardTitle,
  MinimalCardDescription,
} from 'cult-ui-vue'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#cbe0d4"/><stop offset="1" stop-color="#a6d5d7"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#fff2d8"/><path fill="#83aeac" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#408b7e" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#184c53" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
<\/script>
<template>
  <MinimalCard style="width: min(100%, 330px)">
    <MinimalCardImage :src="art" alt="Pale green hills at sunrise" />
    <MinimalCardContent
      ><MinimalCardTitle>Early light</MinimalCardTitle>
      <MinimalCardDescription
        >Morning studies in the Pacific Northwest.</MinimalCardDescription
      ></MinimalCardContent
    >
  </MinimalCard>
</template>
`;export{e as default};