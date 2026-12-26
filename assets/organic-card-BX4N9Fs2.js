var e=`<script setup lang="ts">
import {
  OrganicCard,
  OrganicCardBody,
  OrganicCardImage,
  OrganicCardEyebrow,
  OrganicCardTitle,
  OrganicCardDescription,
  OrganicCardBand,
  OrganicCardFooter,
  OrganicCardFooterLabel,
  OrganicCardFooterIcon,
} from 'cult-ui-vue'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#fee1ba"/><stop offset="1" stop-color="#ffa788"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#ffeed1"/><path fill="#ee8062" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#c15453" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#562c42" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
<\/script>
<template>
  <OrganicCard
    style="width: min(100%, 352px)"
    background-color="light-dark(#f6f0e9,#302a27)"
    href="#/organic-card-small"
  >
    <OrganicCardBody
      ><OrganicCardImage :src="art" alt="Layered hills under an apricot sky" /><OrganicCardEyebrow
        >Field notes · 06</OrganicCardEyebrow
      ><OrganicCardTitle>Chasing the last light</OrganicCardTitle
      ><OrganicCardDescription
        >A slow walk through the valley at dusk.</OrganicCardDescription
      ></OrganicCardBody
    >
    <OrganicCardBand /><OrganicCardFooter
      ><OrganicCardFooterLabel>View compact card</OrganicCardFooterLabel><OrganicCardFooterIcon
    /></OrganicCardFooter>
  </OrganicCard>
</template>
`;export{e as default};