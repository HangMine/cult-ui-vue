var e=`<script setup lang="ts">
import { CollabAvatar } from 'cult-ui-vue'
<\/script>
<template>
  <div class="cu-inline">
    <CollabAvatar
      v-for="(name, i) in ['Daniel Lo', 'Mei Wong', 'Lee', 'Taylor Jensen']"
      :key="name"
      :name="name"
      :size="48"
      :color="['#8461da', '#dc3b6e', '#22946e', '#327bdb'][i]"
    />
  </div>
</template>
`;export{e as default};