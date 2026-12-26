import {
  type Slot,
  type SlotsType,
  computed,
  defineComponent,
  h,
  inject,
  provide,
  toRaw,
  type InjectionKey,
  type ComputedRef,
  type Component,
  type VNodeChild,
  type VNode,
} from 'vue'
import { ArrowUpRight } from '@lucide/vue'
import { part } from './primitive'
import { AISDKIcon, NextjsIcon } from './hero-icons'
import HeroSurface from './HeroSurface.vue'
import type { HeroShaderParams, HeroShader } from './hero-shader'

export interface HeroTechItem {
  name: string
  version?: string
  icon?: Component
}
export interface HeroCTAProps {
  label: VNodeChild
  href: string
  target?: string
  rel?: string
  onClick?: (e: MouseEvent) => void
  className?: string
  buttonClassName?: string
}
export interface HeroHeadingProps {
  title?: VNodeChild
  subtitle?: VNodeChild
  headingClassName?: string
}
export interface HeroDescriptionProps {
  description?: VNodeChild
  descriptionClassName?: string
}
export interface HeroActionsProps {
  showCta?: boolean
  ctaProps?: Partial<HeroCTAProps>
  renderCta?: (cta: VNode) => VNodeChild
}
export interface HeroBadgesProps {
  showBadges?: boolean
  techStack?: HeroTechItem[]
  renderBadge?: (tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild
}
export interface HeroVisualProps {
  desktopShaderProps?: HeroShaderParams
  desktopClassName?: string
}
export interface HeroMobileVisualProps {
  mobileShaderProps?: HeroShaderParams
}
export interface HeroRootProps
  extends
    HeroHeadingProps,
    HeroDescriptionProps,
    HeroActionsProps,
    HeroBadgesProps,
    HeroVisualProps,
    HeroMobileVisualProps,
    HeroShaderParams {
  srTitle?: string
}
export interface ShaderHeroProps extends HeroRootProps {
  containerClassName?: string
  contentClassName?: string
  headingWrapClassName?: string
  descriptionWrapClassName?: string
  ctaWrapClassName?: string
  badgesWrapClassName?: string
  visualClassName?: string
  mobileVisualClassName?: string
}
export interface HeroState extends HeroRootProps {
  mergedDesktopShaderProps: HeroShaderParams
  mergedMobileShaderProps: HeroShaderParams
  mergedCtaProps: HeroCTAProps
}
const defaults: HeroCTAProps = {
  label: 'Explore the collection',
  href: '#/lightboard',
  target: '_self',
  rel: 'noopener noreferrer',
}
const badges: HeroTechItem[] = [
  { name: 'Vue', version: '3', icon: NextjsIcon },
  { name: 'WebGL', version: '2', icon: AISDKIcon },
]
const shaderKeys = [
  'width',
  'height',
  'image',
  'colorBack',
  'colorFront',
  'colorTint',
  'colors',
  'shape',
  'type',
  'size',
  'speed',
  'frame',
  'scale',
  'fit',
  'rotation',
  'originX',
  'originY',
  'offsetX',
  'offsetY',
  'repetition',
  'softness',
  'shiftRed',
  'shiftBlue',
  'distortion',
  'contour',
  'angle',
  'noise',
  'innerGlow',
  'outerGlow',
  'minPixelRatio',
  'maxPixelCount',
  'density',
  'angle1',
  'angle2',
  'length',
  'edges',
  'blur',
  'fadeIn',
  'fadeOut',
  'gradient',
  'radius',
  'focalDistance',
  'focalAngle',
  'falloff',
  'mixing',
  'distortionShift',
  'distortionFreq',
  'grainMixer',
  'grainOverlay',
  'worldWidth',
  'worldHeight',
] as const
const baseKeys = [
  'srTitle',
  'title',
  'subtitle',
  'description',
  'showCta',
  'ctaProps',
  'renderCta',
  'showBadges',
  'techStack',
  'renderBadge',
  'desktopShaderProps',
  'mobileShaderProps',
  'headingClassName',
  'descriptionClassName',
  'desktopClassName',
  ...shaderKeys,
] as const
function resolve(p: HeroRootProps, definition: HeroShader): HeroState {
  const overrides = Object.fromEntries(
    shaderKeys.filter((k) => p[k] !== undefined).map((k) => [k, p[k]]),
  )
  return {
    srTitle: p.srTitle ?? (typeof p.title === 'string' ? p.title : 'Mint Fold'),
    title: p.title ?? 'Mint Fold',
    subtitle: p.subtitle ?? 'Light in motion.',
    description:
      p.description ??
      'Explore interactive effects for Vue. Bring your own colors, graphics and motion.',
    showCta: p.showCta ?? true,
    showBadges: p.showBadges ?? true,
    techStack: p.techStack ?? badges,
    renderCta: p.renderCta,
    renderBadge: p.renderBadge,
    mergedCtaProps: { ...defaults, ...p.ctaProps },
    mergedDesktopShaderProps: { ...definition.desktop, ...overrides, ...p.desktopShaderProps },
    mergedMobileShaderProps: { ...definition.mobile, ...overrides, ...p.mobileShaderProps },
  }
}
// Each hero has an independent injection key, even when different variants are nested.
export function createShaderHero(definition: HeroShader) {
  const { name, slug } = definition
  const key: InjectionKey<ComputedRef<HeroState>> = Symbol(name)
  const useHero = () => {
    const state = inject(key)
    if (!state) throw new Error('This part requires a parent ' + name + 'Root.')
    return state
  }
  const Root = defineComponent(
    (p: HeroRootProps, { slots }) => {
      const state = computed(() => resolve(p, definition))
      provide(key, state)
      return () => (
        <section aria-label={state.value.srTitle} class="cu-hero" data-slot={slug} data-kind={slug}>
          {slots.default?.(state.value)}
        </section>
      )
    },
    {
      name: name + 'Root',
      slots: Object as SlotsType<{ default?: Slot<HeroState> }>,
      props: [...baseKeys],
    },
  )
  const Container = part(name + 'Container', 'div', 'cu-hero-container', {
    'data-slot': slug + '-container',
  })
  const Content = part(name + 'Content', 'div', 'cu-hero-content', { 'data-slot': slug + '-content' })
  const Heading = defineComponent(
    (p: HeroHeadingProps, { slots }) => {
      const state = useHero()
      return () => (
        <div data-slot={slug + '-heading'}>
          <h2 class={['cu-hero-title', p.headingClassName]}>
            {slots.default?.() ?? (
              <>
                <span>{slots.title?.() ?? p.title ?? state.value.title}</span>
                <span>{slots.subtitle?.() ?? p.subtitle ?? state.value.subtitle}</span>
              </>
            )}
          </h2>
        </div>
      )
    },
    {
      name: name + 'Heading',
      slots: Object as SlotsType<{ default?: Slot; title?: Slot; subtitle?: Slot }>,
      props: ['title', 'subtitle', 'headingClassName'],
    },
  )
  const Description = defineComponent(
    (p: HeroDescriptionProps, { slots }) => {
      const state = useHero()
      return () => (
        <div data-slot={slug + '-description'}>
          <div class={['cu-hero-description', p.descriptionClassName]}>
            {slots.default?.() ?? p.description ?? state.value.description}
          </div>
        </div>
      )
    },
    {
      name: name + 'Description',
      slots: Object as SlotsType<{ default?: Slot }>,
      props: ['description', 'descriptionClassName'],
    },
  )
  const CTA = defineComponent(
    (p: Partial<HeroCTAProps>, { slots }) =>
      () => {
        const link = { ...defaults, ...p }
        return (
          <a
            class={['cu-action', 'cu-hero-link', p.className, p.buttonClassName]}
            data-slot={slug + '-cta'}
            href={link.href}
            target={link.target}
            rel={link.rel}
            onClick={link.onClick}
          >
            {slots.default?.() ?? link.label}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )
      },
    {
      name: name + 'CTA',
      slots: Object as SlotsType<{ default?: Slot }>,
      props: ['label', 'href', 'target', 'rel', 'onClick', 'className', 'buttonClassName'],
    },
  )
  const Actions = defineComponent(
    (p: HeroActionsProps, { slots }) => {
      const state = useHero()
      return () => {
        if (!(p.showCta ?? state.value.showCta)) return null
        const options = { ...state.value.mergedCtaProps, ...p.ctaProps }
        const cta = <CTA {...options} />
        const render = p.renderCta ?? state.value.renderCta
        return (
          <div class="cu-hero-actions" data-slot={slug + '-actions'}>
            {slots.default ? slots.default({ cta, options }) : render ? render(cta) : cta}
          </div>
        )
      }
    },
    {
      name: name + 'Actions',
      slots: Object as SlotsType<{ default?: Slot<{ cta: VNode; options: HeroCTAProps }> }>,
      props: ['showCta', 'ctaProps', 'renderCta'],
    },
  )
  const Badges = defineComponent(
    (p: HeroBadgesProps, { slots }) => {
      const state = useHero()
      return () => {
        const list = p.techStack ?? state.value.techStack ?? []
        if (!(p.showBadges ?? state.value.showBadges) || !list.length) return null
        const render = p.renderBadge ?? state.value.renderBadge
        return (
          <div class="cu-hero-tags" data-slot={slug + '-badges'}>
            {list.map((tech, index) => {
              const Icon = tech.icon && toRaw(tech.icon)
              const badge = (
                <span key={tech.name} class="cu-hero-tag">
                  {Icon && h(Icon, { 'aria-hidden': true })}
                  {tech.name}
                  {tech.version && <small>{tech.version}</small>}
                </span>
              )
              return slots.default
                ? slots.default({ tech, index, badge })
                : render
                  ? render(tech, index, badge)
                  : badge
            })}
          </div>
        )
      }
    },
    {
      name: name + 'Badges',
      slots: Object as SlotsType<{
        default?: Slot<{ tech: HeroTechItem; index: number; badge: VNode }>
      }>,
      props: ['showBadges', 'techStack', 'renderBadge'],
    },
  )
  function makeVisual(mobile: boolean) {
    return defineComponent(
      (p: HeroVisualProps & HeroMobileVisualProps, { slots }) => {
        const state = useHero()
        const options = computed(() =>
          mobile
            ? { ...state.value.mergedMobileShaderProps, ...p.mobileShaderProps }
            : { ...state.value.mergedDesktopShaderProps, ...p.desktopShaderProps },
        )
        return () => (
          <div
            class={mobile ? 'cu-hero-mobile' : 'cu-hero-visual'}
            data-slot={slug + (mobile ? '-mobile' : '-visual')}
            aria-hidden="true"
          >
            <div class={['cu-hero-effect', p.desktopClassName]}>
              {slots.default?.({ options: options.value }) ?? (
                <HeroSurface shader={definition} options={options.value} />
              )}
            </div>
          </div>
        )
      },
      {
        name: name + (mobile ? 'MobileVisual' : 'Visual'),
        slots: Object as SlotsType<{ default?: Slot<{ options: HeroShaderParams }> }>,
        props: ['desktopShaderProps', 'desktopClassName', 'mobileShaderProps'],
      },
    )
  }
  const Visual = makeVisual(false),
    MobileVisual = makeVisual(true)
  const Hero = defineComponent(
    (p: ShaderHeroProps, { slots }) =>
      () => {
        const {
          containerClassName,
          contentClassName,
          headingWrapClassName,
          descriptionWrapClassName,
          ctaWrapClassName,
          badgesWrapClassName,
          visualClassName,
          mobileVisualClassName,
          ...base
        } = p
        return (
          <Root {...base}>
            <Container class={containerClassName}>
              <Content class={contentClassName}>
                <Heading
                  class={headingWrapClassName}
                  headingClassName={base.headingClassName}
                  v-slots={{ title: slots.title, subtitle: slots.subtitle }}
                />
                <Description
                  class={descriptionWrapClassName}
                  descriptionClassName={base.descriptionClassName}
                  v-slots={{ default: slots.description }}
                />
                <Actions class={ctaWrapClassName} v-slots={{ default: slots.cta }} />
                <Badges class={badgesWrapClassName} v-slots={{ default: slots.badge }} />
                {slots.default?.()}
              </Content>
              <Visual
                class={visualClassName}
                desktopClassName={base.desktopClassName}
                v-slots={{ default: slots.visual }}
              />
            </Container>
            <MobileVisual class={mobileVisualClassName} v-slots={{ default: slots.mobileVisual }} />
          </Root>
        )
      },
    {
      name,
      slots: Object as SlotsType<{
        title?: Slot
        subtitle?: Slot
        description?: Slot
        cta?: Slot<{ cta: VNode; options: HeroCTAProps }>
        badge?: Slot<{ tech: HeroTechItem; index: number; badge: VNode }>
        default?: Slot
        visual?: Slot<{ options: HeroShaderParams }>
        mobileVisual?: Slot<{ options: HeroShaderParams }>
      }>,
      props: [
        ...baseKeys,
        'containerClassName',
        'contentClassName',
        'headingWrapClassName',
        'descriptionWrapClassName',
        'ctaWrapClassName',
        'badgesWrapClassName',
        'visualClassName',
        'mobileVisualClassName',
      ],
    },
  )
  return {
    Hero,
    Root,
    Container,
    Content,
    Heading,
    Description,
    Actions,
    CTA,
    Badges,
    Visual,
    MobileVisual,
    useHero,
  }
}
