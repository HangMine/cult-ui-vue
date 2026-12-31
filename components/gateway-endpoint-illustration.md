# Gateway Endpoint Illustration · Cult UI Vue

Show several model providers around a single gateway using a customizable SVG diagram.

Install gateway-endpoint-illustration.json to use the component in your own layout. Choose Include demo (gateway-endpoint-illustration-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/gateway-endpoint-illustration/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/gateway-endpoint-illustration.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/gateway-endpoint-illustration-demo.json)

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
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/gateway-endpoint-illustration.json
```

`src/cult-ui/items/gateway-endpoint-illustration.ts`

Vite · `src/App.vue`

```ts
import { GatewayEndpoint } from './cult-ui/items/gateway-endpoint-illustration'
```

```vue
<script setup lang="ts">
import { GatewayEndpoint } from './cult-ui/items/gateway-endpoint-illustration'
</script>
<template>
  <div class="cu-gateway-stage"><GatewayEndpoint /></div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { GatewayEndpoint } from '~~/src/cult-ui/items/gateway-endpoint-illustration'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/gateway-endpoint-illustration`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { GatewayEndpoint } from 'cult-ui-vue/gateway-endpoint-illustration'
import 'cult-ui-vue/styles/gateway-endpoint-illustration.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/gateway-endpoint-illustration.css'
import { GatewayEndpoint } from 'cult-ui-vue/gateway-endpoint-illustration'
</script>
<template>
  <div class="cu-gateway-stage"><GatewayEndpoint /></div>
</template>
```

### Source with demo

`Vue ^3.5.22` · `clsx@2.1.1`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/gateway-endpoint-illustration-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./gateway-endpoint-illustration-demo.json
```

`src/cult-ui/examples/gateway-endpoint-illustration.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import GatewayEndpointDemo from './cult-ui/examples/gateway-endpoint-illustration.vue'
</script>

<template>
  <GatewayEndpointDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import GatewayEndpointDemo from '~~/src/cult-ui/examples/gateway-endpoint-illustration.vue'
</script>

<template>
  <GatewayEndpointDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `GatewayEndpoint`
- `width?: number`
- `height?: number`
- `backgroundColor?: string`
- `circleStrokeColor?: string`
- `centerCircleStroke?: string`
- `logoColor?: string`
- `iconColor?: string`
- `inputLineColor?: string`
- `topLeftLineColor?: string`
- `bottomLeftLineColor?: string`
- `topRightLineColor?: string`
- `bottomRightLineColor?: string`
- `iconBoxFill?: string`
- `iconBoxStroke?: string`
- `showRadialCircles?: boolean`
- `topLeftIcon?: VNodeChild`
- `topRightIcon?: VNodeChild`
- `bottomLeftIcon?: VNodeChild`
- `bottomRightIcon?: VNodeChild`
- `className?: string`
- `#topLeftIcon`
- `#topRightIcon`
- `#bottomLeftIcon`
- `#bottomRightIcon`

### `GatewayEndpointSvg`
- `className?: string`

### `GatewayEndpointDefs`
- `ids: GatewayEndpointIds` (required)
- `circleStrokeColor: string` (required)
- `backgroundColor: string` (required)
- `inputLineColor: string` (required)

### `GatewayEndpointScene`
- `ids: GatewayEndpointIds` (required)

### `GatewayEndpointBackground`
- `backgroundColor: string` (required)

### `GatewayEndpointRadialCircles`
- `ids: GatewayEndpointIds` (required)

### `GatewayEndpointInputLine`
- `ids: GatewayEndpointIds` (required)

### `GatewayEndpointConnectionLines`
- `topLeftLineColor: string` (required)
- `bottomLeftLineColor: string` (required)
- `topRightLineColor: string` (required)
- `bottomRightLineColor: string` (required)

### `GatewayEndpointCenter`
- `logoColor: string` (required)
- `centerCircleStroke: string` (required)

### `GatewayEndpointIconBubble`
- `x: number` (required)
- `y: number` (required)
- `fill: string` (required)
- `stroke: string` (required)

### `OpenAIIcon`
- `color?: string`

### `AnthropicIcon`
- `color?: string`

### `XAIIcon`
- `color?: string`

### `MoreIcon`
- `color?: string`

### `EndpointVercelLogo`
- `color?: string`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { GatewayEndpoint } from './cult-ui/items/gateway-endpoint-illustration'
</script>
<template>
  <div class="cu-gateway-stage"><GatewayEndpoint /></div>
</template>
```

## Component source · `gateway-endpoint-illustration.tsx`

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
type GatewayEndpointIds = {
  clip: string
  circle1: string
  circle2: string
  circle3: string
  inputLine: string
}

export interface GatewayEndpointProps extends Omit<SvgInput, 'width' | 'height'> {
  width?: number
  height?: number
  backgroundColor?: string
  circleStrokeColor?: string
  centerCircleStroke?: string
  logoColor?: string
  iconColor?: string
  inputLineColor?: string
  topLeftLineColor?: string
  bottomLeftLineColor?: string
  topRightLineColor?: string
  bottomRightLineColor?: string
  iconBoxFill?: string
  iconBoxStroke?: string
  showRadialCircles?: boolean
  topLeftIcon?: VNodeChild
  topRightIcon?: VNodeChild
  bottomLeftIcon?: VNodeChild
  bottomRightIcon?: VNodeChild
}

function buildGatewayEndpointIds(id: string): GatewayEndpointIds {
  const base = id.replaceAll(':', '')
  return {
    clip: `${base}-clip`,
    circle1: `${base}-circle1`,
    circle2: `${base}-circle2`,
    circle3: `${base}-circle3`,
    inputLine: `${base}-input-line`,
  }
}

function GatewayEndpointSvg(
  { className, width = 264, height = 120, ...props }: SvgInput,
  { slots }: SlotContext,
) {
  return (
    <svg
      data-slot="gateway-endpoint"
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

function GatewayEndpointDefs({
  ids,
  circleStrokeColor,
  backgroundColor,
  inputLineColor,
}: {
  ids: GatewayEndpointIds
  circleStrokeColor: string
  backgroundColor: string
  inputLineColor: string
}) {
  return (
    <defs data-slot="gateway-endpoint-defs">
      <linearGradient id={ids.circle1} x1="172" y1="60" x2="92" y2="60" gradientUnits="userSpaceOnUse">
        <stop offset="0.5" stop-color={circleStrokeColor} />
        <stop offset="1" stop-color={backgroundColor} />
      </linearGradient>
      <linearGradient id={ids.circle2} x1="208" y1="60" x2="56" y2="60" gradientUnits="userSpaceOnUse">
        <stop offset="0.504573" stop-color={circleStrokeColor} />
        <stop offset="1" stop-color={circleStrokeColor} stop-opacity="0" />
      </linearGradient>
      <linearGradient id={ids.circle3} x1="244" y1="60" x2="20" y2="60" gradientUnits="userSpaceOnUse">
        <stop offset="0.502016" stop-color={circleStrokeColor} />
        <stop offset="0.695565" stop-color={circleStrokeColor} stop-opacity="0" />
      </linearGradient>
      <linearGradient id={ids.inputLine} x1="0" y1="60" x2="56" y2="60" gradientUnits="userSpaceOnUse">
        <stop stop-color={backgroundColor} />
        <stop offset="1" stop-color={inputLineColor} />
      </linearGradient>
      <clipPath id={ids.clip}>
        <rect width="264" height="120" fill="white" />
      </clipPath>
    </defs>
  )
}

function GatewayEndpointScene({ ids }: { ids: GatewayEndpointIds }, { slots }: SlotContext) {
  return (
    <g data-slot="gateway-endpoint-scene" clip-path={`url(#${ids.clip})`}>
      {slots.default?.()}
    </g>
  )
}

function GatewayEndpointBackground({ backgroundColor }: { backgroundColor: string }) {
  return (
    <rect data-slot="gateway-endpoint-background" width="264" height="120" fill={backgroundColor} />
  )
}

function GatewayEndpointRadialCircles({ ids }: { ids: GatewayEndpointIds }) {
  return (
    <g data-slot="gateway-endpoint-radial-circles">
      <circle opacity="0.8" cx="132" cy="60" r="39.5" stroke={`url(#${ids.circle1})`} />
      <circle opacity="0.8" cx="132" cy="60" r="75.5" stroke={`url(#${ids.circle2})`} />
      <circle opacity="0.8" cx="132" cy="60" r="111.5" stroke={`url(#${ids.circle3})`} />
    </g>
  )
}

function GatewayEndpointInputLine({ ids }: { ids: GatewayEndpointIds }) {
  return (
    <path
      data-slot="gateway-endpoint-input-line"
      d="M112.005 60L0.00488281 60"
      stroke={`url(#${ids.inputLine})`}
    />
  )
}

function GatewayEndpointConnectionLines({
  topLeftLineColor,
  bottomLeftLineColor,
  topRightLineColor,
  bottomRightLineColor,
}: {
  topLeftLineColor: string
  bottomLeftLineColor: string
  topRightLineColor: string
  bottomRightLineColor: string
}) {
  return (
    <g data-slot="gateway-endpoint-connection-lines">
      <path
        data-slot="gateway-endpoint-top-left-line"
        d="M191 30.5L181.809 47.2107C178.997 52.3235 173.625 55.5 167.79 55.5H151.219"
        stroke={topLeftLineColor}
      />
      <path
        data-slot="gateway-endpoint-bottom-left-line"
        d="M191 89.5L181.809 72.7893C178.997 67.6765 173.625 64.5 167.79 64.5H151.219"
        stroke={bottomLeftLineColor}
      />
      <path
        data-slot="gateway-endpoint-top-right-line"
        d="M240 40L227.754 53.326C224.724 56.6234 220.451 58.5 215.973 58.5H186.5H151.5"
        stroke={topRightLineColor}
      />
      <path
        data-slot="gateway-endpoint-bottom-right-line"
        d="M240 80L227.754 66.674C224.724 63.3766 220.451 61.5 215.973 61.5H186.5H151.5"
        stroke={bottomRightLineColor}
      />
    </g>
  )
}

function GatewayEndpointCenter({
  logoColor,
  centerCircleStroke,
}: {
  logoColor: string
  centerCircleStroke: string
}) {
  return (
    <g data-slot="gateway-endpoint-center">
      <VercelLogo color={logoColor} />
      <circle
        data-slot="gateway-endpoint-center-circle"
        cx="132"
        cy="60"
        r="20"
        stroke={centerCircleStroke}
      />
    </g>
  )
}

function GatewayEndpointIconBubble(
  {
    x,
    y,
    fill,
    stroke,
  }: {
    x: number
    y: number
    fill: string
    stroke: string
  },
  { slots }: SlotContext,
) {
  return (
    <g data-slot="gateway-endpoint-icon-bubble">
      <rect x={x} y={y} width="32" height="32" rx="16" fill={fill} stroke={stroke} />
      {slots.default?.()}
    </g>
  )
}

function renderGatewayEndpoint(
  instanceId: string,
  {
    width = 264,
    height = 120,
    //   backgroundColor = "#FAFAFA",
    backgroundColor = 'transparent',
    circleStrokeColor = '#EAEAEA',
    centerCircleStroke = '#C9C9C9',
    logoColor = 'black',
    iconColor = '#171717',
    inputLineColor = '#C9C9C9',
    topLeftLineColor = '#0067D6',
    bottomLeftLineColor = '#067A6F',
    topRightLineColor = '#CA2A30',
    bottomRightLineColor = '#FFB224',
    iconBoxFill = 'white',
    iconBoxStroke = '#EAEAEA',
    showRadialCircles = true,
    topLeftIcon,
    topRightIcon,
    bottomLeftIcon,
    bottomRightIcon,
    className,
    ...props
  }: GatewayEndpointProps,
) {
  const ids = buildGatewayEndpointIds(instanceId)

  return (
    <GatewayEndpointSvg width={width} height={height} className={className} {...props}>
      <GatewayEndpointDefs
        ids={ids}
        circleStrokeColor={circleStrokeColor}
        backgroundColor={backgroundColor}
        inputLineColor={inputLineColor}
      />
      <GatewayEndpointScene ids={ids}>
        <GatewayEndpointBackground backgroundColor={backgroundColor} />
        {showRadialCircles ? <GatewayEndpointRadialCircles ids={ids} /> : null}
        <GatewayEndpointInputLine ids={ids} />
        <GatewayEndpointConnectionLines
          topLeftLineColor={topLeftLineColor}
          bottomLeftLineColor={bottomLeftLineColor}
          topRightLineColor={topRightLineColor}
          bottomRightLineColor={bottomRightLineColor}
        />
        <GatewayEndpointCenter logoColor={logoColor} centerCircleStroke={centerCircleStroke} />

        <GatewayEndpointIconBubble x={180} y={4} fill={iconBoxFill} stroke={iconBoxStroke}>
          <g data-slot="gateway-endpoint-top-left-icon" transform="translate(180, 10)">
            {topLeftIcon ?? <OpenAIIcon color={iconColor} />}
          </g>
        </GatewayEndpointIconBubble>

        <GatewayEndpointIconBubble x={226} y={20} fill={iconBoxFill} stroke={iconBoxStroke}>
          <g data-slot="gateway-endpoint-top-right-icon" transform="translate(226, 26)">
            {topRightIcon ?? <AnthropicIcon color={iconColor} />}
          </g>
        </GatewayEndpointIconBubble>

        <GatewayEndpointIconBubble x={226} y={68} fill={iconBoxFill} stroke={iconBoxStroke}>
          <g data-slot="gateway-endpoint-bottom-right-icon" transform="translate(226, 76)">
            {bottomRightIcon ?? <XAIIcon color={iconColor} />}
          </g>
        </GatewayEndpointIconBubble>

        <GatewayEndpointIconBubble x={180} y={84} fill={iconBoxFill} stroke={iconBoxStroke}>
          <g data-slot="gateway-endpoint-bottom-left-icon" transform="translate(186, 86)">
            {bottomLeftIcon ?? <MoreIcon color={iconColor} />}
          </g>
        </GatewayEndpointIconBubble>
      </GatewayEndpointScene>
    </GatewayEndpointSvg>
  )
}

function OpenAIIcon({ color = '#171717' }: { color?: string }) {
  return (
    <g data-slot="gateway-endpoint-openai-icon" transform="translate(6 0) scale(.2)">
      {artwork('Grove', color)}
    </g>
  )
}

function AnthropicIcon({ color = '#171717' }: { color?: string }) {
  return (
    <g data-slot="gateway-endpoint-anthropic-icon" transform="translate(6 0) scale(.2)">
      {artwork('Bloom', color)}
    </g>
  )
}

function XAIIcon({ color = '#171717' }: { color?: string }) {
  return (
    <g data-slot="gateway-endpoint-xai-icon" transform="translate(6 -2) scale(.2)">
      {artwork('Pulse', color)}
    </g>
  )
}

function MoreIcon({ color = '#171717' }: { color?: string }) {
  return (
    <path
      data-slot="gateway-endpoint-more-icon"
      d="M5.875 12.875C6.496 12.875 7 13.3787 7 14C7 14.621 6.496 15.125 5.875 15.125C5.254 15.125 4.75 14.621 4.75 14C4.75 13.3787 5.254 12.875 5.875 12.875ZM10 12.875C10.621 12.875 11.125 13.3787 11.125 14C11.125 14.621 10.621 15.125 10 15.125C9.379 15.125 8.875 14.621 8.875 14C8.875 13.3787 9.379 12.875 10 12.875ZM14.125 12.875C14.746 12.875 15.25 13.3787 15.25 14C15.25 14.621 14.746 15.125 14.125 15.125C13.504 15.125 13 14.621 13 14C13 13.3787 13.504 12.875 14.125 12.875Z"
      fill={color}
    />
  )
}

function VercelLogo({ color = 'black' }: { color?: string }) {
  return (
    <g data-slot="gateway-endpoint-vercel-logo" transform="translate(122 50) scale(.2)">
      {artwork('Stack', color)}
    </g>
  )
}

export {
  GatewayEndpoint,
  GatewayEndpointSvg,
  GatewayEndpointDefs,
  GatewayEndpointScene,
  GatewayEndpointBackground,
  GatewayEndpointRadialCircles,
  GatewayEndpointInputLine,
  GatewayEndpointConnectionLines,
  GatewayEndpointCenter,
  GatewayEndpointIconBubble,
  OpenAIIcon,
  AnthropicIcon,
  XAIIcon,
  MoreIcon,
  VercelLogo,
}
const GatewayEndpoint = defineComponent(
  (props: GatewayEndpointProps, { slots, attrs }) => {
    const id = useId()
    return () =>
      renderGatewayEndpoint(id, {
        ...attrs,
        ...props,
        topLeftIcon: slots.topLeftIcon?.() ?? props.topLeftIcon,
        topRightIcon: slots.topRightIcon?.() ?? props.topRightIcon,
        bottomLeftIcon: slots.bottomLeftIcon?.() ?? props.bottomLeftIcon,
        bottomRightIcon: slots.bottomRightIcon?.() ?? props.bottomRightIcon,
      })
  },
  {
    inheritAttrs: false,
    name: 'GatewayEndpoint',
    slots: Object as SlotsType<{
      topLeftIcon?: Slot
      topRightIcon?: Slot
      bottomLeftIcon?: Slot
      bottomRightIcon?: Slot
    }>,
    props: [
      'width',
      'height',
      'backgroundColor',
      'circleStrokeColor',
      'centerCircleStroke',
      'logoColor',
      'iconColor',
      'inputLineColor',
      'topLeftLineColor',
      'bottomLeftLineColor',
      'topRightLineColor',
      'bottomRightLineColor',
      'iconBoxFill',
      'iconBoxStroke',
      'showRadialCircles',
      'topLeftIcon',
      'topRightIcon',
      'bottomLeftIcon',
      'bottomRightIcon',
      'className',
    ],
  },
)
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
