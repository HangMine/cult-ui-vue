import type { GradientType } from './gradients'
export interface FractalGridProps {
  dotSize?: number
  dotSpacing?: number
  dotOpacity?: number
  gradientAnimationDuration?: number
  mouseTrackingStiffness?: number
  mouseTrackingDamping?: number
  waveIntensity?: number
  waveRadius?: number
  gradients?: GradientType[]
  dotColor?: string
  glowColor?: string
  enableNoise?: boolean
  noiseOpacity?: number
  enableMouseGlow?: boolean
  initialPerformance?: 'low' | 'medium' | 'high'
  enableGradient?: boolean
  className?: string
}
