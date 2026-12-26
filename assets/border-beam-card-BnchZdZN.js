var e=`<script setup lang="ts">
import {
  BorderBeamCard,
  BorderBeamCardHeader,
  BorderBeamCardTitle,
  BorderBeamCardDescription,
  BorderBeamCardAction,
  BorderBeamCardFooter,
} from 'cult-ui-vue'
import { Cloud } from '@lucide/vue'
import { ref } from 'vue'
const active = ref(true)
<\/script>
<template>
  <BorderBeamCard style="width: min(100%, 310px)" :active="active" color-variant="ocean"
    ><BorderBeamCardHeader
      ><BorderBeamCardTitle>Background sync</BorderBeamCardTitle
      ><BorderBeamCardAction><Cloud :size="19" /></BorderBeamCardAction
      ><BorderBeamCardDescription>{{
        active ? 'Connected to the cloud' : 'Sync is paused'
      }}</BorderBeamCardDescription></BorderBeamCardHeader
    ><BorderBeamCardFooter
      ><button class="cu-action cu-subtle" @click="active = !active">
        {{ active ? 'Pause' : 'Resume' }}
      </button></BorderBeamCardFooter
    ></BorderBeamCard
  >
</template>
`;export{e as default};