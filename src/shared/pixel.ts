import { type Slot, type SlotsType, defineComponent, h, ref, computed, watch, type PropType } from 'vue'
import { useVisible, useReducedMotion } from './motion'
import { splitGraphemes } from './text'

export const PIXEL_FONTS = ['square', 'grid', 'circle', 'triangle', 'line'] as const
export type PixelFont = (typeof PIXEL_FONTS)[number]
export type PixelHeadingMode = 'uniform' | 'multi' | 'wave' | 'random'
const font = String as PropType<PixelFont>
const index = (i: number) => ((i % 5) + 5) % 5
function plain(nodes: unknown): string {
  if (Array.isArray(nodes)) return nodes.map(plain).join('')
  if (nodes && typeof nodes === 'object' && 'children' in nodes) return plain(nodes.children)
  return typeof nodes === 'number' || typeof nodes === 'string' ? String(nodes) : ''
}
function fontClass(token: string = PIXEL_FONTS[0]) {
  return [...PIXEL_FONTS, 'mono', 'sans'].includes(token) ? 'cu-pixel-' + token : token
}
export function makeHeading(character: boolean) {
  return defineComponent({
    name: character ? 'PixelHeadingCharacter' : 'PixelHeadingWord',
    slots: Object as SlotsType<{ default?: Slot }>,
    props: {
      as: { type: String as PropType<'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'>, default: 'h1' },
      text: String,
      className: String,
      cycleInterval: { type: Number, default: character ? 150 : 300 },
      defaultFontIndex: { type: Number, default: 0 },
      initialFont: font,
      hoverFont: font,
      showLabel: Boolean,
      disableCycling: Boolean,
      disableHover: Boolean,
      autoPlay: Boolean,
      mode: { type: String as PropType<PixelHeadingMode>, default: character ? 'multi' : 'uniform' },
      staggerDelay: { type: Number, default: 50 },
      prefix: String,
      prefixFont: { type: String as PropType<PixelFont | 'none'>, default: 'none' },
      isolate: Object as PropType<Record<string, string>>,
    },
    emits: ['fontIndexChange'],
    setup(p, { slots, emit }) {
      const root = ref<HTMLElement | null>(null),
        visible = useVisible(root),
        reduced = useReducedMotion()
      const focused = ref(false),
        hovered = ref(false),
        elapsed = ref(0)
      const active = computed(() => focused.value || (hovered.value && !p.disableHover) || p.autoPlay)
      const interval = computed(() => Math.max(16, p.cycleInterval))
      const base = computed(() =>
        p.initialFont ? PIXEL_FONTS.indexOf(p.initialFont) : index(p.defaultFontIndex),
      )
      const swap = computed(() => !character && p.hoverFont)
      const current = computed(() =>
        swap.value && active.value
          ? PIXEL_FONTS.indexOf(swap.value)
          : index(base.value + Math.floor(elapsed.value / interval.value)),
      )
      watch(current, (value) => {
        if (!character || p.mode === 'uniform') emit('fontIndexChange', value)
      })
      watch(
        () => active.value && visible.value && !reduced.value && !swap.value && !p.disableCycling,
        (play, _, stop) => {
          if (!play) return
          let last = performance.now()
          const id = setInterval(
            () => {
              const now = performance.now()
              elapsed.value += now - last
              last = now
            },
            Math.max(20, Math.min(character ? p.staggerDelay || 50 : interval.value, interval.value)),
          )
          stop(() => clearInterval(id))
        },
        { immediate: true },
      )
      function charFont(i: number) {
        if (p.mode === 'uniform') return current.value
        const cycles = Math.floor(Math.max(0, elapsed.value - i * p.staggerDelay) / interval.value)
        if (p.mode === 'random' && cycles) return ((cycles * 2654435761 + i * 340573321) >>> 0) % 5
        const offset = p.mode === 'wave' ? i : Math.floor((((i * (1 + Math.sqrt(5))) / 2) * 5) % 5)
        return index(offset + cycles)
      }
      function advance(e: KeyboardEvent) {
        if (e.key !== 'Enter' && e.key !== ' ') return
        e.preventDefault()
        if (!p.disableCycling) elapsed.value += interval.value
      }
      return () => {
        const nodes = slots.default?.(),
          text = p.text ?? plain(nodes)
        let i = 0
        const content = character
          ? splitGraphemes(text).map((char, j) => {
              if (/\s/.test(char)) return char
              const token = p.isolate?.[char] ?? PIXEL_FONTS[charFont(i)]
              i++
              return h('span', { key: j, class: fontClass(token) }, char)
            })
          : h('span', { class: fontClass(PIXEL_FONTS[current.value]) }, p.text ?? nodes)
        return h(
          p.as,
          {
            ref: root,
            class: ['cu-pixel-heading', p.className],
            tabindex: p.disableCycling && !swap.value ? undefined : 0,
            onMouseenter: () => (hovered.value = true),
            onMouseleave: () => (hovered.value = false),
            onFocus: () => (focused.value = true),
            onBlur: () => (focused.value = false),
            onKeydown: advance,
            'aria-label': character ? (p.prefix ?? '') + text : undefined,
          },
          [
            p.prefix
              ? h('span', { class: p.prefixFont === 'none' ? '' : fontClass(p.prefixFont) }, p.prefix)
              : null,
            content,
            p.showLabel
              ? h(
                  'small',
                  { 'data-font-label': '', 'aria-hidden': true },
                  p.mode === 'uniform' ? PIXEL_FONTS[current.value] : p.mode,
                )
              : null,
          ],
        )
      }
    },
  })
}

/** Literal, case-sensitive phrases. Match the longest alternative first. */
export function splitPhrases(text: string, words: string[]) {
  const list = Array.from(new Set(words))
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
  if (!list.length) return [text]
  const pattern = list.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')
  return text.split(new RegExp('(' + pattern + ')', 'g'))
}
export function makeParagraph(inverse: boolean) {
  return defineComponent({
    name: inverse ? 'PixelParagraphInverse' : 'PixelParagraph',
    props: {
      text: { type: String, required: true },
      as: { type: String as PropType<'p' | 'span' | 'div'>, default: 'p' },
      className: String,
      pixelWords: Array as PropType<string[]>,
      plainWords: Array as PropType<string[]>,
      pixelFont: font,
      font,
      plainFont: String as PropType<'mono' | 'sans'>,
      pixelWordClassName: String,
      plainWordClassName: String,
    },
    setup(p) {
      return () => {
        const words = (inverse ? p.plainWords : p.pixelWords) ?? []
        return h(
          p.as,
          { class: ['cu-pixel-paragraph', p.className] },
          splitPhrases(p.text, words).map((segment, i) => {
            if (!segment) return null
            if (!inverse && !(i % 2)) return segment
            const plain = inverse && i % 2
            return h(
              'span',
              {
                class: plain
                  ? [fontClass(p.plainFont ?? 'sans'), p.plainWordClassName]
                  : [fontClass(p.pixelFont ?? p.font ?? 'square'), p.pixelWordClassName],
              },
              segment,
            )
          }),
        )
      }
    },
  })
}
