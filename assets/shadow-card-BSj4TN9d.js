var e=`<script setup lang="ts">
import {
  ShadowCard,
  ShadowCardBackdrop,
  ShadowCardGlow,
  ShadowCardPixelGradient,
  ShadowCardVerticalText,
  ShadowCardFooter,
  ShadowCardBevel,
} from 'cult-ui-vue'
<\/script>
<template>
  <ShadowCard style="width: 224px; height: 288px">
    <ShadowCardBackdrop><ShadowCardPixelGradient /></ShadowCardBackdrop>
    <ShadowCardGlow />
    <ShadowCardVerticalText>Gradient studies</ShadowCardVerticalText>
    <div
      style="
        position: relative;
        padding: 20px;
        font-size: 62px;
        letter-spacing: -0.09em;
        font-weight: 600;
        line-height: 1;
      "
    >
      06
    </div>
    <ShadowCardFooter>DESIGN ARCHIVE · 24</ShadowCardFooter><ShadowCardBevel />
  </ShadowCard>
</template>
`;export{e as default};