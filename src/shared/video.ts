import { inject, type InjectionKey } from 'vue'
export interface HoverVideoContext {
  isPlaying: boolean
  isHovering: boolean
  isLoading: boolean
  progress: number
  volume: number
  muted: boolean
  isPiP: boolean
  isMobile: boolean
  controlsVisible: boolean
  videoRef: HTMLVideoElement | null
  thumbnailSrc?: string
  cropTop: number
  cropBottom: number
  canPiP: boolean
  togglePlay: () => void
  toggleMute: () => void
  togglePiP: () => void
  setVolume: (v: number) => void
  setProgress: (v: number) => void
  seekProgress: (v: number) => void
  setSeekProgressHandler: (v: ((n: number) => void) | null) => void
  setVideoLoading: (v: boolean) => void
  setVideoPlaying: (v: boolean) => void
}
export const hoverVideoKey: InjectionKey<HoverVideoContext> = Symbol('hover-video')
export function useHoverVideoPlayer() {
  const ctx = inject(hoverVideoKey)
  if (!ctx) throw Error('Provide HoverVideoPlayer around its controls.')
  return ctx
}
export function isVimeoUrl(value: string) {
  try {
    return /^(?:www\.|player\.)?vimeo\.com$/.test(new URL(value).hostname)
  } catch {
    return false
  }
}
export function youtubeId(value: string) {
  const id = value.trim()
  const valid = (s: string | null | undefined) => (s && /^[a-zA-Z0-9_-]{11}$/.test(s) ? s : '')
  if (valid(id)) return id
  try {
    const url = new URL(id.startsWith('http') ? id : 'https://' + id)
    const host = url.hostname.replace(/^(www\.|m\.|music\.)/, '')
    const parts = url.pathname.split('/').filter(Boolean)
    if (host === 'youtu.be') return valid(parts[0])
    if (host !== 'youtube.com' && host !== 'youtube-nocookie.com') return ''
    return valid(
      parts[0] === 'watch'
        ? url.searchParams.get('v')
        : ['embed', 'shorts', 'live', 'v'].includes(parts[0] ?? '')
          ? parts[1]
          : '',
    )
  } catch {
    return ''
  }
}
