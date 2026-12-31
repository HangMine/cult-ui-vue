# Circuit Board · Cult UI Vue

Follow pulses along circuit traces into a central chip framed by technology cards.

Install circuit-board.json to use the component in your own layout. Choose Include demo (circuit-board-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/circuit-board/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/circuit-board.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/circuit-board-demo.json)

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
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/circuit-board.json
```

`src/cult-ui/items/circuit-board.ts`

Vite · `src/App.vue`

```ts
import { CircuitBoard } from './cult-ui/items/circuit-board'
```

```vue
<script setup lang="ts">
import { CircuitBoard } from './cult-ui/items/circuit-board'
</script>
<template>
  <CircuitBoard />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { CircuitBoard } from '~~/src/cult-ui/items/circuit-board'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/circuit-board`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { CircuitBoard } from 'cult-ui-vue/circuit-board'
import 'cult-ui-vue/styles/circuit-board.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/circuit-board.css'
import { CircuitBoard } from 'cult-ui-vue/circuit-board'
</script>
<template>
  <CircuitBoard />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/circuit-board-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./circuit-board-demo.json
```

`src/cult-ui/examples/circuit-board.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import CircuitBoardDemo from './cult-ui/examples/circuit-board.vue'
</script>

<template>
  <CircuitBoardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import CircuitBoardDemo from '~~/src/cult-ui/examples/circuit-board.vue'
</script>

<template>
  <CircuitBoardDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `CircuitBoard`
- `#default`
- `#label`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { CircuitBoard } from './cult-ui/items/circuit-board'
</script>
<template>
  <CircuitBoard />
</template>
```

## Component source · `circuit-board.tsx`

This is the primary implementation. The source JSON includes related styles and local imports.

```tsx
import { glyph } from '../shared/artwork'
import { defineComponent, useId, type VNodeChild, type SlotsType } from 'vue'
import { ArrowUpRight } from '@lucide/vue'
import { useSvgMotion } from '../shared/motion'
export const CircuitBoard = defineComponent(
  (_: {}, { slots }) => {
    const id = useId()
    const { svg, running } = useSvgMotion()
    return () => (
      <div class="cu-circuit" data-running={running.value}>
        <div class="cu-circuit-traces">
          {' '}
          <svg
            aria-label="Circuit lines connecting to a CPU chip labeled Powered By"
            ref={svg}
            fill="none"
            height="264"
            role="img"
            viewBox="0 0 891 264"
            width="891"
          >
            <defs>
              {/* Orange Pulse Gradients */}
              <linearGradient id={`${id}-orange-pulse-1`} x1="0%" x2="100%" y1="0%" y2="0%">
                <stop offset="0%" stop-color="rgba(255, 135, 0, 0)" />
                <stop offset="50%" stop-color="rgba(255, 135, 0, 1)" />
                <stop offset="100%" stop-color="rgba(255, 135, 0, 0)" />
                <animateTransform
                  attributeName="gradientTransform"
                  dur="2s"
                  from="-1 0"
                  repeatCount="indefinite"
                  to="1 0"
                  type="translate"
                />
              </linearGradient>

              <linearGradient id={`${id}-orange-pulse-2`} x1="0%" x2="100%" y1="0%" y2="0%">
                <stop offset="0%" stop-color="rgba(255, 135, 0, 0)" />
                <stop offset="50%" stop-color="rgba(255, 135, 0, 1)" />
                <stop offset="100%" stop-color="rgba(255, 135, 0, 0)" />
                <animateTransform
                  attributeName="gradientTransform"
                  dur="2.5s"
                  from="-1 0"
                  repeatCount="indefinite"
                  to="1 0"
                  type="translate"
                />
              </linearGradient>

              {/* Blue Pulse Gradients */}
              <linearGradient id={`${id}-blue-pulse-1`} x1="0%" x2="100%" y1="0%" y2="0%">
                <stop offset="0%" stop-color="rgba(0, 180, 216, 0)" />
                <stop offset="50%" stop-color="rgba(0, 180, 216, 1)" />
                <stop offset="100%" stop-color="rgba(0, 180, 216, 0)" />
                <animateTransform
                  attributeName="gradientTransform"
                  dur="2s"
                  from="-1 0"
                  repeatCount="indefinite"
                  to="1 0"
                  type="translate"
                />
              </linearGradient>

              <linearGradient id={`${id}-blue-pulse-2`} x1="0%" x2="100%" y1="0%" y2="0%">
                <stop offset="0%" stop-color="rgba(0, 180, 216, 0)" />
                <stop offset="50%" stop-color="rgba(0, 180, 216, 1)" />
                <stop offset="100%" stop-color="rgba(0, 180, 216, 0)" />
                <animateTransform
                  attributeName="gradientTransform"
                  dur="1.8s"
                  from="-1 0"
                  repeatCount="indefinite"
                  to="1 0"
                  type="translate"
                />
              </linearGradient>

              {/* Pink Pulse Gradient */}
              <linearGradient id={`${id}-pink-pulse`} x1="0%" x2="0%" y1="0%" y2="100%">
                <stop offset="0%" stop-color="rgba(255, 0, 128, 0)" />
                <stop offset="50%" stop-color="rgba(255, 0, 128, 1)" />
                <stop offset="100%" stop-color="rgba(255, 0, 128, 0)" />
                <animateTransform
                  attributeName="gradientTransform"
                  dur="2s"
                  from="0 -1"
                  repeatCount="indefinite"
                  to="0 1"
                  type="translate"
                />
              </linearGradient>

              {/* Connector pulse gradients (vertical direction) */}
              <linearGradient id={`${id}-blue-conn`} x1="0%" x2="0%" y1="0%" y2="100%">
                <stop offset="0%" stop-color="rgba(0, 180, 216, 0)" />
                <stop offset="50%" stop-color="rgba(0, 180, 216, 0.8)" />
                <stop offset="100%" stop-color="rgba(0, 180, 216, 0)" />
                <animateTransform
                  attributeName="gradientTransform"
                  dur="2s"
                  from="0 -1"
                  repeatCount="indefinite"
                  to="0 1"
                  type="translate"
                />
              </linearGradient>
              <linearGradient id={`${id}-orange-conn`} x1="0%" x2="0%" y1="0%" y2="100%">
                <stop offset="0%" stop-color="rgba(255, 135, 0, 0)" />
                <stop offset="50%" stop-color="rgba(255, 135, 0, 0.8)" />
                <stop offset="100%" stop-color="rgba(255, 135, 0, 0)" />
                <animateTransform
                  attributeName="gradientTransform"
                  dur="2s"
                  from="0 -1"
                  repeatCount="indefinite"
                  to="0 1"
                  type="translate"
                />
              </linearGradient>
              <linearGradient id={`${id}-mixed-conn`} x1="0%" x2="0%" y1="0%" y2="100%">
                <stop offset="0%" stop-color="rgba(180, 120, 255, 0)" />
                <stop offset="50%" stop-color="rgba(180, 120, 255, 0.6)" />
                <stop offset="100%" stop-color="rgba(180, 120, 255, 0)" />
                <animateTransform
                  attributeName="gradientTransform"
                  dur="2.2s"
                  from="0 -1"
                  repeatCount="indefinite"
                  to="0 1"
                  type="translate"
                />
              </linearGradient>

              {/* Chip ambient halo */}
              <radialGradient id={`${id}-halo`}>
                <stop offset="0%" stop-color="rgba(255, 135, 0, 0.05)" />
                <stop offset="40%" stop-color="rgba(0, 180, 216, 0.025)" />
                <stop offset="100%" stop-color="transparent" />
              </radialGradient>
            </defs>

            {/* Static background lines */}
            <g stroke="currentColor" stroke-opacity=".12" stroke-linecap="round">
              <path d="M388 96L388 68C388 65.7909 386.209 64 384 64L310 64" />
              <path d="M349 150L73 150C70.7909 150 69 151.791 69 154L69 174" />
              <path d="M574 96L574 4C574 1.79086 575.791 0 578 0L751 0" />
              <path d="M506 96L506 62C506 59.7909 507.791 58 510 58L579 58" />
              <path d="M388 96L388 44C388 41.7909 389.791 40 392 40L509 40C511.209 40 513 38.2091 513 36L513 0" />
              <path d="M547 110L822 110C824.209 110 826 108.209 826 106L826 0" />
              <path d="M349 110L67 110C64.7909 110 63 108.209 63 106L63 0" />
              <path d="M547 150L697 150C699.209 150 701 148.209 701 146L701 0" />
              <path d="M349 150L199 150C196.791 150 195 148.209 195 146L195 0" />
            </g>

            {/* Endpoint dots on visible static path terminals */}
            <g fill="currentColor" fill-opacity=".15">
              <circle cx="310" cy="64" r="2.5" />
              <circle cx="69" cy="174" r="2.5" />
              <circle cx="579" cy="58" r="2.5" />
            </g>

            {/* Orange animated line - right side */}
            <g>
              <path
                stroke="currentColor"
                stroke-opacity=".12"
                d="M547 130L822 130C824.209 130 826 131.791 826 134L826 264"
                stroke-linecap="round"
              />
              <path
                d="M547 130L822 130C824.209 130 826 131.791 826 134L826 264"
                opacity="0.3"
                stroke={`url(#${id}-orange-pulse-1)`}
                stroke-width="6"
              />
              <path
                d="M547 130L822 130C824.209 130 826 131.791 826 134L826 264"
                stroke={`url(#${id}-orange-pulse-1)`}
                stroke-width="2"
              />
              <circle fill="#ff8700" r="2.5">
                <animateMotion
                  dur="3s"
                  {...{ path: 'M547 130L822 130C824.209 130 826 131.791 826 134L826 264' }}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  dur="3s"
                  keyTimes="0;0.1;0.9;1"
                  repeatCount="indefinite"
                  values="0;0.9;0.9;0"
                />
              </circle>
            </g>

            {/* Blue animated line - left side */}
            <g>
              <path
                stroke="currentColor"
                stroke-opacity=".12"
                d="M349 130L5.00002 130C2.79088 130 1.00001 131.791 1.00001 134L1.00001 264"
                stroke-linecap="round"
              />
              <path
                d="M349 130L5.00002 130C2.79088 130 1.00001 131.791 1.00001 134L1.00001 264"
                opacity="0.3"
                stroke={`url(#${id}-blue-pulse-1)`}
                stroke-linecap="round"
                stroke-width="6"
              />
              <path
                d="M349 130L5.00002 130C2.79088 130 1.00001 131.791 1.00001 134L1.00001 264"
                stroke={`url(#${id}-blue-pulse-1)`}
                stroke-linecap="round"
                stroke-width="2"
              />
              <circle fill="#00b4d8" r="2.5">
                <animateMotion
                  dur="3.5s"
                  {...{
                    path: 'M349 130L5.00002 130C2.79088 130 1.00001 131.791 1.00001 134L1.00001 264',
                  }}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  dur="3.5s"
                  keyTimes="0;0.1;0.9;1"
                  repeatCount="indefinite"
                  values="0;0.9;0.9;0"
                />
              </circle>
            </g>

            {/* Orange animated line - center right */}
            <g>
              <path
                stroke="currentColor"
                stroke-opacity=".12"
                d="M547 150L633 150C635.209 150 637 151.791 637 154L637 236C637 238.209 635.209 240 633 240L488 240C485.791 240 484 241.791 484 244L484 264"
                stroke-linecap="round"
              />
              <path
                d="M547 150L633 150C635.209 150 637 151.791 637 154L637 236C637 238.209 635.209 240 633 240L488 240C485.791 240 484 241.791 484 244L484 264"
                opacity="0.3"
                stroke={`url(#${id}-orange-pulse-2)`}
                stroke-width="6"
              />
              <path
                d="M547 150L633 150C635.209 150 637 151.791 637 154L637 236C637 238.209 635.209 240 633 240L488 240C485.791 240 484 241.791 484 244L484 264"
                stroke={`url(#${id}-orange-pulse-2)`}
                stroke-width="2"
              />
            </g>

            {/* Blue animated line - center left */}
            <g>
              <path
                stroke="currentColor"
                stroke-opacity=".12"
                d="M349 150L261 150C258.791 150 257 151.791 257 154L257 236C257 238.209 258.791 240 261 240L406 240C408.209 240 410 241.791 410 244L410 264"
                stroke-linecap="round"
              />
              <path
                d="M349 150L261 150C258.791 150 257 151.791 257 154L257 236C257 238.209 258.791 240 261 240L406 240C408.209 240 410 241.791 410 244L410 264"
                opacity="0.3"
                stroke={`url(#${id}-blue-pulse-2)`}
                stroke-linecap="round"
                stroke-width="6"
              />
              <path
                d="M349 150L261 150C258.791 150 257 151.791 257 154L257 236C257 238.209 258.791 240 261 240L406 240C408.209 240 410 241.791 410 244L410 264"
                stroke={`url(#${id}-blue-pulse-2)`}
                stroke-linecap="round"
                stroke-width="2"
              />
            </g>

            {/* Pink animated line - top */}
            <g>
              <path
                stroke="currentColor"
                stroke-opacity=".12"
                d="M506 96L506 0"
                stroke-linecap="round"
              />
              <path
                d="M506 96L506 0"
                opacity="0.3"
                stroke={`url(#${id}-pink-pulse)`}
                stroke-linecap="round"
                stroke-width="6"
              />
              <path
                d="M506 96L506 0"
                stroke={`url(#${id}-pink-pulse)`}
                stroke-linecap="round"
                stroke-width="2"
              />
              <circle fill="#ff0080" r="2">
                <animateMotion dur="2.5s" {...{ path: 'M506 96L506 0' }} repeatCount="indefinite" />
                <animate
                  attributeName="opacity"
                  dur="2.5s"
                  keyTimes="0;0.1;0.9;1"
                  repeatCount="indefinite"
                  values="0;0.9;0.9;0"
                />
              </circle>
            </g>

            {/* Chip ambient halo */}
            <ellipse cx="448" cy="136" fill={`url(#${id}-halo)`} rx="180" ry="90" />

            {/* Junction nodes at chip connection points */}
            <g>
              <circle fill="#ff8700" fill-opacity=".6" cx="547" cy="130" r="2.5">
                <animate attributeName="opacity" dur="2s" repeatCount="indefinite" values="0.4;1;0.4" />
              </circle>
              <circle fill="#00b4d8" fill-opacity=".6" cx="349" cy="130" r="2.5">
                <animate
                  attributeName="opacity"
                  dur="2.2s"
                  repeatCount="indefinite"
                  values="0.4;1;0.4"
                />
              </circle>
              <circle fill="#ff8700" fill-opacity=".4" cx="547" cy="150" r="2">
                <animate
                  attributeName="opacity"
                  dur="2.5s"
                  repeatCount="indefinite"
                  values="0.3;0.8;0.3"
                />
              </circle>
              <circle fill="#00b4d8" fill-opacity=".4" cx="349" cy="150" r="2">
                <animate
                  attributeName="opacity"
                  dur="2.3s"
                  repeatCount="indefinite"
                  values="0.3;0.8;0.3"
                />
              </circle>
              <circle fill="#ed6392" fill-opacity=".6" cx="506" cy="96" r="2.5">
                <animate attributeName="opacity" dur="2s" repeatCount="indefinite" values="0.4;1;0.4" />
              </circle>
            </g>

            {/* Connector paths: traces -> card columns */}
            {/* Blue left -> Card 1 (React) */}
            <g>
              <path
                stroke="currentColor"
                stroke-opacity=".12"
                d="M1 264 C1 290 60 320 148 320"
                stroke-linecap="round"
              />
              <path
                d="M1 264 C1 290 60 320 148 320"
                opacity="0.2"
                stroke={`url(#${id}-blue-conn)`}
                stroke-linecap="round"
                stroke-width="5"
              />
              <path
                d="M1 264 C1 290 60 320 148 320"
                stroke={`url(#${id}-blue-conn)`}
                stroke-linecap="round"
                stroke-width="1.5"
              />
              <circle fill="currentColor" fill-opacity=".15" cx="148" cy="320" r="2.5" />
            </g>

            {/* Blue center-left -> Card 2 (Turbopack) */}
            <g>
              <path
                stroke="currentColor"
                stroke-opacity=".12"
                d="M410 264 C410 290 430 320 445 320"
                stroke-linecap="round"
              />
              <path
                d="M410 264 C410 290 430 320 445 320"
                opacity="0.2"
                stroke={`url(#${id}-mixed-conn)`}
                stroke-linecap="round"
                stroke-width="5"
              />
              <path
                d="M410 264 C410 290 430 320 445 320"
                stroke={`url(#${id}-mixed-conn)`}
                stroke-linecap="round"
                stroke-width="1.5"
              />
            </g>

            {/* Orange center-right -> Card 2 (Turbopack) */}
            <g>
              <path
                stroke="currentColor"
                stroke-opacity=".12"
                d="M484 264 C484 290 462 320 445 320"
                stroke-linecap="round"
              />
              <path
                d="M484 264 C484 290 462 320 445 320"
                opacity="0.2"
                stroke={`url(#${id}-mixed-conn)`}
                stroke-linecap="round"
                stroke-width="5"
              />
              <path
                d="M484 264 C484 290 462 320 445 320"
                stroke={`url(#${id}-mixed-conn)`}
                stroke-linecap="round"
                stroke-width="1.5"
              />
              <circle fill="currentColor" fill-opacity=".15" cx="445" cy="320" r="2.5" />
            </g>

            {/* Orange right -> Card 3 (SWC) */}
            <g>
              <path
                stroke="currentColor"
                stroke-opacity=".12"
                d="M826 264 C826 290 800 320 748 320"
                stroke-linecap="round"
              />
              <path
                d="M826 264 C826 290 800 320 748 320"
                opacity="0.2"
                stroke={`url(#${id}-orange-conn)`}
                stroke-linecap="round"
                stroke-width="5"
              />
              <path
                d="M826 264 C826 290 800 320 748 320"
                stroke={`url(#${id}-orange-conn)`}
                stroke-linecap="round"
                stroke-width="1.5"
              />
              <circle fill="currentColor" fill-opacity=".15" cx="748" cy="320" r="2.5" />
            </g>
          </svg>
          <div class="cu-circuit-chip">
            <i />
            {slots.label?.() ?? 'Powered By'}
            <i />
          </div>
        </div>
        <div class="cu-circuit-stack">
          {slots.default?.() ?? (
            <>
              {' '}
              <TechCard
                description="The library for web and native user interfaces. Next.js is built on the latest React features, including Server Components and Actions."
                glowColor="rgba(0, 180, 216, 0.15)"
                glowDelay={0}
                href="https://react.dev"
                icon={<ReactIcon />}
                name="React"
              />
              <TechCard
                description={
                  <>
                    An incremental bundler optimized for JavaScript and TypeScript, written in Rust{' '}
                    <RustIcon />, and built into Next.js.
                  </>
                }
                glowColor="rgba(180, 120, 255, 0.15)"
                glowDelay={0.8}
                href="https://turbo.build/pack"
                icon={<TurbopackIcon />}
                name="Turbopack"
              />
              <TechCard
                description={
                  <>
                    An extensible Rust <RustIcon /> based platform for the next generation of fast
                    developer tools, and can be used for both compilation and minification.
                  </>
                }
                glowColor="rgba(255, 135, 0, 0.15)"
                glowDelay={1.6}
                href="https://swc.rs"
                icon={<SwcIcon />}
                name="Speedy Web Compiler"
              />
            </>
          )}
        </div>
      </div>
    )
  },
  {
    name: 'CircuitBoard',
    slots: Object as SlotsType<{ default?: () => VNodeChild; label?: () => VNodeChild }>,
  },
)
function TechCard({
  name,
  href,
  icon,
  description,
  glowColor,
  glowDelay,
}: {
  name: string
  href: string
  icon: VNodeChild
  description: VNodeChild
  glowColor: string
  glowDelay: number
}) {
  return (
    <a
      class="cu-circuit-card"
      href={href}
      rel="noopener noreferrer"
      target="_blank"
      style={{ '--glow': glowColor, '--lag': glowDelay + 's' }}
    >
      {icon}
      <h3>
        {name}
        <ArrowUpRight size={16} />
      </h3>
      <p>{description}</p>
    </a>
  )
}
function ReactIcon() {
  return glyph('Bloom', { width: 48, height: 48 }, '#29b999')
}
function TurbopackIcon() {
  return glyph('Tile', { width: 48, height: 48 })
}
function SwcIcon() {
  return glyph('Stack', { width: 48, height: 48 })
}
function RustIcon() {
  return glyph('Pulse', { width: 16, height: 16, style: { verticalAlign: 'text-bottom' } }, '#dd643d')
}
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
