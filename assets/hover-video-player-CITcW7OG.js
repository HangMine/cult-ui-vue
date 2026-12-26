var e=`<script lang="ts">
export {
  HoverVideoPlayerControls,
  HoverVideoPlayerHoverOverlay,
  HoverVideoPlayerPausedOverlay,
  HoverVideoPlayerLoadingOverlay,
  HoverVideoPlayerPlayPauseButton,
  HoverVideoPlayerVolumeControl,
  HoverVideoPlayerProgressBar,
  HoverVideoPlayerPiPButton,
  HoverVideoPaddingWrapper,
} from '../shared/video-controls'
export { useHoverVideoPlayer } from '../shared/video'
<\/script>
<script setup lang="ts">
import {
  ref,
  computed,
  watch,
  reactive,
  provide,
  onMounted,
  onBeforeUnmount,
  nextTick,
  useTemplateRef,
} from 'vue'
import { Play } from '@lucide/vue'
import type { default as Vimeo, VimeoUrl } from '@vimeo/player'
import { useReducedMotion, useVisible } from '../shared/motion'
import { clamp } from '../shared/model'
import {
  HoverVideoPlayerControls,
  HoverVideoPlayerPausedOverlay,
  HoverVideoPlayerLoadingOverlay,
  HoverVideoPlayerHoverOverlay,
} from '../shared/video-controls'
import { hoverVideoKey, isVimeoUrl, type HoverVideoContext } from '../shared/video'
const p = withDefaults(
  defineProps<{
    videoSrc: string
    thumbnailSrc?: string
    playbackStartDelay?: number
    restartOnPaused?: boolean
    unloadVideoOnPaused?: boolean
    playbackRangeStart?: number
    playbackRangeEnd?: number
    muted?: boolean
    loop?: boolean
    preload?: 'metadata' | 'none' | 'auto'
    className?: string
    enableControls?: boolean
    cropTop?: number
    cropBottom?: number
    isVimeo?: boolean
    hoverOverlay?: string
    pausedOverlay?: string
    loadingOverlay?: string
  }>(),
  {
    playbackStartDelay: 0,
    muted: false,
    loop: true,
    preload: 'metadata',
    cropTop: 0,
    cropBottom: 0,
  },
)
const emit = defineEmits<{
  hoverStart: []
  hoverEnd: []
  play: []
  pause: []
  progress: [percent: number]
  error: [error: unknown]
}>()
const root = useTemplateRef('root'),
  video = useTemplateRef('video'),
  mount = useTemplateRef('mount')
const visible = useVisible(root),
  reduced = useReducedMotion()
const vimeo = computed(() => p.isVimeo || isVimeoUrl(p.videoSrc))
const loaded = ref(!p.unloadVideoOnPaused),
  error = ref(''),
  duration = ref(0),
  hasStarted = ref(false)
const focus = ref(false),
  wanted = ref(false)
let player: Vimeo | undefined,
  delay: ReturnType<typeof setTimeout>,
  generation = 0,
  customSeek: ((v: number) => void) | null = null
const start = computed(() => clamp(p.playbackRangeStart ?? 0, 0, duration.value || Infinity))
const end = computed(() => Math.min(p.playbackRangeEnd ?? Infinity, duration.value || Infinity))
const ctx: HoverVideoContext = reactive<HoverVideoContext>({
  isPlaying: false,
  isHovering: false,
  isLoading: false,
  volume: 1,
  progress: 0,
  muted: p.muted,
  isPiP: false,
  isMobile: false,
  canPiP: false,
  get controlsVisible(): boolean {
    return ctx.isHovering || focus.value || !ctx.isPlaying || ctx.isMobile
  },
  get videoRef() {
    return video.value
  },
  get thumbnailSrc() {
    return p.thumbnailSrc
  },
  get cropTop() {
    return p.cropTop
  },
  get cropBottom() {
    return p.cropBottom
  },
  toggleMute() {
    ctx.muted = !ctx.muted
    if (!ctx.muted && !ctx.volume) ctx.volume = 1
    volume()
  },
  togglePlay() {
    wanted.value || ctx.isPlaying ? pause() : void play()
  },
  setVolume(value) {
    ctx.volume = clamp(value, 0, 1)
    ctx.muted = ctx.volume <= 0
    volume()
  },
  setProgress(value) {
    ctx.progress = clamp(value, 0, 100)
  },
  seekProgress(value) {
    ctx.setProgress(value)
    if (customSeek) customSeek(ctx.progress)
    else if (duration.value) seek(start.value + (ctx.progress / 100) * (end.value - start.value))
  },
  setSeekProgressHandler(fn) {
    customSeek = fn
  },
  setVideoLoading(v) {
    ctx.isLoading = v
  },
  setVideoPlaying(v) {
    ctx.isPlaying = v
  },
  async togglePiP() {
    try {
      if (player) {
        if (ctx.isPiP) await player.exitPictureInPicture()
        else await player.requestPictureInPicture()
        ctx.isPiP = await player.getPictureInPicture()
      } else if (document.pictureInPictureElement) await document.exitPictureInPicture()
      else await video.value?.requestPictureInPicture()
    } catch (e) {
      emit('error', e)
    }
  },
})
provide(hoverVideoKey, ctx)
function volume() {
  if (player) {
    void player.setMuted(ctx.muted).catch((e) => emit('error', e))
    void player.setVolume(ctx.muted ? 0 : ctx.volume).catch((e) => emit('error', e))
  }
  if (video.value) {
    video.value.muted = ctx.muted
    video.value.volume = ctx.volume
  }
}
// Keep the latest requested time while WebKit is completing the previous seek.
let pendingSeek: number | undefined
function settle() {
  const target = pendingSeek
  pendingSeek = undefined
  if (target !== undefined) seek(target)
}
function seek(time: number) {
  if (player) void player.setCurrentTime(time).catch((e) => emit('error', e))
  else if (video.value && Number.isFinite(time)) {
    if (video.value.seeking) {
      pendingSeek = time
      return
    }
    pendingSeek = undefined
    video.value.currentTime = time
  }
}
function timeupdate(seconds: number) {
  if (!duration.value || pendingSeek !== undefined) return
  const span = end.value - start.value
  if (span <= 0) return
  ctx.setProgress(((seconds - start.value) * 100) / span)
  emit('progress', ctx.progress)
  if (seconds >= end.value - 0.015 && wanted.value) {
    if (p.loop) {
      seek(start.value)
      if (video.value?.paused) void play()
    } else pause()
  }
}
function metadata() {
  if (!video.value) return
  duration.value = video.value.duration
  if (start.value && Number.isFinite(duration.value)) seek(start.value)
  volume()
}
function playing() {
  if (!wanted.value) return
  ctx.isPlaying = true
  ctx.isLoading = false
  hasStarted.value = true
  emit('play')
}
function failed(e: unknown) {
  if (!wanted.value) return
  ctx.isLoading = ctx.isPlaying = wanted.value = false
  error.value = 'Playback unavailable. Retry'
  emit('error', e)
}
async function startVimeo(token: number) {
  const { default: Player } = await import('@vimeo/player')
  if (!mount.value || token !== generation) return
  if (!player) {
    const source = p.videoSrc.trim()
    const url = source.replace(/^https?:\\/\\/(?:www\\.)?vimeo\\.com\\//, 'https://vimeo.com/')
    if (!isVimeoUrl(url) && !/^\\d+$/.test(url)) throw Error('Expected a Vimeo URL or numeric video ID.')
    const options = /^\\d+$/.test(url) ? { id: Number(url) } : { url: url as VimeoUrl }
    player = new Player(mount.value, {
      ...options,
      controls: false,
      muted: ctx.muted,
      autoplay: false,
      dnt: true,
      playsinline: true,
      responsive: true,
    })
    player.on('play', playing)
    player.on('timeupdate', (data) => {
      duration.value = data.duration
      timeupdate(data.seconds)
    })
    player.on('pause', () => {
      ctx.isPlaying = false
    })
    player.on('ended', ended)
    player.on('error', failed)
  }
  const active = player
  await active.ready()
  if (token !== generation) return
  duration.value = await active.getDuration()
  if (token !== generation) return
  if (!hasStarted.value || p.restartOnPaused || ctx.progress >= 99.9)
    await active.setCurrentTime(start.value)
  if (token !== generation) return
  volume()
  await active.play()
  if (token !== generation && !wanted.value) await active.pause()
}
async function play() {
  clearTimeout(delay)
  if (wanted.value || !p.videoSrc) return
  const token = ++generation
  error.value = ''
  wanted.value = ctx.isLoading = loaded.value = true
  await nextTick()
  if (token !== generation) return
  try {
    if (vimeo.value) await startVimeo(token)
    else if (video.value) {
      if (video.value.error) video.value.load()
      volume()
      if (video.value.currentTime < start.value || video.value.currentTime >= end.value - 0.02)
        seek(start.value)
      await video.value.play()
    }
  } catch (e) {
    if (token === generation) failed(e)
  }
}
function unload() {
  pendingSeek = undefined
  if (player) {
    void player.destroy().catch(() => {})
    player = undefined
  }
  loaded.value = hasStarted.value = false
  duration.value = 0
  ctx.setProgress(0)
}
function pause() {
  clearTimeout(delay)
  generation++
  const playing = ctx.isPlaying
  wanted.value = ctx.isPlaying = ctx.isLoading = false
  video.value?.pause()
  if (player) void player.pause().catch(() => {})
  if (p.restartOnPaused) {
    seek(start.value)
    ctx.setProgress(0)
    hasStarted.value = false
  }
  if (p.unloadVideoOnPaused) unload()
  if (playing) emit('pause')
}
function ended() {
  if (wanted.value) {
    if (p.loop) {
      wanted.value = false
      seek(start.value)
      void play()
    } else pause()
  }
}
function enter(e: PointerEvent) {
  if (e.pointerType === 'touch') return
  ctx.isHovering = true
  emit('hoverStart')
  clearTimeout(delay)
  if (!reduced.value) delay = setTimeout(() => void play(), p.playbackStartDelay)
}
function leave(e: PointerEvent) {
  if (e.pointerType === 'touch') return
  ctx.isHovering = false
  emit('hoverEnd')
  if (!ctx.isPiP && !focus.value) pause()
}
watch(
  () => [p.videoSrc, p.isVimeo],
  () => {
    pause()
    unload()
    error.value = ''
    loaded.value = !p.unloadVideoOnPaused
  },
)
watch(
  () => p.muted,
  (v) => {
    ctx.muted = v
    volume()
  },
)
watch(visible, (v) => {
  if (!v && !ctx.isPiP) pause()
})
onMounted(() => {
  ctx.isMobile = window.matchMedia('(pointer: coarse)').matches
  ctx.canPiP = !!document.pictureInPictureEnabled
})
onBeforeUnmount(() => {
  generation++
  clearTimeout(delay)
  video.value?.pause()
  if (player) void player.destroy().catch(() => {})
})
defineExpose({ play, pause, ctx })
<\/script>
<template>
  <div
    ref="root"
    class="cu-video"
    :class="className"
    :data-playing="ctx.isPlaying"
    @pointerenter="enter"
    @pointerleave="leave"
    @focusin="focus = true"
    @focusout="focus = false"
  >
    <div class="cu-video-crop" :style="{ top: -cropTop + '%', bottom: -cropBottom + '%' }">
      <div v-if="vimeo" class="cu-vimeo" ref="mount" />
      <video
        v-else-if="loaded"
        ref="video"
        playsinline
        :src="videoSrc"
        :muted="ctx.muted"
        :preload="preload"
        :poster="thumbnailSrc"
        @seeked="settle"
        @loadedmetadata="metadata"
        @timeupdate="timeupdate(video?.currentTime || 0)"
        @playing="playing"
        @waiting="ctx.isLoading = wanted"
        @pause="ctx.isPlaying = false"
        @ended="ended"
        @error="failed($event)"
        @enterpictureinpicture="ctx.isPiP = true"
        @leavepictureinpicture="ctx.isPiP = false"
      />
      <img v-if="thumbnailSrc && !hasStarted" :src="thumbnailSrc" alt="" />
    </div>
    <button
      type="button"
      class="cu-video-toggle"
      :aria-label="ctx.isPlaying ? 'Pause preview' : 'Play preview'"
      @click="ctx.togglePlay"
    />
    <HoverVideoPlayerPausedOverlay
      ><slot name="pausedOverlay"
        ><span v-if="error || pausedOverlay">{{ error || pausedOverlay }}</span
        ><Play v-else fill="currentColor" :size="30" /></slot
    ></HoverVideoPlayerPausedOverlay>
    <HoverVideoPlayerHoverOverlay v-if="hoverOverlay || $slots.hoverOverlay"
      ><slot name="hoverOverlay">{{ hoverOverlay }}</slot></HoverVideoPlayerHoverOverlay
    >
    <HoverVideoPlayerLoadingOverlay
      ><slot name="loadingOverlay"
        ><span v-if="loadingOverlay">{{ loadingOverlay }}</span
        ><span v-else class="cu-spinner" /></slot
    ></HoverVideoPlayerLoadingOverlay>
    <slot :state="ctx"><HoverVideoPlayerControls v-if="enableControls" /></slot>
  </div>
</template>
`;export{e as default};