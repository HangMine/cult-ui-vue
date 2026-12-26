var e=`import { heatmapFragmentShader, heatmapMeta, toProcessedHeatmap } from '@paper-design/shaders'
import { sizing, shaderColor, colorList } from '../shared/shader'
import { createShaderHero } from '../shared/create-shader-hero'
import { mintHeat } from '../shared/mint-heat'
import mark from '../assets/mint-fold.svg'
import maskUrl from '../assets/heatmap-mask.png'
export { AISDKIcon, NextjsIcon } from '../shared/hero-icons'
export type {
  HeroTechItem as HeroHeatmapTechItem,
  HeroCTAProps as HeroHeatmapCTAProps,
  HeroRootProps as HeroHeatmapRootProps,
  HeroHeadingProps as HeroHeatmapHeadingProps,
  HeroDescriptionProps as HeroHeatmapDescriptionProps,
  HeroActionsProps as HeroHeatmapActionsProps,
  HeroBadgesProps as HeroHeatmapBadgesProps,
  HeroVisualProps as HeroHeatmapVisualProps,
  HeroMobileVisualProps as HeroHeatmapMobileVisualProps,
  ShaderHeroProps as HeroHeatmapProps,
} from '../shared/create-shader-hero'
export type { HeroShaderParams as HeroHeatmapShaderOverrides } from '../shared/hero-shader'
export const {
  Hero: HeroHeatmap,
  useHero: useHeroHeatmap,
  Root: HeroHeatmapRoot,
  Container: HeroHeatmapContainer,
  Content: HeroHeatmapContent,
  Heading: HeroHeatmapHeading,
  Description: HeroHeatmapDescription,
  Actions: HeroHeatmapActions,
  CTA: HeroHeatmapCTA,
  Badges: HeroHeatmapBadges,
  Visual: HeroHeatmapVisual,
  MobileVisual: HeroHeatmapMobileVisual,
} = /* @__PURE__ */ createShaderHero({
  name: 'HeroHeatmap',
  slug: 'hero-heatmap',
  desktop: {
    width: 1280,
    height: 720,
    image: mark,
    fit: 'contain',
    colors: ['#08084a', '#083bfe', '#01b9ed', '#00f2ac', '#47ffad', '#b7ffd0', '#fffed1'],
    colorBack: '#040618',
    contour: 0.5,
    angle: 0,
    noise: 0,
    innerGlow: 0.5,
    outerGlow: 0.5,
    speed: 0.58,
    scale: 0.93,
  },
  mobile: {
    image: mark,
    fit: 'contain',
    colors: ['#08084a', '#083bfe', '#01b9ed', '#00f2ac', '#47ffad', '#b7ffd0', '#fffed1'],
    colorBack: '#00000000',
    contour: 0.5,
    angle: 0,
    noise: 0,
    innerGlow: 0.4,
    outerGlow: 0.35,
    speed: 0.58,
    scale: 0.88,
    style: { height: '100%', width: '100%' },
  },
  fragment: heatmapFragmentShader,
  bundledFragment: mintHeat,
  maskUrl,
  fallback: 'radial-gradient(#fffed1,#00f2ac,#0846fb,#040618)',
  process: async (url) => (await toProcessedHeatmap(url)).blob,
  uniforms: (p, mask) => ({
    ...sizing(p),
    u_colorBack: shaderColor(p.colorBack ?? '#ffffff00'),
    ...colorList(p.colors ?? [], heatmapMeta.maxColorCount),
    u_contour: p.contour ?? 0.5,
    u_angle: p.angle ?? 0,
    u_noise: p.noise ?? 0,
    u_innerGlow: p.innerGlow ?? 0.5,
    u_outerGlow: p.outerGlow ?? 0.5,
    u_image: mask,
  }),
})
`;export{e as default};