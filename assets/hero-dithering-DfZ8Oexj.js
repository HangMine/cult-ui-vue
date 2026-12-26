var e=`import {
  ditheringFragmentShader,
  DitheringShapes,
  DitheringTypes,
  type DitheringShape,
} from '@paper-design/shaders'
import { sizing, shaderColor } from '../shared/shader'
import { createShaderHero } from '../shared/create-shader-hero'

export { AISDKIcon, NextjsIcon } from '../shared/hero-icons'
export type {
  HeroTechItem as HeroDitheringTechItem,
  HeroCTAProps as HeroDitheringCTAProps,
  HeroRootProps as HeroDitheringRootProps,
  HeroHeadingProps as HeroDitheringHeadingProps,
  HeroDescriptionProps as HeroDitheringDescriptionProps,
  HeroActionsProps as HeroDitheringActionsProps,
  HeroBadgesProps as HeroDitheringBadgesProps,
  HeroVisualProps as HeroDitheringVisualProps,
  HeroMobileVisualProps as HeroDitheringMobileVisualProps,
  ShaderHeroProps as HeroDitheringProps,
} from '../shared/create-shader-hero'

export const {
  Hero: HeroDithering,
  useHero: useHeroDithering,
  Root: HeroDitheringRoot,
  Container: HeroDitheringContainer,
  Content: HeroDitheringContent,
  Heading: HeroDitheringHeading,
  Description: HeroDitheringDescription,
  Actions: HeroDitheringActions,
  CTA: HeroDitheringCTA,
  Badges: HeroDitheringBadges,
  Visual: HeroDitheringVisual,
  MobileVisual: HeroDitheringMobileVisual,
} = /* @__PURE__ */ createShaderHero({
  name: 'HeroDithering',
  slug: 'hero-dithering',
  desktop: {
    width: 1280,
    height: 720,
    colorBack: '#000000',
    colorFront: '#00b3ff',
    shape: 'swirl',
    type: '4x4',
    size: 2,
    speed: 1,
    scale: 0.6,
  },
  mobile: {
    colorBack: '#00000000',
    colorFront: '#00b3ff',
    shape: 'swirl',
    size: 2,
    speed: 0.85,
    scale: 0.52,
    type: '4x4',
    style: { height: '100%', width: '100%' },
  },
  fragment: ditheringFragmentShader,
  fallback: 'repeating-radial-gradient(circle at 40% 68%,#0ac4ff 0 2px,#081924 2px 6px)',

  uniforms: (p) => ({
    ...sizing(p),
    u_colorBack: shaderColor(p.colorBack ?? '#ffffff00'),
    u_colorFront: shaderColor(p.colorFront ?? '#00b3ff'),
    u_shape: DitheringShapes[p.shape as DitheringShape] ?? DitheringShapes.swirl,
    u_type: DitheringTypes[p.type ?? '4x4'],
    u_pxSize: p.size ?? 2,
  }),
})
`;export{e as default};