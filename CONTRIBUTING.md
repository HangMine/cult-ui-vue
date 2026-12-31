# Working on Cult UI Vue

Use Node 24.18, pnpm 10.24.0 and the committed lockfile. Install the browsers once for integration tests.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium firefox webkit
pnpm dev
```

Use `pnpm check` for a full local build. Use `pnpm verify` for the full set of local and isolated consumer checks, the verification summary and the two ZIP files. This longer command accesses the public npm registry to install new consumer fixtures. It populates `site/`, including the documentation downloads. The dev server continues to use the live source files. Rebuild before checking the registry, tarball, gallery downloads or the offline file.

### Quick start and runnable examples

`pnpm dev` generates registry files before starting Vite. The preview uses the live component. After editing source or demos, run `pnpm build:registry` and reload the page to refresh the installable code. Run `pnpm build` to refresh the package as well.

Use `docs/starters.ts` when a component needs required props, slots, external media or extra packages for the full demo. A basic snippet must work with only the component installation and Vue. Keep full examples in `examples/`. Both StackBlitz and the offline ZIP use `docs/playground.ts` and the same source registry. The Vite 7 toolchain in those projects avoids native Rolldown bindings in WebContainers.

After building, `pnpm test:playground` checks the copied imports and mounts five variants per component in Chromium. Run `pnpm test:playground:nuxt` to render and hydrate the same five variants in Nuxt 4. The source and package versions use separate app roots so a missing media import fails the build. Both checks run in `pnpm verify`. The SDK test intercepts the form before submission. No external project is created.

## Where to edit

| Path                               | Purpose                                                            |
| ---------------------------------- | ------------------------------------------------------------------ |
| `src/components/`                  | One primary Vue, TS or TSX implementation per entry                |
| `src/shared/`                      | Composables, compound components and framework-independent engines |
| `src/styles/`                      | Scoped tokens, component CSS and reduced motion rules              |
| `examples/`                        | Small, runnable consumer examples named by component ID            |
| `catalog/groups/`                  | Display metadata, source mapping, primary names and named parts    |
| `catalog/descriptions.json`        | English and Chinese descriptions of the Vue examples               |
| `catalog/type-sources.json`        | Explicit mappings for public types                                 |
| `docs/`                            | Bilingual gallery, search, previews, references and downloads      |
| `registry/`                        | Optional shadcn-vue integrations and their component map           |
| `tests/e2e/` and `tests/consumer/` | Interactive and isolated installation tests                        |

Entry points under `src/items/`, `src/index.ts`, `src/style.css`, `catalog/library.json`, `catalog/PORTS.md` and `catalog/reference.json` are generated. Edit their inputs and run `pnpm index` or `pnpm build`. A subpath must keep its local named exports even if another entry uses the same name.

## Before changing a component

1. Check the matching original source and the current demo in `catalog/PORTS.md`. Keep existing Vue API names unless an intentional change is documented.
2. Cover the interaction with a small example. Prefer slots, controlled and uncontrolled bindings, native controls and explicit keyboard focus. Keep DOM measurements and browser APIs inside client lifecycle hooks. Dispose listeners, timeouts, animation frames, element observers and graphics resources.
3. Add a regression for the behavior. `pnpm exec playwright test tests/e2e/finishes.spec.ts` is an example of a targeted run after a fresh build. Use `pnpm test:registry` to catch hidden dependencies and styles that only work with the full gallery stylesheet.
4. For a changed asset, record its source and license in [NOTICE.md](NOTICE.md). Add any required license to the registry and the packaged files. Keep secrets, credentials, third-party tracking and real user data out of examples.

## Gallery assets and distribution

Edit `src/assets/mint-fold.svg` to change the default hero artwork. Run `pnpm build:masks` with Chromium installed to rebuild its two textures. `pnpm build:art` captures the five carousel pictures from local Vue examples and needs Chromium and FFmpeg with WebP support. Existing source archives include the generated assets. A normal build needs neither regeneration step. After changing the gallery, run `pnpm build` and `pnpm screenshots`, then `pnpm verify` to include the updated README screenshots in the tested package.

Keep example-only imports in `src/demo/`. An example uses a relative import like `../src/demo/demo-media`. Registry generation rewrites that path for a standalone download. The compiled library includes its own runtime images but skips these sample modules.

The project reads `peerDependencies.vue` from `package.json` for the gallery installer, registry and consumer tests. The support floor is tested with both the installed tarball and selected CLI items. Keep the range in both READMEs current. Run `pnpm test:distribution` after the offline build to compare the package, documentation and registry.

### Verify attribution after installation

Run `pnpm build:registry` and `pnpm test:cli` after changing the registry format or its notices. The test compares text written by shadcn-vue against the original files and checks the offline repair kit with a modified component. A successful CLI exit or a nonempty manifest alone cannot detect a notice reduced to a newline. Keep the empty statement in the text wrapper until those installation checks pass without it.

### Test the shadcn-vue registry

After `pnpm build`, run `pnpm test:shadcn` for Vite and `pnpm test:shadcn:nuxt` for Nuxt 4. Both tests use new projects in `artifacts/`, a local HTTP registry, the published shadcn-vue CLI and its stdio MCP server. They fetch npm packages and upstream UI controls. They do not edit your editor settings.

Keep standalone items free of shadcn-vue and Tailwind requirements. Add optional blocks in `registry/shadcn/` and register them in `registry/integrations.ts`. Import host UI from `@/registry/default/ui/<name>` so the CLI can rewrite paths using `aliases.ui`. The registry builder infers the required controls from these imports. Add a usage example to `tests/consumer/shadcn/App.vue` and exercise it in `tests/consumer/shadcn/browser.mjs`. The tests must preserve an existing customized Button and use a non-default UI alias.

Keep `docs/usage.ts` in sync with the CLI version tested by the source registry. The MCP checks inspect the returned item names and run the pinned CLI with known arguments. Never execute a tool's suggested shell command verbatim.

### Gallery pages and sharing

The built site serves English at the gallery root and Chinese at `zh/`. Serve directory indexes so `components/lightboard/` and `zh/components/lightboard/` open their own HTML files on a fresh request. Keep the generated subdirectories intact. The development server and portable HTML use hash navigation.

Edit shared page titles and the home page summary in `docs/seo.ts`. Update both languages in `catalog/descriptions.json` to describe what a visitor can try, then run `pnpm index`. Keep the upstream snapshot unchanged. The static pages include the Vue example and registry downloads even when scripts are disabled. Run `pnpm screenshots` against the built gallery to refresh the README images and the 1280 × 640 social preview in `docs/images/social.png`. Rebuild afterwards to copy it into `site/`.

`pnpm build:registry` generates `llms.txt`, `mcp.md` (with a public homepage) and `components/<id>.md` under both `site/` and `site/zh/` from the catalog, API reference, registry dependencies and Vue sources. Keep the registry step after `pnpm build:docs`, which clears the site directory. Use `pnpm build` after changing a component or example. Verify the document links with `pnpm test:distribution` and the embedded downloads with `pnpm test:offline` after `pnpm build:offline`.

### Public metadata

Optional documentation-site measurement is disabled by default. See `growth/README.md` in the source repository for the event contract, consent controls, build settings and offline browser checks. Run `pnpm test:growth` after a fresh build when changing any of these paths.

The [public gallery](https://hangmine.github.io/cult-ui-vue/) is served from the root of the `gh-pages` branch. The `main` branch contains the source. The header and footer link to the Vue repository. The upstream credit stays in the footer. Forks should set `homepage`, `repository.url` and `bugs.url` in `package.json` to their own HTTPS URLs before deployment. With those fields removed, the registry defaults to `http://localhost:4173/` and the mobile GitHub button opens a local download dialog.

Include any project subdirectory in `homepage`. A build with this URL emits canonical links, language alternates, absolute share URLs and `sitemap.xml`. It emits `robots.txt` only at the host root. Builds without a homepage omit URL-dependent entries.

Run `pnpm verify` and `pnpm release:check` before deploying. Both commands leave publication to the maintainer. To update Pages, publish the verified contents of `site/`, including `.nojekyll`, at the root of `gh-pages`. Keep `artifacts/` out of both branches. Test both language indexes, a direct component link and a download on the deployed site. Run `pnpm test:shadcn --public` and `pnpm test:shadcn:nuxt --public` to repeat the integration checks against the public URL.

## Updating the upstream baseline

Only refresh the snapshot when intentionally changing the baseline. Use a separate local checkout of [nolly-studio/cult-ui](https://github.com/nolly-studio/cult-ui) pinned to the intended revision. The existing snapshot and local builds work without this checkout.

```sh
node scripts/snapshot.mjs ../.cult-reference
node scripts/api.mjs ../.cult-reference
pnpm check
```

Review added, renamed and removed entries, hashes, aliases and license changes. Update the coverage notes and test each code path affected by a changed dependency. The port is independently maintained. Publishing the package, opening a pull request or making a public deployment is a separate decision.

## Reporting a problem

[Open an issue](https://github.com/HangMine/cult-ui-vue/issues) with the component slug, a minimal Vue example, browser and OS, theme, motion preference, and whether you used the tarball or source JSON. For SSR issues include the Nuxt version and any hydration message. A screenshot or short recording helps with timing and layout bugs.
