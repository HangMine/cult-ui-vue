var e=`<script setup lang="ts">
import { StripeBgGuides } from 'cult-ui-vue'
<\/script>
<template>
  <div class="cu-fx-scene" style="background: #0a0b12">
    <StripeBgGuides
      contained
      dark-mode
      :column-count="8"
      :randomize="false"
      :solid-lines="[2, 4, 6]"
      :animation-duration="3"
      :animation-delay="-0.44"
      glow-color="#91ffe6"
      glow-size="125px"
      :glow-opacity="0.95"
    />
    <strong style="color: #eefffa">Guides</strong>
  </div>
</template>
`;export{e as default};