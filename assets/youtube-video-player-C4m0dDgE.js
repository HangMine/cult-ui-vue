var e=`<script setup lang="ts">
import { YouTubePlayer } from 'cult-ui-vue'
import { ref } from 'vue'
import { twilight, twilightPoster } from '../src/demo/demo-media'
const id = ref(''),
  input = ref(''),
  invalid = ref(false)
function setVideo() {
  invalid.value = false
  id.value = input.value.trim()
}
<\/script>
<template>
  <div style="width: min(100%, 530px); display: grid; gap: 14px">
    <YouTubePlayer
      :video-id="id"
      :title="id ? 'YouTube' : 'Twilight · Local preview'"
      :custom-thumbnail="twilightPoster"
      @invalid-id="invalid = true"
    >
      <template v-if="!id" #player
        ><video :src="twilight" autoplay muted playsinline loop controls
      /></template>
    </YouTubePlayer>
    <form class="cu-inline" @submit.prevent="setVideo">
      <input
        class="cu-flow-input"
        v-model="input"
        placeholder="YouTube URL or ID"
        aria-label="YouTube URL or ID"
        style="flex: 1; min-width: 0"
      />
      <button class="cu-action">Apply</button>
    </form>
    <small v-if="invalid" role="alert">Check the video URL or ID.</small>
  </div>
</template>
`;export{e as default};