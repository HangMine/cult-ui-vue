# Credits and source notices

Cult UI Vue is an independent Vue 3 adaptation. The upstream authors have not endorsed this distribution. This document records provenance. Preserve the relevant copyright, attribution and license notices when copying components.

## Cult UI

The component designs, original examples and registry originate from [Cult UI by Jordan Gilliam](https://github.com/nolly-studio/cult-ui/tree/d71b1428b811c2779d46ea41b7ef8c9f9c9991c2). Copyright (c) 2023 Jordan-Gilliam. See the MIT license in LICENSE. The Vue implementation uses Vue templates, composables and Reka UI primitives in place of the original framework. The supplied metadata records source paths and hashes. The port covers the public, open-source registry only.

## Artwork for the Vue port

- The gallery's GitHub links use [mark-github-16](https://github.com/primer/octicons/blob/main/icons/mark-github-16.svg) from Primer Octicons. Copyright (c) 2026 GitHub Inc., MIT. See [licenses/octicons.txt](licenses/octicons.txt).
- The Mint Fold vector, procedural CSS textures, pixel sunrise and geometric illustrations were created for this port. The heatmap and liquid metal masks are built from the vector with Paper Shaders. The default heatmap uses a custom fragment shader. Other supplied images use the library shader.
- The desktop wallpaper and isolated retro display frame were generated with OpenAI ImageGen for the Vue examples and encoded locally as WebP. The screen contents and dock controls are separate Vue elements.
- The five carousel images are local captures of the Vue examples. The five-second silent twilight video and poster are generated locally. The demo files travel with their examples, separately from the compiled library.
- Some component names, icon keys and exported identifiers are kept for API compatibility. Their example glyphs are independent illustrations. Names of products and projects are used for identification and attribution. They do not imply sponsorship or endorsement.

## Rendering and imagery

- [metal-fx 1.0.4](https://github.com/Jakubantalik/metal-fx/tree/be1bf89c63056521a4e8224f368768314c9006f7) and [border-beam 1.0.1](https://github.com/Jakubantalik/border-beam/tree/9667a8662702e5791c4f3ee9786bfe5491698b6a) by Jakub Antalik. MIT. Renderer, reflection, gradient and timing logic adapted for Vue, per-material drawing, scoped styles and reduced motion. See licenses/metal-fx.txt and licenses/border-beam.txt.
- [COBE](https://github.com/shuding/cobe) by Shu Ding. MIT. The globe fallback uses its land mask. See licenses/cobe.txt.
- [Dither plugin](https://github.com/flornkm/dither-plugin) by Florian Kiem. MIT. Dither patterns adapted to CSS. See licenses/dither-plugin.txt.
- Powered by [Paper Shaders](https://shaders.paper.design), copyright 2026 Paper. The package is an external dependency of the ESM build. The gallery also bundles the shader implementation. See licenses/paper-shaders.txt and licenses/paper-shaders-notice.txt.

## Fonts and dependencies

[Geist Pixel](https://vercel.com/blog/introducing-geist-pixel) by Vercel in collaboration with basement.studio is included in the pixel styles under the SIL Open Font License 1.1. See licenses/geist-pixel.txt. The gallery uses the local Fontsource builds of Geist, Geist Mono and Pixelify Sans. Their OFL texts are included under licenses.

The gallery includes code from Vue, Reka UI, VueUse, Lucide, Highlight.js, Vimeo Player, clsx, fflate and their dependencies under their respective licenses. The gallery credits download lists the bundled modules and license texts. Individual JSON items carry the Cult UI license and the notices for included adaptations alongside their source files. External npm dependencies retain their own licenses.
