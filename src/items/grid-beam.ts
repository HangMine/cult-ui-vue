export { default as GridBeam, GridBeamCanvas, GridBeamDividers, GridBeamContent, useGridBeam, PALETTES, resolveGridBeamPalette } from '../components/grid-beam.vue'
import type { PublicProps } from '../shared/public-props'
export type { BeamCanvasRuntimeConfig, GridBeamColorScheme, GridBeamPaletteKey, GridBeamPaletteLayers, GridBeamThemeProp, PaletteBand, RGB, UseGridBeamOptions } from '../shared/beams'
export type GridBeamCanvasProps = PublicProps<typeof import('../components/grid-beam.vue').GridBeamCanvas>
export type GridBeamContentProps = PublicProps<typeof import('../components/grid-beam.vue').GridBeamContent>
export type GridBeamDividersProps = PublicProps<typeof import('../components/grid-beam.vue').GridBeamDividers>
export type GridBeamProps = PublicProps<typeof import('../components/grid-beam.vue').default>
export type UseGridBeamResult = ReturnType<typeof import('../components/grid-beam.vue').useGridBeam>
