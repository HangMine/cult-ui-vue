var e=`import { glyph, type Drawing } from '../shared/artwork'
import { withNativeAttrs } from '../shared/native-attrs'
// SVG artwork from the Cult UI file-icons registry entry. See LICENSE.
import { File, FileCode, FileJson, Palette, Terminal } from '@lucide/vue'
import { defineComponent, type SVGAttributes } from 'vue'
type IconProps = SVGAttributes
// Preserve existing keys and file extension lookup. These are decorative glyphs,
// not official product or payment marks.
const symbol = (name: Drawing) => (props: IconProps) =>
  glyph(name, { width: 24, height: 24, 'aria-hidden': undefined, ...props })
export const Icons = {
  logo: symbol('Stack'),
  twitter: symbol('Pulse'),
  gitHub: symbol('Loop'),
  radix: symbol('Tile'),
  aria: symbol('Bloom'),
  npm: symbol('Tide'),
  yarn: symbol('Loop'),
  pnpm: symbol('Pixel'),
  react: symbol('Grove'),
  tailwind: symbol('Pulse'),
  google: symbol('Bloom'),
  apple: symbol('Grove'),
  paypal: symbol('Tile'),
  spinner: (props: IconProps) => (
    <svg
      fill="none"
      height="24"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
      viewBox="0 0 24 24"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  ),
  json: (props: IconProps) => <FileJson {...props} fill="none" />,
  ts: (props: IconProps) => <FileCode {...props} fill="none" />,
  css: (props: IconProps) => <Palette {...props} fill="none" />,
  bash: (props: IconProps) => <Terminal {...props} fill="none" />,
  v0: symbol('Tile'),
}
export function getIconForLanguageExtension(language: string) {
  const name =
    language.toLowerCase() === 'github' ? 'gitHub' : language.toLowerCase().split('.').at(-1) || ''
  const key =
    (
      {
        js: 'ts',
        jsx: 'ts',
        tsx: 'ts',
        typescript: 'ts',
        javascript: 'ts',
        scss: 'css',
        shell: 'bash',
        sh: 'bash',
      } as Record<string, string>
    )[name] ?? name
  const Icon = Object.hasOwn(Icons, key) ? Icons[key as keyof typeof Icons] : undefined
  return Icon ? <Icon width="1em" height="1em" fill="currentColor" /> : <File size="1em" />
}
export const FileIcons = withNativeAttrs(
  'svg',
  defineComponent({
    name: 'FileIcons',
    props: { language: { type: String, required: true } },
    setup(p) {
      return () => getIconForLanguageExtension(p.language)
    },
  }),
)
`;export{e as default};