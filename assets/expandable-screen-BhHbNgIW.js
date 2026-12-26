var e=`<script setup lang="ts">
import { ExpandableScreen, ExpandableScreenTrigger, ExpandableScreenContent } from 'cult-ui-vue'
import { Maximize2 } from '@lucide/vue'
<\/script>
<template>
  <ExpandableScreen>
    <ExpandableScreenTrigger><Maximize2 :size="16" />Open canvas</ExpandableScreenTrigger>
    <ExpandableScreenContent aria-label="Canvas preview">
      <div
        style="
          height: 100%;
          display: grid;
          place-items: center;
          text-align: center;
          padding: 24px;
          background:
            radial-gradient(ellipse farthest-corner at 20% 100%, #96ffd6, transparent 66%),
            linear-gradient(148deg, #f4d0b8, #ccbae9, #a6ccd6);
          color: #173636;
        "
      >
        <div>
          <p style="font-size: 13px; letter-spacing: 0.18em">FIELD NOTES / 01</p>
          <h2 style="font-size: clamp(42px, 9vw, 130px); letter-spacing: -0.065em; margin: 0">
            Soft focus.
          </h2>
        </div>
      </div>
    </ExpandableScreenContent>
  </ExpandableScreen>
</template>
`;export{e as default};