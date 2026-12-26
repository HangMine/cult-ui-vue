import { readFileSync } from 'node:fs'
const sources = JSON.parse(readFileSync('catalog/type-sources.json', 'utf8'))
const api = JSON.parse(readFileSync('catalog/api-upstream.json', 'utf8')).entries

const types = {
  PollWidgetMode: "'inline' | 'popover' | 'dialog'",
  PollWidgetAnimationPhase: "'idle' | 'voting' | 'results' | 'success'",
  FeatureVotingValue: 'Record<string,number>',
  VoteTallyValue: 'Record<string,number>',
  UseTimerReturn: 'ReturnType<@useTimer>',
  UseGridBeamResult: 'ReturnType<@useGridBeam>',
  PolishedSelectItem: "NonNullable<HaloSelectProps['items']>[number]",
  HaloSegmentedItem: "NonNullable<HaloSegmentedProps['items']>[number]",
  HaloToggleGroupItem: "NonNullable<HaloToggleGroupProps['items']>[number]",
  HaloTabsVariant: "'underline' | 'pill'",
  IRepeatedTextAnimationProps: '{delay:number;texts:string[]}',
}
const aliases = {
  FeatureCarouselItem: 'OnboardingFeatureCarouselItem',
  OnboardingRoot: 'Onboarding',
  AppleStudioDisplay: 'AppleProDisplayXDR',
  IPhone: 'IPhone17ProMax',
  ITypewriter: 'Typewriter',
  ITextAnimation: 'AnimatedContainer',
  Heading: 'GradientHeading',
}
const duplicates = {
  'prompt-composer': { AiBlobWarpAvatarProps: null },
  'halo-search': { AiBlobWarpAvatarProps: null },
  'halo-toast': { RimVariant: null },
  'texture-button': { UnifiedButtonProps: 'TextureButtonProps' },
  'bg-animate-button': { UnifiedButtonProps: 'BgAnimateButtonProps' },
  'svg-shapes-animated': {
    ShapeSvgProps: 'AnimatedShapeSvgProps',
    CrosshairReticleSvgProps: 'AnimatedCrosshairReticleSvgProps',
    ShapeShapeFlip: 'AnimatedShapeShapeFlip',
  },
  'type-animate': { IRepeatedTextAnimationProps: null },
  'pixel-heading-word': { PixelHeadingProps: 'PixelHeadingWordProps' },
  onboarding: {
    FeatureCarouselProps: 'OnboardingFeatureCarouselProps',
    FeatureCarouselItemProps: 'OnboardingFeatureCarouselItemProps',
  },
}
export function publicTypes(id, component, module, imports) {
  const out = [],
    declared = new Set(),
    map = new Map()
  for (const name of imports.split(', ')) {
    const [source, alias = source] = name.split(' as ')
    map.set(alias, source)
  }
  function reference(name) {
    const resolved = name.split('.')[0]
    if (!map.has(resolved)) throw new Error('Unknown component ' + id + ' ' + name)
    return "typeof import('" + module + "')." + name.replace(resolved, map.get(resolved))
  }
  for (const [location, names] of Object.entries(sources[id] ?? {})) {
    const from =
      location === 'self'
        ? module
        : location.includes('/')
          ? '../' + location.replace(/\.tsx?$/, '')
          : location
    out.push('export type { ' + names.join(', ') + " } from '" + from + "'")
    for (const n of names) declared.add(n.split(' as ').at(-1))
  }
  let inferred = false
  for (const name of api[id]?.types ?? []) {
    if (declared.has(name)) continue
    let expr = types[name]?.replace(/@(\w+)/g, (_, key) => reference(key))
    if (!expr && name.endsWith('Props')) {
      let key = name.slice(0, -5)
      if (key === 'UnifiedButton') key = component
      if (key.startsWith('OSSSection') && key !== 'OSSSection')
        key = key.replace('OSSSection', 'OSSSectionComponents.')
      if (!map.has(key)) key = aliases[key] ?? key
      expr = 'PublicProps<' + reference(key) + '>'
      inferred = true
    }
    if (!expr) throw new Error('Unmapped type ' + id + '/' + name)
    declared.add(name)
    out.push('export type ' + name + ' = ' + expr)
  }
  if (inferred) out.unshift("import type { PublicProps } from '../shared/public-props'")
  if (api[id]?.main && map.has(api[id].main))
    out.push('export { ' + map.get(api[id].main) + " as default } from '" + module + "'")
  const root = []
  for (const t of declared) {
    const renamed = duplicates[id]?.[t]
    if (renamed !== null) root.push(renamed ? t + ' as ' + renamed : t)
  }
  return { entry: out.length ? out.join('\n') + '\n' : '', root }
}
