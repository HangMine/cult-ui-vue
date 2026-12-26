var e=`import { type Slot, type SlotsType, defineComponent, h, type PropType } from 'vue'
import { part } from '../shared/primitive'
export type DitherSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
export type DitherRevealDirection =
  'l' | 'r' | 't' | 'b' | 'tl-br' | 'tr-bl' | 'bl-tr' | 'br-tl' | 'radial'
export type DitherAspectRatio = number | string
const ratios: Record<string, string> = {
  square: '1 / 1',
  video: '16 / 9',
  portrait: '3 / 4',
  wide: '21 / 9',
}
export const DitherImage = part('DitherImage', 'figure', 'cu-dither', { 'data-slot': 'dither-image' })
export const DitherImageCaption = part('DitherImageCaption', 'figcaption', 'cu-dither-caption', {
  'data-slot': 'dither-image-caption',
})
export const DitherImageFrame = defineComponent({
  name: 'DitherImageFrame',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: {
    size: { type: String as PropType<DitherSize>, default: 'lg' },
    aspectRatio: [Number, String],
    grayscale: Number,
    contrast: Number,
    brightness: Number,
    blur: [Number, String],
    opacity: Number,
    rounded: { type: [Boolean, String], default: true },
    invertOnDark: Boolean,
    className: String,
  },
  setup(p, { slots }) {
    return () =>
      h(
        'div',
        {
          class: ['cu-dither-frame', p.rounded === true ? 'cu-dither-rounded' : p.rounded, p.className],
          'data-size': p.size,
          'data-slot': 'dither-image-frame',
          'data-invert': p.invertOnDark,
          style: {
            aspectRatio:
              p.aspectRatio != null ? (ratios[p.aspectRatio] ?? String(p.aspectRatio)) : undefined,
            '--dither-cell': 'var(--dither-cell-' + p.size + ')',
            '--dither-gray': p.grayscale,
            '--dither-contrast': p.contrast,
            '--dither-bright': p.brightness,
            '--dither-blur': typeof p.blur === 'number' ? p.blur + 'px' : p.blur,
            '--dither-opacity': p.opacity,
          },
        },
        slots.default?.(),
      )
  },
})
export const DitherImageReveal = defineComponent({
  name: 'DitherImageReveal',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { size: [Number, String], className: String },
  setup(p, { slots }) {
    return () => {
      const numeric = p.size != null && /^\\d+$/.test(String(p.size))
      return h(
        'div',
        {
          class: ['cu-dither-reveal', !numeric && p.size, p.className],
          style: numeric ? { width: Number(p.size) * 0.25 + 'rem', aspectRatio: '1' } : undefined,
          'data-slot': 'dither-image-reveal',
        },
        slots.default?.(),
      )
    }
  },
})
const axis = {
  r: 'right',
  l: 'left',
  t: 'bottom',
  b: 'top',
  'tl-br': 'bottom right',
  'tr-bl': 'bottom left',
  'bl-tr': 'top right',
  'br-tl': 'top left',
}
function mask(direction: DitherRevealDirection, from: number, to: number) {
  const colors = 'black ' + Math.min(from, to) + '%,transparent ' + Math.max(from, to) + '%)'
  return direction === 'radial'
    ? 'radial-gradient(circle at center,' + colors
    : 'linear-gradient(to ' + axis[direction] + ',' + colors
}
const imgProps = {
  alt: { type: String, default: '' },
  src: { type: String, required: true as const },
  fill: Boolean,
  className: String,
}
export const DitherImageOverlay = defineComponent({
  name: 'DitherImageOverlay',
  props: {
    ...imgProps,
    from: { type: Number, default: 0 },
    to: { type: Number, default: 65 },
    direction: { type: String as PropType<DitherRevealDirection>, default: 'r' },
    maskClassName: String,
  },
  setup(p) {
    return () => {
      const gradient = p.maskClassName === undefined ? mask(p.direction, p.from, p.to) : undefined
      return h('img', {
        src: p.src,
        alt: p.alt,
        class: ['cu-dither-overlay', p.className, p.maskClassName],
        'data-fill': p.fill,
        'data-slot': 'dither-image-overlay',
        style: { maskImage: gradient, WebkitMaskImage: gradient },
      })
    }
  },
})
export const DitherImageContent = defineComponent({
  name: 'DitherImageContent',
  props: imgProps,
  setup(p) {
    return () =>
      h('img', {
        src: p.src,
        alt: p.alt,
        class: ['cu-dither-content', p.className],
        'data-fill': p.fill,
        'data-slot': 'dither-image-content',
      })
  },
})
`;export{e as default};