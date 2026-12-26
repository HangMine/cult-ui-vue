import { glyph } from './artwork'
import { defineComponent } from 'vue'
export const sizeConfig = {
  xs: { width: 160, height: 72, iconSize: 24, plusSize: 12 },
  sm: { width: 200, height: 88, iconSize: 32, plusSize: 16 },
  md: { width: 280, height: 124, iconSize: 48, plusSize: 22 },
  lg: { width: 400, height: 176, iconSize: 64, plusSize: 28 },
}

export const contour =
  'M88,168c-44.18,0-80-35.82-80-80S43.82,8,88,8c17.57,0,33.78,5.66,46.97,15.26,12.22,8.9,25.94,16.74,41.03,16.74h0c15.09,0,28.81-7.84,41.03-16.74C230.22,13.66,246.43,8,264,8c44.18,0,80,35.82,80,80s-35.82,80-80,80c-17.57,0-33.78-5.66-46.97-15.26-12.22-8.9-25.94-16.74-41.03-16.74h0c-15.09,0-28.81,7.84-41.03,16.74C121.78,162.34,105.57,168,88,168Z'
// Keep the legacy component names for existing named imports.
export const NextLogo = defineComponent(() => () => glyph('Stack'), { name: 'NextLogo' })
export const VercelLogo = defineComponent(() => () => glyph('Bloom'), { name: 'VercelLogo' })
