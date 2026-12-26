export { DitherImage, DitherImageFrame, DitherImageReveal, DitherImageContent, DitherImageOverlay, DitherImageCaption } from '../components/dither-image'
import type { PublicProps } from '../shared/public-props'
export type { DitherAspectRatio, DitherRevealDirection, DitherSize } from '../components/dither-image'
export type DitherImageCaptionProps = PublicProps<typeof import('../components/dither-image').DitherImageCaption>
export type DitherImageContentProps = PublicProps<typeof import('../components/dither-image').DitherImageContent>
export type DitherImageFrameProps = PublicProps<typeof import('../components/dither-image').DitherImageFrame>
export type DitherImageOverlayProps = PublicProps<typeof import('../components/dither-image').DitherImageOverlay>
export type DitherImageProps = PublicProps<typeof import('../components/dither-image').DitherImage>
export type DitherImageRevealProps = PublicProps<typeof import('../components/dither-image').DitherImageReveal>
