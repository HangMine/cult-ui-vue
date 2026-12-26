# Cult UI Vue

**[Live gallery](https://hangmine.github.io/cult-ui-vue/)** · [Try LightBoard](https://hangmine.github.io/cult-ui-vue/components/lightboard/) · [简体中文](README.zh-CN.md) · [Porting notes](PORTING.md) · [Contributing](CONTRIBUTING.md) · [Credits](NOTICE.md)

An **independent Vue 3 port** of [Cult UI](https://github.com/nolly-studio/cult-ui) with **141 interactive examples** across 13 categories. Try a component, inspect its API and copy the TypeScript source. You can also import just that component and its CSS. The package is tested with Nuxt SSR.

![Cult UI Vue gallery showing the LightBoard LED display, Dynamic Island and Halo Button](docs/images/gallery.png)

## Try LightBoard

On a phone, tap **Chinese**, **English** or **Digits** to try a preset. You can also type `你好 Vue`, enter `12:34` for seven-segment digits or use the pencil to draw on the LED grid. Try [Dynamic Island](https://hangmine.github.io/cult-ui-vue/components/dynamic-island/) for animated layouts or [Halo Select](https://hangmine.github.io/cult-ui-vue/components/halo-select/) for keyboard interactions.

### Run the gallery locally

Use Node 24.18 and pnpm 10.24.0. From the repository root or the extracted source folder, run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the address printed by Vite. LightBoard is the first tile. Press **Ctrl/⌘ K** to search in English or Chinese. Switch between the preview, example and source to see how a component works.

The built gallery has a shareable page for each example. LightBoard opens at `components/lightboard/` in English and `zh/components/lightboard/` in Chinese, relative to the gallery root. Existing links such as `#/lightboard` still work in the built site, during development and in the single-file gallery.

### Build the downloads

Source checkouts exclude generated downloads. Run the following commands to create the static site, package and offline gallery, then start the preview.

```sh
pnpm check
pnpm build:offline
pnpm preview
```

The static site and tarball are in `site/`. The offline file is `artifacts/cult-ui-vue.html`. Run `pnpm delivery` to prepare separate source and preview ZIPs. [Contributing](CONTRIBUTING.md) covers the complete browser and consumer suite.

### From a preview ZIP

Extract the ZIP and open **`cult-ui-vue.html`** at its root. The HTML includes examples, source downloads, the package and credits. It works offline without a dev server.

To try it over a trusted LAN, run `phone.cmd` on Windows or `node phone/preview.mjs` from that same folder. With Node installed, the optional launcher serves the single HTML file on one private IPv4 address. Anyone on that network with the link can access the gallery and its downloads. Use `--host=<local-IPv4>` to choose an adapter and Ctrl+C to stop.

## Add a component

Use Vue **`^3.5.22`** (3.5.22 through 3.x). The first release is distributed as a tarball. [Download cult-ui-vue-0.1.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.1.0.tgz) into your project root, or copy it from a local build in `site/`. Then run

```sh
npm install ./cult-ui-vue-0.1.0.tgz
```

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { HaloButton } from 'cult-ui-vue/halo-button'
import 'cult-ui-vue/styles/halo-button.css'

const count = ref(0)
</script>

<template>
  <HaloButton @click="count++">Saved {{ count }}</HaloButton>
</template>
```

To share one stylesheet across a whole app, import `cult-ui-vue/style.css` once in your app entry or the `css` array in Nuxt. Named imports such as `import { HaloButton, LightBoard } from 'cult-ui-vue'` also work. The compiled entries use standard Vue and CSS. They do not require Tailwind or a JSX compiler.

### Own the source

Open [Halo Button](https://hangmine.github.io/cult-ui-vue/components/halo-button/) in the gallery and choose **Install → Source files**. Leave **Include a working demo** checked. Save `halo-button-demo.json` in the root of a Vue + TypeScript app and run

```sh
npx shadcn-vue@2.9.0 add ./halo-button-demo.json
```

The CLI writes the example to `src/cult-ui/examples/halo-button.vue` and the public entry to `src/cult-ui/items/halo-button.ts`. The entry imports its CSS. Keep the shared files and licenses when moving it. Items with `.tsx` use Vue JSX. For Vite, add `@vitejs/plugin-vue-jsx` alongside `@vitejs/plugin-vue` and set `jsx: "preserve"` and `jsxImportSource: "vue"` in the TypeScript compiler options.

Carousel captures and the twilight movie are gallery assets. Choose **Include a working demo** to download the media used by an example. The package contains component code, runtime assets, documentation and notices.

### Theme and motion

Add `class="dark"` or `data-cu-theme="dark"` to the page root to include teleported dialogs and menus. Set CSS variables such as `--background`, `--card`, `--foreground`, `--primary`, `--primary-foreground`, `--muted`, `--muted-foreground`, `--border` and `--ring` to customize the palette. Use complete CSS color values. The default theme works without a provider.

Animation controls respect the operating system's reduced motion preference. Canvas and shader demos have a static or CSS fallback where applicable. Video services load on demand. Local data examples do not sign users in, contact an AI provider or upload files to a server.

## Scope and provenance

The snapshot tracks **137 public registry components**, plus 4 additional upstream files. There are 18 compatibility entry points. The registry contains 159 component items and 141 examples. Aliases share their canonical implementation.

This is a Vue adaptation of the pinned open-source snapshot. Slots, state bindings, animation details and service integrations can differ from the React examples. See [porting notes](PORTING.md) for exact scope, known differences and verification commands. The [original MIT license](LICENSE) and [third-party notices](NOTICE.md) travel with the package.
