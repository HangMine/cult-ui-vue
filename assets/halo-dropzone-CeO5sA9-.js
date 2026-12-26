var e=`<script setup lang="ts">
import { HaloDropzone, DropzoneUploadFileList } from 'cult-ui-vue'
import { ref, onBeforeUnmount } from 'vue'
interface Entry {
  id: string
  file: File
  progress: number
  done: boolean
}
const items = ref<Entry[]>([])
let serial = 0,
  timer: ReturnType<typeof setInterval>
function add(files: File[]) {
  items.value.push(...files.map((file) => ({ id: String(++serial), file, progress: 0, done: false })))
  clearInterval(timer)
  timer = setInterval(() => {
    items.value.forEach((item) => {
      item.progress = Math.min(100, item.progress + 5)
      item.done = item.progress === 100
    })
    if (items.value.every((item) => item.done)) clearInterval(timer)
  }, 90)
}
function remove(id: string) {
  items.value = items.value.filter((item) => item.id !== id)
}
onBeforeUnmount(() => clearInterval(timer))
<\/script>
<template>
  <div style="width: min(100%, 405px); display: grid; gap: 12px">
    <HaloDropzone
      multiple
      accept="image/png,image/jpeg,.pdf"
      :max-bytes="10485760"
      success-label="Added to local preview"
      @files="add"
    />
    <DropzoneUploadFileList :items="items" @remove="remove" />
    <small v-if="items.length" style="opacity: 0.65"
      >Simulated progress · Files stay on this device</small
    >
  </div>
</template>
`;export{e as default};