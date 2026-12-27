import type { PreparedDemo, InstallMode, Framework } from './demo'
import type { Entry } from './catalog'
import { sourceImport } from './usage.ts'

/** Short examples should only need Vue and the selected component. The full
 * demo can also use icons, media and other components from the registry. */
type Starter = string | { template: string; script: string }

const image = `const image = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">' +
  '<rect width="480" height="270" fill="#17483e"/>' +
  '<circle cx="240" cy="135" r="100" fill="#95ffca"/></svg>'
)`
const video = (player: string) => ({
  script: `import { ref, onBeforeUnmount } from 'vue'

const src = ref('')
function select(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  URL.revokeObjectURL(src.value)
  src.value = URL.createObjectURL(file)
}
onBeforeUnmount(() => URL.revokeObjectURL(src.value))`,
  template: `<input type="file" accept="video/*" @change="select" />
  ${player}`,
})
const voting = (name: string) => `<${name}>
    <${name}Group>
      <${name}Item value="dark">
        <${name}Trigger>Vote <${name}Count /></${name}Trigger>
        <${name}Title>Dark mode</${name}Title>
      </${name}Item>
    </${name}Group>
  </${name}>`

const poll = (name: string, options: string) => `<${name}
    question="Pick a layout"
    ${options}
    :options="[{ id: 'grid', label: 'Grid' }, { id: 'list', label: 'List' }]"
  />`

const starters: Record<string, Starter> = {
  lightboard: `<LightBoard
    text="HELLO VUE"
    :rows="8"
    :update-interval="82"
  />`,
  'choice-poll': poll('ChoicePoll', ':multiple="false"'),
  'feature-poll': poll('FeaturePoll', 'multiple'),
  'poll-widget': poll('PollWidget', 'mode="popover"'),
  'terminal-animation': {
    script: `const tabs = [{
  label: 'build',
  command: 'pnpm build',
  lines: [{ text: 'Build complete.', color: '#73edb9' }],
}]`,
    template: '<TerminalAnimationRoot :tabs="tabs" always-dark />',
  },
  'kanban-board': `<KanbanBoard
    :default-columns="[
      { id: 'todo', status: 'todo', title: 'To do',
        cards: [{ id: 'docs', title: 'Update the guide' }] },
      { id: 'done', status: 'done', title: 'Done', cards: [] },
    ]"
  />`,
  'collab-toolbar': `<CollabToolbar
    :groups="[['desktop', 'phone'], 'avatars', ['chat', 'layers']]"
    :avatars="[{ name: 'Alex', color: '#25826f' }]"
  />`,
  'popover-form': `<PopoverForm title="New note" show-close-button>
    <template #default="{ close }">
      <textarea aria-label="Note" placeholder="Write a note" />
      <button @click="close">Close</button>
    </template>
  </PopoverForm>`,
  'mock-browser-window': `<BrowserWindow variant="safari" url="studio.example">
    <div style="padding: 64px">Hello Vue</div>
  </BrowserWindow>`,
  'mac-screen': { script: image, template: '<MacScreen :gif-url="image" alt="Mint circle" />' },
  'texture-overlay': `<div style="position: relative; padding: 80px; background: #92e5c8">
    <TextureOverlay texture="grid" />
    Grid texture
  </div>`,
  'bg-image-texture': `<BackgroundImageTexture variant="grid-noise" :opacity="1">
    <div style="padding: 64px">Paper study</div>
  </BackgroundImageTexture>`,
  'grid-beam': `<GridBeam active color-variant="ocean" :rows="4" :cols="5"
    style="width: min(100%, 480px); background: #0b0c10; color: white">
    <div style="padding: 72px; text-align: center">Grid beam</div>
  </GridBeam>`,
  'text-animate': '<TextAnimate text="Hello, Vue." type="whipInUp" />',
  'edge-blur': `<div style="position: relative; overflow: hidden">
    <div style="padding: 40px; font-size: 48px">Morning mist</div>
    <TopBlur contained :height="68" />
    <BottomBlur contained :height="68" />
  </div>`,
  'organic-card': `<OrganicCard>
    <OrganicCardBody>
      <OrganicCardEyebrow>Field notes</OrganicCardEyebrow>
      <OrganicCardTitle>A walk at dusk</OrganicCardTitle>
      <OrganicCardDescription>An evening in the valley.</OrganicCardDescription>
    </OrganicCardBody>
  </OrganicCard>`,
  'tweet-grid': {
    script: `const tweets = [
  {id: 'a', name: 'Alex', handle: 'alex_demo', text: 'A good example runs on its own.'},
  {id: 'b', name: 'Sam', handle: 'sam_demo', text: 'I tried it in Nuxt.'},
]`,
    template: '<TweetGrid :tweets="tweets" :columns="2" spacing="md" />',
  },
  'marketing-hero-analytics': {
    script: `import { ref } from 'vue'

const message = ref('')`,
    template: `<AnalyticsHero
    title="Your traffic this week"
    description="Use the arrow keys to explore hourly visits."
    deploy-label="Export"
    demo-label="Read logs"
    @deploy="message = 'Export requested'"
    @demo="message = 'Logs requested'"
  />
  <output>{{ message }}</output>`,
  },
  'dynamic-island': `<DynamicIslandProvider v-slot="{ state, setSize }" initial-size="large">
    <DynamicIsland id="flight">
      <button @click="setSize(state.size === 'large' ? 'medium' : 'large')">
        {{ state.size === 'large' ? 'Flight details' : 'SFO → JFK' }}
      </button>
    </DynamicIsland>
  </DynamicIslandProvider>`,
  'prompt-composer': '<PromptComposer placeholder="Ask a question" />',
  'prompt-library': `<PromptLibrary>
    <PromptLibraryTrigger />
    <PromptLibraryContent>
      <PromptLibrarySearch />
      <PromptLibraryList />
      <PromptLibraryCreateTrigger />
    </PromptLibraryContent>
    <PromptLibraryCreateDialog />
  </PromptLibrary>`,
  'ai-instructions': `<Instructions>
    <InstructionsTrigger />
    <InstructionsContent>
      <InstructionsList />
      <InstructionsCreateTrigger />
    </InstructionsContent>
    <InstructionsCreateDialog />
  </Instructions>`,
  'ai-blob-warp': '<AiBlobWarpAvatar :size="120" />',
  'halo-dropzone': '<HaloDropzone multiple accept="image/png,image/jpeg" />',
  'halo-search': '<HaloSearchInput placeholder="Search projects" />',
  'feature-voting': voting('FeatureVoting'),
  'vote-tally': voting('VoteTally'),
  timer: '<Timer size="lg" :loading="true" />',
  'halo-input': '<HaloInput aria-label="Email" placeholder="Your email" />',
  'halo-field': `<HaloField>
    <HaloFieldLabel for="team">Team</HaloFieldLabel>
    <input id="team" placeholder="Workspace name" />
    <HaloFieldDescription>Visible to your teammates.</HaloFieldDescription>
  </HaloField>`,
  'halo-toggle-group': `<HaloToggleGroup
    aria-label="Text alignment"
    default-value="left"
    :items="[{ value: 'left', label: 'Left' }, { value: 'right', label: 'Right' }]"
  />`,
  'border-beam-input':
    '<BorderBeamInput aria-label="Email" placeholder="Email" color-variant="sunset" />',
  'halo-badge': '<HaloBadge live variant="success">Online</HaloBadge>',
  'halo-progress': '<HaloProgress label="Uploading" :value="68" show-value />',
  'halo-notification': '<HaloPolishedNotification title="All changes saved" />',
  dock: `<Dock>
    <DockCard id="mail" aria-label="Mail">M</DockCard>
    <DockCard id="docs" aria-label="Documents">D</DockCard>
  </Dock>`,
  popover: `<PopoverRoot>
    <PopoverTrigger title="Details">Details</PopoverTrigger>
    <PopoverContent>Synced just now</PopoverContent>
  </PopoverRoot>`,
  'floating-panel': `<FloatingPanelRoot>
    <FloatingPanelTrigger title="New note">New note</FloatingPanelTrigger>
    <FloatingPanelContent><textarea aria-label="Note" /></FloatingPanelContent>
  </FloatingPanelRoot>`,
  'family-drawer': `<FamilyDrawerRoot>
    <FamilyDrawerTrigger>Wallet</FamilyDrawerTrigger>
    <FamilyDrawerPortal>
      <FamilyDrawerOverlay />
      <FamilyDrawerContent>
        <FamilyDrawerHeader title="Wallet" description="Recent payments" />
        <FamilyDrawerClose />
      </FamilyDrawerContent>
    </FamilyDrawerPortal>
  </FamilyDrawerRoot>`,
  'side-panel': `<SidePanel>
    <template #renderButton="{ toggle }">
      <button class="cu-side-toggle" @click="toggle">Workspace</button>
    </template>
    Recent projects
  </SidePanel>`,
  'expandable-screen': `<ExpandableScreen>
    <ExpandableScreenTrigger>Open canvas</ExpandableScreenTrigger>
    <ExpandableScreenContent aria-label="Canvas">Hello Vue</ExpandableScreenContent>
  </ExpandableScreen>`,
  onboarding: `<Onboarding :total-steps="2">
    <OnboardingStep :step="1"><OnboardingHeader title="Welcome" /></OnboardingStep>
    <OnboardingStep :step="2"><OnboardingHeader title="Ready" /></OnboardingStep>
    <OnboardingNavigation complete-label="Finish" />
  </Onboarding>`,
  'intro-disclosure': {
    script: `import { ref } from 'vue'

const open = ref(false)
const steps = [{
  title: 'Search', short_description: 'Discover',
  full_description: 'Find components by name.',
}]`,
    template: `<button @click="open = true">Tour</button>
  <IntroDisclosure v-model:open="open" :steps="steps" feature-id="search-tour" />`,
  },
  'wizard-expandable': `<WizardExpandable
    :steps="[{ id: 'team', title: 'Team' }, { id: 'done', title: 'Review' }]"
    :expanded="true"
  >
    <template #team>Choose your team</template>
    <template #done>Ready to save</template>
  </WizardExpandable>`,
  'toolbar-expandable': `<ToolbarExpandable :steps="[{ id: 'color', title: 'Color' }]">
    <template #color><input type="color" aria-label="Color" /></template>
  </ToolbarExpandable>`,
  'family-button': `<FamilyButton v-slot="{ close }">
    <button @click="close">Save changes</button>
  </FamilyButton>`,
  'neumorph-button': '<NeumorphButton intent="primary">Continue</NeumorphButton>',
  'texture-button': '<TextureButton>Save</TextureButton>',
  'bg-animate-button': '<BgAnimateButton gradient="ocean">Try it</BgAnimateButton>',
  'border-beam-button': '<BorderBeamButton color-variant="sunset">Generate</BorderBeamButton>',
  'metal-button': '<MetalButton>Publish</MetalButton>',
  'cosmic-button': '<CosmicButton as="button">Launch app</CosmicButton>',
  'organic-button': '<OrganicButton label="Add to library" />',
  'halo-button': '<HaloButton>Deploy project</HaloButton>',
  'copy-button': '<CopyButton value="npm install vue" tooltip="Copy command" />',
  'minimal-card': `<MinimalCard>
    <MinimalCardContent><MinimalCardTitle>New project</MinimalCardTitle></MinimalCardContent>
  </MinimalCard>`,
  'cutout-card': {
    script: image,
    template: `<CutoutCard>
    <CutoutCardMedia><CutoutCardImage :src="image" alt="Mint circle" /></CutoutCardMedia>
    <CutoutCardContent>Morning light</CutoutCardContent>
  </CutoutCard>`,
  },
  'texture-card': `<TextureCardStyled>
    <TextureCardHeader><TextureCardTitle>Design review</TextureCardTitle></TextureCardHeader>
    <TextureCardContent>Friday at 10:30</TextureCardContent>
  </TextureCardStyled>`,
  'shift-card': `<ShiftCard>
    <template #topContent>Subscription</template>
    <template #middleContent>Studio</template>
    <template #topAnimateContent>Unlimited projects</template>
    <template #bottomContent>Manage plan</template>
  </ShiftCard>`,
  'folded-card': `<FoldedCard>
    <FoldedCardFold />
    <FoldedCardPreview><FoldedCardGrid :rows="5" :columns="7" /></FoldedCardPreview>
    <FoldedCardFooter><FoldedCardTitle>Activity</FoldedCardTitle></FoldedCardFooter>
  </FoldedCard>`,
  'halo-card': `<HaloCard>
    <HaloCardHeader><HaloCardTitle>Production</HaloCardTitle></HaloCardHeader>
    <HaloCardContent>All systems online</HaloCardContent>
  </HaloCard>`,
  'border-beam-card': `<BorderBeamCard active color-variant="ocean">
    <BorderBeamCardHeader>
      <BorderBeamCardTitle>Background sync</BorderBeamCardTitle>
    </BorderBeamCardHeader>
  </BorderBeamCard>`,
  expandable: `<Expandable>
    <ExpandableCard>
      <ExpandableTrigger>Order details</ExpandableTrigger>
      <ExpandableContent>Arriving on Friday</ExpandableContent>
    </ExpandableCard>
  </Expandable>`,
  'illustration-comment-bubble': '<CommentBubble user="Jane">Ready to ship?</CommentBubble>',
  'bg-media': video('<BackgroundMedia v-if="src" type="video" :src="src" loop />'),
  'hover-video-player': video('<HoverVideoPlayer v-if="src" :video-src="src" muted enable-controls />'),
  'youtube-video-player': {
    script: "import { ref } from 'vue'\n\nconst id = ref('')",
    template: `<input v-model.trim="id" placeholder="YouTube video ID" />
  <YouTubePlayer v-if="id" :video-id="id" title="Video" />`,
  },
  'feature-carousel': {
    script:
      image +
      `
const slides = {
  step1light1: image, step1light2: image, step2light1: image,
  step2light2: image, step3light: image, step4light: image,
  alt: 'Mint circle',
}`,
    template: '<FeatureCarousel title="Gallery" description="A quick tour" :image="slides" />',
  },
  'dither-image': {
    script: image,
    template: `<DitherImage style="width: min(100%, 480px)">
    <DitherImageFrame aspect-ratio="video">
      <DitherImageContent fill :src="image" alt="Mint circle" />
    </DitherImageFrame>
  </DitherImage>`,
  },
  'fluted-glass': { script: image, template: '<FlutedGlass :image="image" :size="0.35" />' },
  'bg-animated-gradient': `<div style="position: relative; width: min(100%, 480px); height: 240px; overflow: hidden">
    <GradientAnimation :animation-duration="5" />
  </div>`,
  'rolling-number': '<RollingNumber :value="1234" />',
  'text-gif': { script: image, template: '<TextGif :gif-url="image" text="WAVE" size="xxl" />' },
  'base-tooltip': '<BaseTooltip text="Add to favorites"><button>Save</button></BaseTooltip>',
  'svg-shapes': '<FlowerOfLifeSvg />',
  'svg-shapes-animated': '<AnimatedSeedOfLifeSvg />',
  'svg-bands': '<CastleWallBandSvg />',
}

export function demoSnippet(item: Pick<Entry, 'id' | 'component'>, framework: Framework, en: boolean) {
  const language = item.id === 'lightboard' ? ' language="' + (en ? 'en' : 'zh') + '"' : ''
  return sfc(
    sourceImport(item, 'demo', framework === 'nuxt'),
    '<' + item.component + 'Demo' + language + ' />',
  )
}

export function starter(
  item: Entry,
  demo: PreparedDemo,
  mode: InstallMode,
  framework: Framework,
  withDemo: boolean,
  en: boolean,
) {
  const nuxt = framework === 'nuxt'
  if (mode === 'source' && withDemo) return demoSnippet(item, framework, en)
  const snippet = starters[item.id]
  if (!snippet) return demo.code(mode, framework).trimEnd()
  const { template, script } = typeof snippet === 'string' ? { template: snippet, script: '' } : snippet
  const names = [...new Set(Array.from(template.matchAll(/<([A-Z]\w*)/g), (m) => m[1]))]
  const binding = names.length > 3 ? '\n  ' + names.join(',\n  ') + ',\n' : ' ' + names.join(', ') + ' '
  const from =
    mode === 'source' ? (nuxt ? '~~/src/cult-ui/items/' : './cult-ui/items/') : 'cult-ui-vue/'
  const imports =
    'import {' +
    binding +
    "} from '" +
    from +
    item.id +
    "'" +
    (mode === 'package' ? "\nimport 'cult-ui-vue/styles/" + item.id + ".css'" : '')
  return sfc(imports + (script ? '\n' + script : ''), template)
}

function sfc(script: string, template: string) {
  return (
    '<script setup lang="ts">\n' + script + '\n</script>\n\n<template>\n  ' + template + '\n</template>'
  )
}
