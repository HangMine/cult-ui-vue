import {
  computed,
  h,
  ref,
  watch,
  watchEffect,
  onMounted,
  onBeforeUnmount,
  type CSSProperties,
  type PropType,
} from 'vue'
import { useElementSize } from '@vueuse/core'
import { useEffectTheme } from './effect-theme'
import { useReducedMotion, useVisible } from './motion'
import { generateBeamCSS, sizePresets, sizeThemePresets } from './beam/styles'
import type { BorderBeamSize, BorderBeamTheme } from './beam/types'

const palettes = {
  colorful: ['#fc55ac', '#ba61ff', '#527bff', '#9cffe9'],
  ocean: ['#19c2fa', '#009cd4', '#0357ff', '#80fff0'],
  mono: ['#929299', '#fafafa', '#82828a', '#c6c6c6'],
  sunset: ['#ff3671', '#ff4b27', '#ffb63a', '#fbaaff'],
}
export const beamProps = {
  colorVariant: { type: String as PropType<keyof typeof palettes>, default: 'colorful' },
  theme: { type: String as PropType<BorderBeamTheme>, default: 'auto' },
  beamSize: { type: String as PropType<'sm' | 'md' | 'line' | 'lg'> },
  staticColors: [Boolean, Array] as PropType<boolean | string[]>,
  duration: Number,
  active: { type: Boolean, default: true },
  borderRadius: [String, Number],
  brightness: Number,
  saturation: Number,
  hueRange: [Number, Array] as PropType<number | number[]>,
  strength: Number,
  borderBeamStyle: Object as PropType<CSSProperties>,
  borderBeamClassName: String,
}
interface BeamSettings {
  colorVariant: keyof typeof palettes
  beamSize?: 'sm' | 'md' | 'line' | 'lg'
  theme?: string
  staticColors?: boolean | string[]
  active: boolean
  duration?: number
  borderRadius?: string | number
  strength?: number
  brightness?: number
  saturation?: number
  hueRange?: number | number[]
  borderBeamStyle?: CSSProperties
}

type Settings = Omit<Parameters<typeof generateBeamCSS>[0], 'id'>
type Rule = { count: number; id: string; style: HTMLStyleElement }
const sheets = new WeakMap<Node, Map<string, Rule>>()
let sequence = 0

/** Share identical styles across a grid. Only validated numbers and enums reach the template. */
function acquireStyle(root: HTMLElement, settings: Settings) {
  const scope = root.getRootNode()
  let entries = sheets.get(scope)
  if (!entries) {
    entries = new Map()
    sheets.set(scope, entries)
  }
  const key = JSON.stringify(settings)
  let rule = entries.get(key)
  if (!rule) {
    const doc = root.ownerDocument
    const container = scope instanceof ShadowRoot ? scope : doc.head
    let id: string
    do {
      id = 'cu' + ++sequence
    } while (container.querySelector('style[data-cu-beam="' + id + '"]'))
    const style = doc.createElement('style')
    style.dataset.cuBeam = id
    style.textContent =
      generateBeamCSS({ id, ...settings }) +
      `
   @media (prefers-reduced-motion:reduce) {
    [data-beam="${id}"][data-active] {
     --beam-opacity-${id}:1;
     --beam-angle-${id}:35deg;
     --beam-x-${id}:.5;
     --beam-edge-${id}:1;
    }
    [data-beam="${id}"],[data-beam="${id}"]::before,[data-beam="${id}"]::after,[data-beam="${id}"] [data-beam-bloom] { animation:none!important }
   }`
    container.appendChild(style)
    rule = { count: 0, id, style }
    entries.set(key, rule)
  }
  const current = rule
  current.count++
  return {
    id: current.id,
    release() {
      if (--current.count === 0) {
        current.style.remove()
        entries.delete(key)
      }
    },
  }
}

const finite = (value: number | undefined, fallback: number, min = 0, max = 9999) =>
  typeof value === 'number' && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback

export function useBeam(
  p: BeamSettings,
  emit: (e: 'activate' | 'deactivate') => void,
  baseSize: BorderBeamSize = 'sm',
  icon = false,
) {
  const root = ref<HTMLElement | null>(null)
  const id = ref('')
  const fading = ref(false)
  const theme = useEffectTheme(root, () => p.theme)
  const visible = useVisible(root)
  const reduced = useReducedMotion()
  const { width, height } = useElementSize(root, undefined, { box: 'border-box' })
  const customColors = computed(() =>
    Array.isArray(p.staticColors) && p.staticColors.length ? p.staticColors : null,
  )
  const hue = computed(() => finite(Array.isArray(p.hueRange) ? p.hueRange[0] : p.hueRange, 30, 0, 360))
  const variant = computed(() =>
    Object.hasOwn(palettes, p.colorVariant) ? p.colorVariant : 'colorful',
  )
  const size = computed<BorderBeamSize>(() =>
    p.beamSize === 'lg'
      ? 'md'
      : p.beamSize && Object.hasOwn(sizePresets, p.beamSize)
        ? p.beamSize
        : baseSize,
  )
  const strength = computed(() => finite(p.strength, 1, 0, 1))
  const style = computed<CSSProperties>(() => {
    const colors = customColors.value ?? palettes[variant.value]
    const radius =
      typeof p.borderRadius === 'number'
        ? p.borderRadius + 'px'
        : (p.borderRadius ?? (icon ? '50%' : undefined))
    return {
      '--beam-strength': strength.value,
      '--cu-beam-light': colors.length === 1 ? colors[0] + ',' + colors[0] : colors.join(','),
      '--cu-beam-radius': radius,
      '--cu-beam-stroke': p.beamSize === 'lg' ? '4px' : { sm: 2, md: 2.5, line: 1 }[size.value] + 'px',
      '--cu-beam-speed': finite(p.duration, 3.5, 0.12) + 's',
      '--cu-beam-opacity': p.active ? strength.value : 0,
      '--cu-beam-filter': `brightness(${finite(p.brightness, 1)}) saturate(${finite(p.saturation, 1)}) hue-rotate(${p.hueRange ? hue.value : 0}deg)`,
      '--cu-beam-play': p.active && !reduced.value && visible.value ? 'running' : 'paused',
      ...p.borderBeamStyle,
    }
  })

  let pending: 'activate' | 'deactivate' | undefined
  let timer: ReturnType<typeof setTimeout> | undefined
  function complete() {
    clearTimeout(timer)
    fading.value = false
    if (pending) emit(pending)
    pending = undefined
  }
  // A timeout also covers an offscreen control, a blocked stylesheet or a cancelled animation.
  function change(active: boolean) {
    clearTimeout(timer)
    pending = active ? 'activate' : 'deactivate'
    fading.value = !active && !!id.value && !reduced.value
    if (!id.value || reduced.value || !visible.value) {
      complete()
      return
    }
    timer = setTimeout(complete, active ? 670 : 570)
  }
  onMounted(() => {
    watchEffect(
      (cleanup) => {
        const el = root.value
        if (
          !el ||
          !width.value ||
          !height.value ||
          customColors.value ||
          !window.CSS?.registerProperty
        ) {
          id.value = ''
          return
        }
        const mode = size.value
        const defaults = sizePresets[mode]
        const colors = sizeThemePresets[mode][theme.value]
        const corner = getComputedStyle(el).borderTopLeftRadius
        const limit = Math.min(width.value, height.value) / 2
        const raw = corner.endsWith('%') ? (parseFloat(corner) * limit) / 50 : parseFloat(corner)
        const settings: Settings = {
          ...colors,
          theme: theme.value,
          size: mode,
          colorVariant: variant.value,
          borderRadius: finite(raw, defaults.borderRadius, 0, limit),
          borderWidth: p.beamSize === 'lg' ? 2 : defaults.borderWidth,
          duration: finite(p.duration, mode === 'line' ? 2.4 : 1.96, 0.12),
          staticColors: variant.value === 'mono' || p.staticColors === true,
          brightness: finite(p.brightness, 1.3),
          saturation: finite(p.saturation, colors.saturation),
          hueRange: mode === 'line' ? Math.min(13, hue.value) : hue.value,
        }
        const sheet = acquireStyle(el, settings)
        id.value = sheet.id
        cleanup(sheet.release)
      },
      { flush: 'post' },
    )
    watch(() => p.active, change)
    if (p.active) change(true)
  })
  onBeforeUnmount(() => clearTimeout(timer))
  function end(event: AnimationEvent) {
    if (event.target !== event.currentTarget || !pending) return
    const direction = pending === 'activate' ? 'in' : 'out'
    if (event.animationName === 'beam-fade-' + direction + '-' + id.value) complete()
  }
  function host() {
    return {
      ref: root,
      style: style.value,
      'data-beam-theme': theme.value,
      'data-cu-beam-mode': id.value ? 'effect' : 'css',
    }
  }
  function overlay() {
    return id.value
      ? h(
          'span',
          {
            class: 'cu-beam-effect',
            'data-beam': id.value,
            'aria-hidden': true,
            'data-active': p.active ? '' : undefined,
            'data-fading': fading.value ? '' : undefined,
            'data-idle': visible.value ? undefined : '',
            onAnimationend: end,
          },
          [h('span', { 'data-beam-bloom': '' })],
        )
      : null
  }
  return { host, overlay }
}
