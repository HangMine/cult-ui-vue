import { glyph } from './artwork'
import { type Component, type VNode } from 'vue'
export interface OSSProject {
  id: string
  name: string
  tagline: string
  description: string
  stars: string
  contributors: string
  exploreUrl: string
  image?: string
  icon: Component | VNode
}
export const defaultOSSSectionProjects: OSSProject[] = [
  {
    id: 'vite',
    name: 'Vite',
    tagline: 'The build tool for the web',
    description:
      'Vite is the default choice for single-page web applications and the foundation for fullstack frameworks like TanStack Start, Nuxt, SvelteKit and more.',
    stars: '78.3k',
    contributors: '1,235',
    exploreUrl: 'https://vite.dev',
    icon: () => glyph('Tile', { width: 24, height: 24 }),
  },
  {
    id: 'vitest',
    name: 'Vitest',
    tagline: 'The next-generation test runner',
    description:
      'Vitest is a feature-rich test runner that understands your Vite config, is Jest-compatible, and works out-of-the-box with TypeScript & ESM.',
    stars: '16.0k',
    contributors: '713',
    exploreUrl: 'https://vitest.dev',
    icon: () => glyph('Stack', { width: 24, height: 24 }),
  },
  {
    id: 'rolldown',
    name: 'Rolldown',
    tagline: 'The blazing fast JavaScript bundler',
    description:
      'Rolldown is a Rust-based bundler with Rollup-compatible API, and esbuild-equivalent performance & feature set. It also powers Vite version 8 and above.',
    stars: '12.9k',
    contributors: '152',
    exploreUrl: 'https://rolldown.rs',
    icon: () => glyph('Bloom', { width: 24, height: 24 }),
  },
  {
    id: 'oxc',
    name: 'Oxc',
    tagline: 'The fastest JavaScript language toolchain',
    description:
      'Oxc is the foundation of our unified toolchain. It includes linter (oxlint), formatter (oxfmt), parser, resolver, transformer, and minifier, all with state-of-the-art performance.',
    stars: '19.1k',
    contributors: '314',
    exploreUrl: 'https://oxc.rs',
    icon: () => glyph('Tide', { width: 24, height: 24 }),
  },
]
