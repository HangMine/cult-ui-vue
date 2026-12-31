# Gateway Route Illustration · Cult UI Vue

Trace paths between a gateway and its providers with curved lines and a gradient ring.

Install gateway-route-illustration.json to use the component in your own layout. Choose Include demo (gateway-route-illustration-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/gateway-route-illustration/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/gateway-route-illustration.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/gateway-route-illustration-demo.json)

## Installation and dependencies

For source installs in Vite, add jsx() to the plugins in vite.config.ts. Keep your existing settings.

```sh
npm install -D @vitejs/plugin-vue-jsx
```

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'

export default defineConfig({ plugins: [vue(), jsx()] })
```

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/gateway-route-illustration.json
```

`src/cult-ui/items/gateway-route-illustration.ts`

Vite · `src/App.vue`

```ts
import { GatewayRouting } from './cult-ui/items/gateway-route-illustration'
```

```vue
<script setup lang="ts">
import { GatewayRouting } from './cult-ui/items/gateway-route-illustration'
</script>
<template>
  <div class="cu-gateway-stage"><GatewayRouting /></div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { GatewayRouting } from '~~/src/cult-ui/items/gateway-route-illustration'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/gateway-route-illustration`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { GatewayRouting } from 'cult-ui-vue/gateway-route-illustration'
import 'cult-ui-vue/styles/gateway-route-illustration.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/gateway-route-illustration.css'
import { GatewayRouting } from 'cult-ui-vue/gateway-route-illustration'
</script>
<template>
  <div class="cu-gateway-stage"><GatewayRouting /></div>
</template>
```

### Source with demo

`Vue ^3.5.22` · `clsx@2.1.1`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/gateway-route-illustration-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./gateway-route-illustration-demo.json
```

`src/cult-ui/examples/gateway-route-illustration.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import GatewayRoutingDemo from './cult-ui/examples/gateway-route-illustration.vue'
</script>

<template>
  <GatewayRoutingDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import GatewayRoutingDemo from '~~/src/cult-ui/examples/gateway-route-illustration.vue'
</script>

<template>
  <GatewayRoutingDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `GatewayRouting`
- `width?: number`
- `height?: number`
- `backgroundColor?: string`
- `borderColor?: string`
- `iconBoxFill?: string`
- `iconBoxStroke?: string`
- `logoColor?: string`
- `innerCircleColor?: string`
- `topArcColor?: string`
- `bottomArcColor?: string`
- `leftArcColor?: string`
- `iconColor?: string`
- `topIcon?: VNodeChild`
- `leftIcon?: VNodeChild`
- `rightIcon?: VNodeChild`
- `showGradientRing?: boolean`
- `gradientColor?: string`
- `className?: string`
- `#topIcon`
- `#leftIcon`
- `#rightIcon`

### `GatewayRoutingSvg`
- `className?: string`

### `GatewayRoutingDefs`
- `ids: GatewayRoutingIds` (required)

### `GatewayRoutingScene`
- `ids: GatewayRoutingIds` (required)

### `GatewayRoutingBackground`
- `backgroundColor: string` (required)

### `GatewayRoutingGradientRing`
- `ids: GatewayRoutingIds` (required)
- `gradientColor: string` (required)

### `GatewayRoutingArcs`
- `topArcColor: string` (required)
- `bottomArcColor: string` (required)
- `leftArcColor: string` (required)

### `GatewayRoutingIconBubble`
- `x: number` (required)
- `y: number` (required)
- `fill: string` (required)
- `stroke: string` (required)

### `GatewayRoutingCenter`
- `logoColor: string` (required)
- `innerCircleColor: string` (required)

### `GeminiIcon`
- `color?: string`

### `RoutingAnthropicIcon`
- `color?: string`

### `CohereIcon`
- `color?: string`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { GatewayRouting } from './cult-ui/items/gateway-route-illustration'
</script>
<template>
  <div class="cu-gateway-stage"><GatewayRouting /></div>
</template>
```

## Component source · `gateway-route-illustration.tsx`

This is the primary implementation. The source JSON includes related styles and local imports.

```tsx
import { artwork } from '../shared/artwork'
import {
  type Slot,
  type SlotsType,
  defineComponent,
  useId,
  type SVGAttributes,
  type VNodeChild,
  type SetupContext,
} from 'vue'
import { clsx as cn } from 'clsx'
type SvgInput = SVGAttributes & { className?: string }
type SlotContext = Pick<SetupContext, 'slots'>
type GatewayRoutingIds = {
  clip: string
  gradientRingClip: string
}

export interface GatewayRoutingProps extends Omit<SvgInput, 'width' | 'height'> {
  width?: number
  height?: number
  backgroundColor?: string
  borderColor?: string
  iconBoxFill?: string
  iconBoxStroke?: string
  logoColor?: string
  innerCircleColor?: string
  topArcColor?: string
  bottomArcColor?: string
  leftArcColor?: string
  iconColor?: string
  topIcon?: VNodeChild
  leftIcon?: VNodeChild
  rightIcon?: VNodeChild
  showGradientRing?: boolean
  gradientColor?: string
}

function buildGatewayRoutingIds(id: string): GatewayRoutingIds {
  const base = id.replaceAll(':', '')
  return {
    clip: `${base}-gateway-routing-clip`,
    gradientRingClip: `${base}-gradient-ring-clip`,
  }
}

function GatewayRoutingSvg(
  { className, width = 264, height = 120, ...props }: SvgInput,
  { slots }: SlotContext,
) {
  return (
    <svg
      data-slot="gateway-routing"
      width={width}
      height={height}
      viewBox="0 0 264 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class={cn('cu-illustration', className)}
      {...props}
    >
      {slots.default?.()}
    </svg>
  )
}

function GatewayRoutingDefs({ ids }: { ids: GatewayRoutingIds }) {
  return (
    <defs data-slot="gateway-routing-defs">
      <clipPath id={ids.clip}>
        <rect width="264" height="120" fill="white" />
      </clipPath>
      <clipPath id={ids.gradientRingClip}>
        <path d="M179 65H178.5C178.5 90.6812 157.681 111.5 132 111.5V112V112.5C158.234 112.5 179.5 91.2335 179.5 65H179ZM132 112V111.5C106.319 111.5 85.5 90.6812 85.5 65H85H84.5C84.5 91.2335 105.766 112.5 132 112.5V112ZM85 65H85.5C85.5 39.3188 106.319 18.5 132 18.5V18V17.5C105.766 17.5 84.5 38.7665 84.5 65H85ZM132 18V18.5C157.681 18.5 178.5 39.3188 178.5 65H179H179.5C179.5 38.7665 158.234 17.5 132 17.5V18Z" />
      </clipPath>
    </defs>
  )
}

function GatewayRoutingScene({ ids }: { ids: GatewayRoutingIds }, { slots }: SlotContext) {
  return (
    <g data-slot="gateway-routing-scene" clip-path={`url(#${ids.clip})`}>
      {slots.default?.()}
    </g>
  )
}

function GatewayRoutingBackground({ backgroundColor }: { backgroundColor: string }) {
  return <rect data-slot="gateway-routing-background" width="264" height="120" fill={backgroundColor} />
}

function GatewayRoutingGradientRing({
  ids,
  gradientColor,
}: {
  ids: GatewayRoutingIds
  gradientColor: string
}) {
  return (
    <g data-slot="gateway-routing-gradient-ring" clip-path={`url(#${ids.gradientRingClip})`}>
      <g transform="matrix(0.0005 -0.0475 0.0475 0.0005 132 65)">
        <foreignObject x="-1021.05" y="-1021.05" width="2042.1" height="2042.1">
          <div
            style={{
              background: `conic-gradient(from 90deg, ${gradientColor}ed 0deg, ${gradientColor} 10.8835deg, ${gradientColor}33 251.922deg, ${gradientColor}ed 360deg)`,
              height: '100%',
              width: '100%',
              opacity: 1,
            }}
          />
        </foreignObject>
      </g>
    </g>
  )
}

function GatewayRoutingArcs({
  topArcColor,
  bottomArcColor,
  leftArcColor,
}: {
  topArcColor: string
  bottomArcColor: string
  leftArcColor: string
}) {
  return (
    <g data-slot="gateway-routing-arcs">
      <path
        data-slot="gateway-routing-top-arc"
        d="M132 18C157.957 18 179 39.0426 179 65C179 73.5607 176.711 81.5869 172.712 88.5"
        stroke={topArcColor}
        stroke-width="1"
        fill="none"
      />
      <path
        data-slot="gateway-routing-bottom-arc"
        d="M91.5811 89C99.7763 102.772 114.81 112 132 112C148.77 112 163.489 103.217 171.807 90"
        stroke={bottomArcColor}
        stroke-width="1"
        fill="none"
      />
      <path
        data-slot="gateway-routing-left-arc"
        d="M132 18C106.043 18 85 39.0426 85 65C85 71.3762 86.2697 77.4559 88.5701 83"
        stroke={leftArcColor}
        stroke-width="1"
        fill="none"
      />
    </g>
  )
}

function GatewayRoutingIconBubble({
  x,
  y,
  fill,
  stroke,
}: {
  x: number
  y: number
  fill: string
  stroke: string
}) {
  return (
    <rect
      data-slot="gateway-routing-icon-bubble"
      x={x}
      y={y}
      width="32"
      height="32"
      rx="16"
      fill={fill}
      stroke={stroke}
    />
  )
}

function GatewayRoutingCenter({
  logoColor,
  innerCircleColor,
}: {
  logoColor: string
  innerCircleColor: string
}) {
  return (
    <g data-slot="gateway-routing-center">
      <g data-slot="gateway-routing-vercel-logo" transform="translate(122 55) scale(.2)">
        {artwork('Tide', logoColor)}
      </g>
      <circle
        data-slot="gateway-routing-inner-circle"
        cx="132"
        cy="65"
        r="20"
        stroke={innerCircleColor}
        fill="none"
      />
    </g>
  )
}

function renderGatewayRouting(
  instanceId: string,
  {
    width = 264,
    height = 120,
    //   backgroundColor = "#FAFAFA",
    backgroundColor = 'transparent',
    borderColor = '#EAEAEA',
    iconBoxFill = 'white',
    iconBoxStroke = '#EAEAEA',
    logoColor = 'black',
    innerCircleColor = '#C9C9C9',
    topArcColor = '#0067D6',
    bottomArcColor = '#CA2A30',
    leftArcColor = '#FFB224',
    iconColor = '#171717',
    topIcon,
    leftIcon,
    rightIcon,
    showGradientRing = true,
    gradientColor = '#1F1F1F',
    className,
    ...props
  }: GatewayRoutingProps,
) {
  const ids = buildGatewayRoutingIds(instanceId)
  void borderColor

  return (
    <GatewayRoutingSvg width={width} height={height} className={className} {...props}>
      <GatewayRoutingDefs ids={ids} />
      <GatewayRoutingScene ids={ids}>
        <GatewayRoutingBackground backgroundColor={backgroundColor} />

        {showGradientRing ? (
          <GatewayRoutingGradientRing ids={ids} gradientColor={gradientColor} />
        ) : null}

        <GatewayRoutingArcs
          topArcColor={topArcColor}
          bottomArcColor={bottomArcColor}
          leftArcColor={leftArcColor}
        />

        <GatewayRoutingIconBubble x={155} y={74} fill={iconBoxFill} stroke={iconBoxStroke} />
        {rightIcon ?? <CohereIcon color={iconColor} />}

        <GatewayRoutingIconBubble x={76} y={73} fill={iconBoxFill} stroke={iconBoxStroke} />
        {leftIcon ?? <AnthropicIcon color={iconColor} />}

        <GatewayRoutingIconBubble x={116} y={4} fill={iconBoxFill} stroke={iconBoxStroke} />
        {topIcon ?? <GeminiIcon color={iconColor} />}

        <GatewayRoutingCenter logoColor={logoColor} innerCircleColor={innerCircleColor} />
      </GatewayRoutingScene>
    </GatewayRoutingSvg>
  )
}

function GeminiIcon({ color = '#171717' }: { color?: string }) {
  return (
    <g data-slot="gateway-routing-gemini-icon" transform="translate(122 10) scale(.2)">
      {artwork('Bloom', color)}
    </g>
  )
}

function AnthropicIcon({ color = '#171717' }: { color?: string }) {
  return (
    <g data-slot="gateway-routing-anthropic-icon" transform="translate(82 79) scale(.2)">
      {artwork('Stack', color)}
    </g>
  )
}

function CohereIcon({ color = '#171717' }: { color?: string }) {
  return (
    <g data-slot="gateway-routing-cohere-icon" transform="translate(161 80) scale(.2)">
      {artwork('Tile', color)}
    </g>
  )
}

export {
  GatewayRouting,
  GatewayRoutingSvg,
  GatewayRoutingDefs,
  GatewayRoutingScene,
  GatewayRoutingBackground,
  GatewayRoutingGradientRing,
  GatewayRoutingArcs,
  GatewayRoutingIconBubble,
  GatewayRoutingCenter,
  GeminiIcon,
  AnthropicIcon,
  CohereIcon,
}
const GatewayRouting = defineComponent(
  (props: GatewayRoutingProps, { slots, attrs }) => {
    const id = useId()
    return () =>
      renderGatewayRouting(id, {
        ...attrs,
        ...props,
        topIcon: slots.topIcon?.() ?? props.topIcon,
        leftIcon: slots.leftIcon?.() ?? props.leftIcon,
        rightIcon: slots.rightIcon?.() ?? props.rightIcon,
      })
  },
  {
    inheritAttrs: false,
    name: 'GatewayRouting',
    slots: Object as SlotsType<{ topIcon?: Slot; leftIcon?: Slot; rightIcon?: Slot }>,
    props: [
      'width',
      'height',
      'backgroundColor',
      'borderColor',
      'iconBoxFill',
      'iconBoxStroke',
      'logoColor',
      'innerCircleColor',
      'topArcColor',
      'bottomArcColor',
      'leftArcColor',
      'iconColor',
      'topIcon',
      'leftIcon',
      'rightIcon',
      'showGradientRing',
      'gradientColor',
      'className',
    ],
  },
)
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
