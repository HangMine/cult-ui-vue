import type { Component } from 'vue'
import { glyph, type Drawing } from './artwork'
export interface CarouselLogo {
  name: string
  id: number | string
  img: Component | string
}
const names: Drawing[] = ['Stack', 'Bloom', 'Pulse', 'Tile', 'Loop', 'Grove', 'Tide', 'Pixel']

export const brandLogos: CarouselLogo[] = names.map((name, index) => ({
  id: index + 1,
  name,
  img: () => glyph(name),
}))
