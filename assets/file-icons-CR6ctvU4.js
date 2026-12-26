var e=`<script setup lang="ts">
import { FileIcons, Icons } from 'cult-ui-vue'
<\/script>
<template>
  <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 18px; width: min(100%, 280px)">
    <span
      v-for="(_, name) in Icons"
      :key="name"
      :title="name"
      style="display: grid; place-items: center; font-size: 25px"
    >
      <FileIcons :language="name" role="img" :aria-label="name" />
    </span>
  </div>
</template>
`;export{e as default};