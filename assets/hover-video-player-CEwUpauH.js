var e=`<script setup lang="ts">
import { HoverVideoPlayer, HoverVideoPaddingWrapper } from 'cult-ui-vue'
import { twilight, twilightPoster } from '../src/demo/demo-media'
<\/script>
<template>
  <HoverVideoPaddingWrapper :width="16" :height="9" style="width: min(100%, 520px)">
    <HoverVideoPlayer
      :video-src="twilight"
      :thumbnail-src="twilightPoster"
      muted
      :playback-start-delay="250"
      enable-controls
      :playback-range-start="0.3"
      :playback-range-end="4.7"
    />
  </HoverVideoPaddingWrapper>
</template>
`;export{e as default};