var e=`<script setup lang="ts">
import { BrowserWindow } from 'cult-ui-vue'
import { ref } from 'vue'
const pages = ['Explore', 'Journal', 'Studio'],
  active = ref(pages[0] ?? '')
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#bfeaff"/><stop offset="1" stop-color="#b0bcff"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#f8f0e7"/><path fill="#9287ed" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#516fe3" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#293886" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
<\/script>
<template>
  <BrowserWindow
    variant="safari"
    header-style="full"
    :url="'studio.example/' + active.toLowerCase()"
    show-sidebar
    :sidebar-items="pages.map((label) => ({ label, active: label === active }))"
    @select="active = $event.label"
  >
    <div
      style="
        position: relative;
        min-height: 235px;
        height: 100%;
        background-size: cover;
        background-position: center;
        display: grid;
        place-items: center;
      "
      :style="{ backgroundImage: 'url(' + JSON.stringify(art) + ')' }"
    >
      <strong
        style="
          color: white;
          font-size: clamp(17px, 3vw, 34px);
          letter-spacing: -0.04em;
          text-shadow: 0 2px 10px #232c541f;
        "
        >{{ active }}</strong
      >
    </div>
  </BrowserWindow>
</template>
`;export{e as default};