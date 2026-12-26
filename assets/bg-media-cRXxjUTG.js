var e=`<script setup lang="ts">
import { BackgroundMedia } from 'cult-ui-vue'
import { twilight, twilightPoster } from '../src/demo/demo-media'
<\/script>
<template>
  <BackgroundMedia
    type="video"
    variant="dark"
    :src="twilight"
    :poster="twilightPoster"
    loop
    style="min-height: 300px; height: auto; aspect-ratio: 16/9"
    ><div style="padding: 8%; text-align: left; color: white">
      <small style="letter-spacing: 0.15em">FIELD NOTES · 01</small>
      <h2
        style="
          font-size: clamp(36px, 5vw, 74px);
          letter-spacing: -0.05em;
          line-height: 1.1;
          margin: 8px 0;
        "
      >
        After dusk.
      </h2>
    </div></BackgroundMedia
  >
</template>
`;export{e as default};