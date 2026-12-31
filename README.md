# Cult UI Vue

**[Live gallery](https://hangmine.github.io/cult-ui-vue/)** · [Try LightBoard](https://hangmine.github.io/cult-ui-vue/components/lightboard/) · [简体中文](README.zh-CN.md) · [Porting notes](PORTING.md) · [Contributing](CONTRIBUTING.md) · [Credits](NOTICE.md)

An **independent Vue 3 port** of [Cult UI](https://github.com/nolly-studio/cult-ui) with **141 interactive examples** across 13 categories. Install editable source with **shadcn-vue**, use the compiled package with **Nuxt**, or connect [Cursor, Claude Code and Codex](https://hangmine.github.io/cult-ui-vue/mcp.md) to the registry via MCP.

![Cult UI Vue gallery showing the LightBoard LED display, Dynamic Island and Halo Button](docs/images/gallery.png)

## Install with shadcn-vue

Start with Vue **3.5.22+** and TypeScript in a [shadcn-vue project](https://www.shadcn-vue.com/docs/installation). Install [LightBoard](https://hangmine.github.io/cult-ui-vue/components/lightboard/) by URL. No registry configuration is needed for this command.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/lightboard.json
```

Use the generated entry in `src/App.vue`. It imports its own CSS.

```vue
<script setup lang="ts">
import { LightBoard } from './cult-ui/items/lightboard'
</script>

<template>
  <LightBoard text="08:45" font="7segment" />
</template>
```

In the default Nuxt 4 layout, import from `~~/src/cult-ui/items/lightboard` inside `app/app.vue`. The CLI writes to `src/cult-ui` at the project root. To include an editable example, install `lightboard-demo.json` instead.

### Recover empty license files

If an older shadcn-vue install left blank `LICENSE.txt`, `NOTICE.txt` or third-party notices under `src/cult-ui`, [download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) and extract it. From the extracted folder or this repository, use Node 24.18 to check your app. Replace the quoted path with its project root.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

Review the listed files, then append `--apply` to the same command. The tool works offline and fills only known, empty notices. It skips missing files, links, files with existing text and all component code. Avoid a blanket reinstall with `--overwrite` if you edited the components.

### Use the @cult-ui-vue namespace

Merge this entry into `registries` in your existing `components.json`. Keep other registries and settings.

```json
{
  "registries": {
    "@cult-ui-vue": "https://hangmine.github.io/cult-ui-vue/r/{name}.json"
  }
}
```

```sh
npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-select
```

### Reuse your own UI controls

With Tailwind CSS v4, choose a `-shadcn` block to reuse your project's Button, Popover, Command, Dialog and form controls. The CLI resolves your UI alias and offers to install missing controls. When prompted, keep your customized files.

```sh
npx shadcn-vue@2.9.0 add @cult-ui-vue/prompt-library-shadcn
```

Import `PromptLibraryShadcn.vue` from `src/cult-ui/shadcn/`. Bind `v-model:prompts` to your prompt list and handle `@insert` to update your input. See the [working integration](https://github.com/HangMine/cult-ui-vue/blob/main/tests/consumer/shadcn/App.vue) for all five blocks, including `ai-instructions-shadcn`, `border-beam-button-shadcn`, `copy-button-shadcn` and `color-picker-shadcn`. The standard entries work independently of Tailwind.

## Try LightBoard

Type your local station name, then enter `08:45`. The demo switches to seven-segment digits. In your own app, set `font="7segment"` and update `text` for a live clock. On a phone, try the presets or draw on the grid with the pencil.

Try [Dynamic Island](https://hangmine.github.io/cult-ui-vue/components/dynamic-island/) for animated layouts or [Halo Select](https://hangmine.github.io/cult-ui-vue/components/halo-select/) for keyboard interactions.

### Run the gallery locally

Use Node 24.18 and pnpm 10.24.0. From the repository root or the extracted source folder, run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the address printed by Vite. LightBoard is the first tile. Press **Ctrl/⌘ K** to search in English or Chinese. Select a category to browse its gallery or expand the arrow to jump to a component. Switch between the preview, example and source to see how it works.

Under **Quick start**, choose shadcn-vue or the downloaded package, then Vite or Nuxt 4. The command and imports update together. **Include demo** installs the interactive example, its styles and its dependencies. The **Example** tab shows editable code and links any extra media required by the package version.

**Run in StackBlitz** sends the selected example's source and dependencies to StackBlitz only when you click it. Your preview input stays local. The offline gallery downloads a standalone Vite project as a ZIP. Extract it, then run `npm install` and `npm run dev` in that folder. Installing dependencies requires network access.

The built gallery has a shareable page for each example. LightBoard opens at `components/lightboard/` in English and `zh/components/lightboard/` in Chinese, relative to the gallery root. Existing links such as `#/lightboard` still work in the built site, during development and in the single-file gallery.

### Build the downloads

Source checkouts exclude generated downloads. Run the following commands to create the static site, package and offline gallery, then start the preview.

```sh
pnpm check
pnpm build:offline
pnpm preview
```

The static site and tarball are in `site/`. The offline file is `artifacts/cult-ui-vue.html`. Run `pnpm delivery` to prepare separate source and preview ZIPs. [Contributing](CONTRIBUTING.md) covers the complete browser and consumer suite.

### Docs for coding assistants

Use the [MCP setup guide](https://hangmine.github.io/cult-ui-vue/mcp.md) to search the registry, inspect dependencies and install components from your editor. For tools that read plain text, start with [llms.txt](https://hangmine.github.io/cult-ui-vue/llms.txt).

Open **AI docs** in the menu for the English (`llms.txt`) or Chinese (`zh/llms.txt`) component index. On a component page, **Copy Markdown** includes installation steps, dependencies, API details, a Vue example and the main source file. If clipboard access is unavailable, the text is selected for manual copying. You can also download the index and individual pages from the offline gallery.

The **AI** category contains 17 interactive UI examples. The gallery never sends your input or copied documentation to an AI provider.

### From a preview ZIP

Extract the ZIP and open **`cult-ui-vue.html`** at its root. The HTML includes examples, source downloads, the package and credits. It works offline without a dev server.

To try it over a trusted LAN, run `phone.cmd` on Windows or `node phone/preview.mjs` from that same folder. With Node installed, the optional launcher serves the single HTML file on one private IPv4 address. Anyone on that network with the link can access the gallery and its downloads. Use `--host=<local-IPv4>` to choose an adapter and Ctrl+C to stop.

## Use the compiled package

Use Vue **`^3.5.22`** (3.5.22 through 3.x). The compiled package is available as a tarball and has not been published to npm. [Download cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) into your project root, or copy it from a local build in `site/`. Then run

```sh
npm install ./cult-ui-vue-0.2.3.tgz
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

### Install from a local JSON file

Open [Halo Button](https://hangmine.github.io/cult-ui-vue/components/halo-button/) in the gallery and choose **Install → Source files**. Leave **Include a working demo** checked. Save `halo-button-demo.json` in the root of a Vue + TypeScript app and run

```sh
npx shadcn-vue@2.9.0 add ./halo-button-demo.json
```

The CLI writes the example to `src/cult-ui/examples/halo-button.vue` and the public entry to `src/cult-ui/items/halo-button.ts`. The entry imports its CSS. Keep the shared files and licenses when moving it. Items with `.tsx` use Vue JSX. For Vite, add `@vitejs/plugin-vue-jsx` alongside `@vitejs/plugin-vue` and set `jsx: "preserve"` and `jsxImportSource: "vue"` in the TypeScript compiler options.

Carousel captures and the twilight movie are gallery assets. Choose **Include a working demo** to download the media used by an example. The package contains component code, runtime assets, documentation and notices.

### Theme and motion

Add `class="dark"` or `data-cu-theme="dark"` to the page root to include teleported dialogs and menus. Set CSS variables such as `--background`, `--card`, `--foreground`, `--primary`, `--primary-foreground`, `--muted`, `--muted-foreground`, `--border`, `--input`, `--popover`, `--accent`, `--ring` and `--radius` to customize the palette. Use complete CSS values such as `oklch(0.5 0.13 163)` and `0.625rem`. The default theme works without a provider.

Animation controls respect the operating system's reduced motion preference. Canvas and shader demos have a static or CSS fallback where applicable. Video services load on demand. Local data examples do not sign users in, contact an AI provider or upload files to a server.

## Scope and provenance

The pinned [upstream registry](https://github.com/nolly-studio/cult-ui/blob/d71b1428b811c2779d46ea41b7ef8c9f9c9991c2/apps/www/registry.json) lists 154 UI entries, including 17 deprecated aliases. The Vue gallery counts **137 distinct implementations** plus 4 additional upstream files. The Vue registry also accepts the 17 old names and `expandable-card`, for 159 component entries, 141 examples and 5 optional shadcn-vue blocks.

This is a Vue adaptation of the pinned open-source snapshot. Slots, state bindings, animation details and service integrations can differ from the React examples. See [porting notes](PORTING.md) for exact scope, known differences and verification commands. The [original MIT license](LICENSE) and [third-party notices](NOTICE.md) travel with the package.
