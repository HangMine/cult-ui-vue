# File Icons · Cult UI Vue

Browse a grid of file and tool icons and inspect the Vue imports behind each symbol.

Install file-icons.json to use the component in your own layout. Choose Include demo (file-icons-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/file-icons/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/file-icons.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/file-icons-demo.json)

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
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/file-icons.json
```

`src/cult-ui/items/file-icons.ts`

Vite · `src/App.vue`

```ts
import { FileIcons } from './cult-ui/items/file-icons'
```

```vue
<script setup lang="ts">
import { FileIcons, Icons } from './cult-ui/items/file-icons'
</script>
<template>
  <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 18px; width: min(100%, 280px)">
    <span
      v-for="(_, name) in Icons"
      :key="name"
      :title="name"
      style="display: grid; place-items: center; font-size: 25px"
    >
      <FileIcons :language="name" role="img" :aria-label="name" />
    </span>
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { FileIcons } from '~~/src/cult-ui/items/file-icons'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/file-icons`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { FileIcons } from 'cult-ui-vue/file-icons'
import 'cult-ui-vue/styles/file-icons.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/file-icons.css'
import { FileIcons, Icons } from 'cult-ui-vue/file-icons'
</script>
<template>
  <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 18px; width: min(100%, 280px)">
    <span
      v-for="(_, name) in Icons"
      :key="name"
      :title="name"
      style="display: grid; place-items: center; font-size: 25px"
    >
      <FileIcons :language="name" role="img" :aria-label="name" />
    </span>
  </div>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/file-icons-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./file-icons-demo.json
```

`src/cult-ui/examples/file-icons.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import FileIconsDemo from './cult-ui/examples/file-icons.vue'
</script>

<template>
  <FileIconsDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import FileIconsDemo from '~~/src/cult-ui/examples/file-icons.vue'
</script>

<template>
  <FileIconsDemo />
</template>
```

These demos provide UI and local interactions. Connect your own services in the host app.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `FileIcons`
- `language: string` (required)

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { FileIcons, Icons } from './cult-ui/items/file-icons'
</script>
<template>
  <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 18px; width: min(100%, 280px)">
    <span
      v-for="(_, name) in Icons"
      :key="name"
      :title="name"
      style="display: grid; place-items: center; font-size: 25px"
    >
      <FileIcons :language="name" role="img" :aria-label="name" />
    </span>
  </div>
</template>
```

## Component source · `file-icons.tsx`

This is the primary implementation. The source JSON includes related styles and local imports.

```tsx
import { glyph, type Drawing } from '../shared/artwork'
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
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
