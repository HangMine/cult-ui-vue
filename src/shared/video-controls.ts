import { type Slot, type SlotsType, defineComponent, h, type Component } from 'vue'
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize, Expand, Shrink } from '@lucide/vue'
import { useHoverVideoPlayer } from './video'
const icon = (Icon: Component) => h(Icon, { size: 17, strokeWidth: 1.8 })
const button = (label: string, activate: () => void, Icon: Component) =>
  h(
    'button',
    { type: 'button', 'aria-label': label, title: label, class: 'cu-video-button', onClick: activate },
    [icon(Icon)],
  )
export const HoverVideoPlayerPlayPauseButton = defineComponent({
  name: 'HoverVideoPlayerPlayPauseButton',
  setup() {
    const c = useHoverVideoPlayer()
    return () =>
      button(c.isPlaying ? 'Pause video' : 'Play video', c.togglePlay, c.isPlaying ? Pause : Play)
  },
})
export const HoverVideoPlayerVolumeControl = defineComponent({
  name: 'HoverVideoPlayerVolumeControl',
  setup() {
    const c = useHoverVideoPlayer()
    return () =>
      h('div', { class: 'cu-video-volume' }, [
        button(c.muted ? 'Unmute' : 'Mute', c.toggleMute, c.muted ? VolumeX : Volume2),
        h('input', {
          type: 'range',
          min: 0,
          max: 1,
          step: 0.01,
          value: c.muted ? 0 : c.volume,
          'aria-label': 'Volume',
          onInput: (e: Event) => c.setVolume((e.target as HTMLInputElement).valueAsNumber),
        }),
      ])
  },
})
export const HoverVideoPlayerProgressBar = defineComponent({
  name: 'HoverVideoPlayerProgressBar',
  setup() {
    const c = useHoverVideoPlayer()
    return () =>
      h('input', {
        type: 'range',
        min: 0,
        max: 100,
        step: 0.1,
        'aria-label': 'Video progress',
        value: c.progress,
        class: 'cu-video-progress',
        onInput: (e: Event) => c.seekProgress((e.target as HTMLInputElement).valueAsNumber),
      })
  },
})
export const HoverVideoPlayerPiPButton = defineComponent({
  name: 'HoverVideoPlayerPiPButton',
  setup() {
    const c = useHoverVideoPlayer()
    return () =>
      c.canPiP
        ? button(
            (c.isPiP ? 'Exit' : 'Enter') + ' picture in picture',
            c.togglePiP,
            c.isPiP ? Minimize : Maximize,
          )
        : null
  },
})
export const HoverVideoPlayerControls = defineComponent({
  name: 'HoverVideoPlayerControls',
  slots: Object as SlotsType<{ default?: Slot<ReturnType<typeof useHoverVideoPlayer>> }>,
  setup(_, { slots }) {
    const c = useHoverVideoPlayer()
    return () =>
      h(
        'div',
        {
          class: 'cu-video-tools',
          'data-visible': c.controlsVisible,
          onClick: (e: Event) => e.stopPropagation(),
        },
        slots.default?.(c) ?? [
          h(HoverVideoPlayerPlayPauseButton),
          h(HoverVideoPlayerVolumeControl),
          h(HoverVideoPlayerProgressBar),
          h(HoverVideoPlayerPiPButton),
        ],
      )
  },
})
function overlay(name: string, when: (ctx: ReturnType<typeof useHoverVideoPlayer>) => boolean) {
  return defineComponent({
    name: 'HoverVideoPlayer' + name + 'Overlay',
    slots: Object as SlotsType<{ default?: Slot<ReturnType<typeof useHoverVideoPlayer>> }>,
    setup(_, { slots }) {
      const ctx = useHoverVideoPlayer()
      return () =>
        when(ctx)
          ? h('div', { class: 'cu-video-layer', 'data-layer': name }, slots.default?.(ctx))
          : null
    },
  })
}
export const HoverVideoPlayerHoverOverlay = overlay('Hover', (c) => c.isHovering && !c.isLoading)
export const HoverVideoPlayerPausedOverlay = overlay('Paused', (c) => !c.isPlaying && !c.isLoading)
export const HoverVideoPlayerLoadingOverlay = overlay('Loading', (c) => c.isLoading)
export const HoverVideoPaddingWrapper = defineComponent({
  name: 'HoverVideoPaddingWrapper',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: {
    width: { type: Number, default: 16 },
    height: { type: Number, default: 9 },
    className: String,
  },
  setup(p, { slots }) {
    return () =>
      h(
        'div',
        { class: ['cu-video-pad', p.className], style: { aspectRatio: p.width + '/' + p.height } },
        slots.default?.(),
      )
  },
})
export const YouTubePlayerControls = defineComponent({
  name: 'YouTubePlayerControls',
  props: {
    videoId: String,
    expanded: Boolean,
    playing: Boolean,
    isHovered: Boolean,
    controlsClassName: String,
    expandButtonClassName: String,
  },
  emits: ['toggleExpand'],
  setup(p, { emit }) {
    return () =>
      h(
        'div',
        {
          class: ['cu-video-expand', p.controlsClassName],
          'data-visible': p.isHovered || p.expanded || !p.playing,
        },
        [
          h(
            'button',
            {
              type: 'button',
              class: ['cu-video-button', p.expandButtonClassName],
              'aria-label': p.expanded ? 'Minimize video' : 'Expand video',
              onClick: (e: Event) => {
                e.stopPropagation()
                emit('toggleExpand')
              },
            },
            [icon(p.expanded ? Shrink : Expand)],
          ),
        ],
      )
  },
})
