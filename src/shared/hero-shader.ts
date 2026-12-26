import type { CSSProperties } from 'vue'
import type {
  ColorPanelsParams,
  DitheringParams,
  HeatmapParams,
  LiquidMetalParams,
  StaticRadialGradientParams,
  ShaderMountUniforms,
} from '@paper-design/shaders'

export type HeroShaderParams = Partial<
  ColorPanelsParams &
    Omit<DitheringParams, 'shape'> &
    HeatmapParams &
    Omit<LiquidMetalParams, 'shape'> &
    StaticRadialGradientParams
> & {
  shape?: DitheringParams['shape'] | LiquidMetalParams['shape']
  width?: number | string
  height?: number | string
  maxPixelCount?: number
  minPixelRatio?: number
  style?: CSSProperties
}
export interface HeroShader {
  name: string
  slug: string
  desktop: HeroShaderParams
  mobile: HeroShaderParams
  fragment: string
  bundledFragment?: string
  fallback: string
  maskUrl?: string
  uniforms: (params: HeroShaderParams, mask?: HTMLImageElement) => ShaderMountUniforms
  process?: (url: string) => Promise<Blob>
}
// Reuse only the bundled mask. Caller-supplied images are never retained in a global cache.
const masks = new WeakMap<HeroShader, Promise<HTMLImageElement>>()
export function prepareHeroMask(shader: HeroShader, source: string) {
  const cache = source === shader.desktop.image
  const previous = cache && masks.get(shader)
  if (previous) return previous
  const pending = decode()
  if (cache) masks.set(shader, pending)
  return pending
  async function decode() {
    try {
      if (cache && shader.maskUrl) {
        const image = new Image()
        image.src = shader.maskUrl
        await image.decode()
        return image
      }
      const blob = await shader.process!(source)
      const url = URL.createObjectURL(blob)
      try {
        const image = new Image()
        image.src = url
        await image.decode()
        return image
      } finally {
        URL.revokeObjectURL(url)
      }
    } catch (e) {
      if (cache) masks.delete(shader)
      throw e
    }
  }
}
