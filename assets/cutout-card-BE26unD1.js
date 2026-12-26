var e=`<script setup lang="ts">
import {
  CutoutCard,
  CutoutCardMedia,
  CutoutCardImage,
  CutoutCardOverlay,
  CutoutCardContent,
  CutoutCardInsetLabel,
  CutoutCardPin,
  CutoutCardFooter,
  CutoutCardAction,
} from 'cult-ui-vue'
import { ref } from 'vue'
import { MapPin } from '@lucide/vue'
const saved = ref(false)
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#ffd785"/><stop offset="1" stop-color="#fadcb8"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#fffece"/><path fill="#d6944e" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#b05232" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#633343" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
<\/script>
<template>
  <CutoutCard style="width: min(335px, 100%)">
    <CutoutCardMedia
      ><CutoutCardImage :src="art" alt="Dunes in amber light" /><CutoutCardOverlay
    /></CutoutCardMedia>
    <CutoutCardInsetLabel>Landscapes</CutoutCardInsetLabel
    ><CutoutCardPin><MapPin :size="16" /></CutoutCardPin>
    <CutoutCardContent
      ><strong style="font-size: 26px; letter-spacing: -0.03em">Copper valley</strong>
      <CutoutCardFooter
        ><span>Print 04 / 12</span
        ><CutoutCardAction
          ><button class="cu-action" @click="saved = !saved">
            {{ saved ? 'Saved' : 'Save print' }}
          </button></CutoutCardAction
        ></CutoutCardFooter
      >
    </CutoutCardContent>
  </CutoutCard>
</template>
`;export{e as default};