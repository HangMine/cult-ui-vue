var e=`import { withNativeAttrs } from '../shared/native-attrs'
import {
  defineComponent,
  h,
  mergeProps,
  ref,
  watch,
  computed,
  onBeforeUnmount,
  type PropType,
  type CSSProperties,
  type Ref,
} from 'vue'
import { useElementSize } from '@vueuse/core'
import { Primitive } from 'reka-ui'
import { useEffectTheme } from '../shared/effect-theme'
import { useReducedMotion, useVisible } from '../shared/motion'
import type { mountMetal, MetalState } from '../shared/metal/runtime'

type TargetNode = Element | { $el: unknown } | null
type Target = string | TargetNode | Readonly<Ref<TargetNode>> | { current: TargetNode }
function resolveTarget(value: Target) {
  let target: TargetNode
  if (typeof value === 'string') {
    try {
      target = document.querySelector(value)
    } catch {
      return null
    }
  } else if (value instanceof Element || (value && '$el' in value)) target = value
  else if (value && 'current' in value) target = value.current
  else target = value?.value ?? null
  if (target && '$el' in target) return target.$el instanceof HTMLElement ? target.$el : null
  return target instanceof HTMLElement ? target : null
}
const positive = (n: number | undefined, base: number) => (n && Number.isFinite(n) && n > 0 ? n : base)

function metal(icon: boolean) {
  return withNativeAttrs(
    'button',
    defineComponent({
      name: icon ? 'MetalIconButton' : 'MetalButton',
      inheritAttrs: false,
      props: {
        preset: { type: String as PropType<'chromatic' | 'gold' | 'silver'>, default: 'chromatic' },
        paused: Boolean,
        theme: { type: String as PropType<'auto' | 'light' | 'dark'>, default: 'auto' },
        variant: String,
        metalVariant: {
          type: String as PropType<'button' | 'circle'>,
          default: icon ? 'circle' : 'button',
        },
        size: String,
        asChild: Boolean,
        borderRadius: [String, Number],
        disableGlow: Boolean,
        metalFxStyle: Object as PropType<CSSProperties>,
        metalFxClassName: String,
        ringCssPx: Number,
        shaderScale: Number,
        strength: { type: Number, default: 0.9 },
        scale: Number,
        reflectionTargets: Array as PropType<Target[]>,
        normalizeHostStyles: { type: Boolean, default: true },
      },
      setup(p, { attrs, slots }) {
        const root = ref<HTMLElement | null>(null),
          canvas = ref<HTMLCanvasElement | null>(null),
          glow = ref<HTMLElement | null>(null)
        const visible = useVisible(root),
          reduced = useReducedMotion(),
          theme = useEffectTheme(root, () => p.theme)
        const { width, height } = useElementSize(root)
        const ready = ref(false),
          circle = computed(() => p.metalVariant === 'circle')
        const radius = computed(() =>
          typeof p.borderRadius === 'number'
            ? p.borderRadius + 'px'
            : (p.borderRadius ?? (circle.value ? '50%' : '999px')),
        )
        const state = computed<MetalState | null>(() => {
          const el = root.value
          if (!el || !width.value || !height.value) return null
          const w = Math.round(width.value),
            h = Math.round(height.value)
          const scale = positive(p.scale, 1)
          const half = Math.min(w, h) / 2
          const raw = radius.value.endsWith('%')
            ? half
            : parseFloat(getComputedStyle(el).borderTopLeftRadius)
          const targets =
            theme.value === 'dark'
              ? (p.reflectionTargets ?? []).map(resolveTarget).filter((el): el is HTMLElement => !!el)
              : []
          return {
            theme: theme.value,
            preset: p.preset === 'gold' || p.preset === 'silver' ? p.preset : 'chromatic',
            glow: !p.disableGlow,
            circle: circle.value,
            width: w,
            height: h,
            scale,
            radius: circle.value
              ? half
              : Math.max(0, Math.min(Number.isFinite(raw) ? raw : half, half)),
            shaderScale: positive(p.shaderScale, (circle.value ? 1.3 : 1.6) * scale),
            stroke: Math.min(half, positive(p.ringCssPx, (circle.value ? 2 : 1) * scale)),
            strength: Math.min(1, Math.max(0, p.strength)),
            paused: p.paused || reduced.value,
            visible: visible.value,
            targets,
          }
        })
        let runtime: ReturnType<typeof mountMetal> | undefined
        watch(
          state,
          async (value, old, cleanup) => {
            if (!value) {
              runtime?.suspend()
              return
            }
            if (runtime) {
              runtime.update(value)
              return
            }
            if (!value.visible) return
            let live = true
            cleanup(() => {
              live = false
            })
            try {
              const { mountMetal } = await import('../shared/metal/runtime')
              if (!live || !root.value || !canvas.value || !glow.value) return
              runtime = mountMetal(
                root.value,
                canvas.value,
                glow.value,
                () => {
                  ready.value = true
                },
                value,
              )
            } catch {
              ready.value = false
            }
          },
          { flush: 'post' },
        )
        onBeforeUnmount(() => runtime?.dispose())
        function move(e: PointerEvent) {
          if (ready.value || p.paused || reduced.value) return
          const el = e.currentTarget as HTMLElement,
            b = el.getBoundingClientRect()
          const x = (e.clientX - b.left) / b.width,
            y = (e.clientY - b.top) / b.height
          el.style.setProperty('--cu-mx', 100 * x + '%')
          el.style.setProperty('--cu-my', 100 * y + '%')
          el.style.setProperty('--cu-tilt', Math.atan2(y - 0.5, x - 0.5) + 'rad')
        }
        return () => {
          const style = {
            '--cu-beam-radius': radius.value,
            '--mfx-radius': (state.value?.radius ?? 0) + 'px',
            '--mfx-strength': p.strength,
            '--cu-metal-width': positive(p.ringCssPx, 2.6) + 'px',
            '--cu-metal-strength': p.strength,
            '--cu-metal-scale': positive(p.shaderScale ?? p.scale, 1),
            '--cu-metal-state': p.paused || reduced.value ? 'paused' : 'running',
            borderRadius: radius.value,
            ...p.metalFxStyle,
          }
          return h(
            'span',
            {
              ref: root,
              class: ['cu-metal-fx-root', p.metalFxClassName],
              style,
              'data-normalize': p.normalizeHostStyles,
              'data-preset': p.preset,
              'data-metal-renderer': ready.value ? 'webgl' : 'css',
              'data-variant': p.metalVariant,
              'data-surface': p.variant ?? 'default',
              'data-shape': circle.value ? 'circle' : 'pill',
              'data-metal-theme': theme.value,
              'data-paused': p.paused || reduced.value,
            },
            [
              h('canvas', { ref: canvas, class: 'cu-metal-fx-canvas', 'aria-hidden': true }),
              h('span', { class: 'cu-metal-fx-inner', 'aria-hidden': true }),
              h('span', { ref: glow, class: 'cu-metal-glow', 'aria-hidden': true }),
              h('span', { class: 'cu-metal-fx-content' }, [
                h(
                  Primitive,
                  mergeProps(
                    {
                      as: 'button',
                      asChild: p.asChild,
                      type: p.asChild ? undefined : 'button',
                      class: ['cu-press cu-metal cu-chrome-button'],
                      'data-variant': p.variant,
                      'data-size': p.size ?? (icon ? 'icon-sm' : 'default'),
                      'data-preset': p.preset,
                      'data-glow': !p.disableGlow,
                      onPointermove: move,
                    },
                    attrs,
                  ),
                  slots,
                ),
              ]),
            ],
          )
        }
      },
    }),
  )
}
export const MetalButton = metal(false)
export const MetalIconButton = metal(true)
`;export{e as default};