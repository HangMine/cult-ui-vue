# Porting notes · 移植说明

The baseline is the public [Cult UI registry](https://github.com/nolly-studio/cult-ui/blob/d71b1428b811c2779d46ea41b7ef8c9f9c9991c2/apps/www/registry.json) at commit `d71b1428b811c2779d46ea41b7ef8c9f9c9991c2`. Review the source checkout's `catalog/PORTS.md` for a component-by-component map of Vue files, demos, aliases and original sources. This independent port excludes paid collections, private assets and unrelated application pages.

## Counting components

| Scope                | Count | What is included                                                                           |
| -------------------- | ----: | ------------------------------------------------------------------------------------------ |
| Public registry      |   137 | 134 menu entries and three additional registry items                                       |
| Other upstream files |     4 | `glow-button`, `type-animate`, `shader-shape-lens-blur` and the `authentication-01` block  |
| Gallery              |   141 | One working Vue example for each of the above                                              |
| Compatibility paths  |    18 | 17 legacy `animated-*` names and `expandable-card` redirecting to `expandable`             |
| Source registry      |   305 | 159 entry JSON files, 141 examples and 5 optional shadcn-vue blocks, plus a separate index |

The three items off the main menu are `bg-animated-gradient`, `base-select` and `base-tooltip`. The supplemental shape lens editor comes from `shader-shape-lens-blur copy.tsx`. Demo files are Vue examples built for this gallery. They demonstrate the component API without reproducing every original demo variation.

`catalog/upstream.json` records input paths, hashes and aliases. `catalog/api-upstream.json` records upstream named and default exports. `catalog/reference.json` is derived from the built Vue declaration files. A successful export check confirms presence and type availability. It cannot establish visual or behavioral equivalence.

## React to Vue

| In the upstream source                         | In Vue                                                                                |
| ---------------------------------------------- | ------------------------------------------------------------------------------------- |
| `children` and React nodes                     | Default or named slots, or a Vue component prop                                       |
| Controlled `value` and change handler          | `v-model` or a documented named model such as `v-model:checked`                       |
| Render props                                   | Scoped slots, for example the sortable row and terminal output                        |
| `className`, DOM events and forwarded refs     | `class`, Vue listeners and template refs. A few documented wrapper class props remain |
| Compound components                            | Import the named parts from the same component path                                   |
| Next.js image, link, portal and theme features | Native elements, Vue Teleport, Reka UI, CSS variables and reactive theme detection    |
| Motion or framework-specific wrappers          | CSS, Web Animations, Vue transitions and canvas or shader adapters                    |

Use the API section on the component page for the concrete props, events and typed slots. The slot list includes scoped fields. For example, `TerminalAnimationOutput` passes `line`, `index` and `visible` to `#renderLine`. A slot marked `#[step.id]` or `#[view]` takes the matching step ID or drawer view name. The component picker also lists grouped parts such as `StickySection.Root`. Use the subpath for names that appear in multiple upstream files. For example, `FeatureCarousel` is the landing-page carousel at the root and the onboarding variant is also exported as `OnboardingFeatureCarousel`.

## Differences that affect applications

- **Interactive examples.** Auth, uploads, AI prompts, polls, analytics and terminal sessions use example data, local state or callbacks. The host app supplies the backend, persistence, validation and access control. A terminal demo never executes its displayed commands.
- **Social and video content.** The tweet grid uses local examples, links and slots. It does not fetch live posts. The demo film is a short silent local loop. Vimeo and YouTube playback requires an available external service and compatible embedding permissions. Player controls and local fallbacks are tested without verifying third-party availability.
- **LightBoard.** The five-row upstream alphabets are extended with digits and common punctuation. Other characters are sampled from device fonts. With no explicit row count, non-ASCII messages use 16 rows. Text is normalized to uppercase and limited to 2,048 symbols after whitespace normalization. The drawing surface supports pointer strokes, arrow keys to move, Space or Enter to paint and Delete to erase. Use `v-model:paused` for controlled playback. The demo respects reduced motion until a visitor explicitly presses Play.
- **Rendering.** The gallery uses CSS and native browser APIs for the Vue layouts and animation timing. Metal finishes share one lazy WebGL context and fall back to CSS. Shader heroes and the globe have fallback artwork. Graphics can vary by browser, GPU, fonts and reduced motion settings. The gradient selector's theme switch affects its own surface. Applications can control it via `v-model:theme`.
- **Images and fonts.** Missing upstream sticky-section media is represented with terminal-style examples. The five texture keys now select CSS patterns. Mint Fold replaces the default mark. The monitor and wallpaper are independent assets. Supplying `frameSrc` retains the legacy screen rectangle. See [NOTICE.md](NOTICE.md).
- **Sample content.** Legacy icon exports and file-icon keys remain available as abstract glyphs. The studio display now emits Stack, Bloom, Leaf, Sol, Prism or Orbit for its six sample apps. Pass your own icons or screen content for specific identities. The internal `demo-media` and `feature-images` package paths moved to the example downloads. No catalog entries or component aliases were removed.
- **Composition.** The package includes compiled ESM and declarations. Its CSS is explicit. The JSON registry uses TypeScript source and imports the required styles. A source entry may require Vue JSX. JSON binary imports are carried as TypeScript data URLs. Shared files have stable paths, so review any CLI overwrite prompt when editing generated code locally.
- **Browser environments.** An offline HTML file uses embedded data and local downloads. File-origin storage and clipboard permissions vary. The copy control offers a selectable field on failure. A local HTTP preview is more representative for phones and external embeds.

## 中文摘要

基于上面链接中的固定版本核对开源组件。源仓库的 `catalog/PORTS.md` 逐项列出了 React 原始文件、Vue 实现和示例。137 个正式组件加 4 个额外实现，共 141 个可运行示例。18 个兼容路径复用已有实现。付费内容、私有素材和上游网站业务页面不在本次范围内。

LightBoard 支持中英文、数字和常用标点。中文和其他未内置的字符使用本机字体，效果随设备变化。缺省行数会根据内容选择 5 或 16 行。点按画布可以切换播放状态。绘制模式中也可用方向键移动、空格或回车点亮、Delete 擦除。受控播放使用 `v-model:paused`。

API 面板列出了作用域插槽可解构的参数。比如 `TerminalAnimationOutput` 的 `#renderLine` 会传入 `line`、`index` 和 `visible`。`#[step.id]` 和 `#[view]` 表示动态插槽名，实际使用时换成步骤 ID 或抽屉视图名。组合组件可从下拉列表查看 `StickySection.Root` 等子组件。

Vue 版采用插槽、组合式函数、双向绑定和原生事件。动画时序、设备外观与示例数据允许存在差异。登录、上传、AI 对话、投票、社交内容和终端均以本地示例为主，实际业务需接入自己的数据。外部视频服务依赖网络和嵌入权限。硬件加速不可用时，部分特效会显示静态图或 CSS 效果。

自动化测试覆盖组件挂载、交互、独立安装、服务端渲染和浏览器水合。视觉没有逐像素验收，模拟移动端也无法覆盖实体手机上的触控、输入法、发热、低电量和图形性能。示例使用独立绘制的几何图标，保留旧导出名和纹理配置名。显示器的 app 事件现在返回 Stack、Bloom、Leaf、Sol、Prism 或 Orbit。旧版 `demo-media` 和 `feature-images` 是示例辅助路径，现随示例源码分发。

## Verification

Run `pnpm check` first. This refreshes the entry points and component map, checks the pinned exports, runs strict Vue type checking and unit tests, and builds the package, documentation, JSON items and tarball.

| Command                                        | Evidence                                                                                                                                           |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm test:e2e`                                | Interaction tests in Chromium, Firefox and emulated mobile WebKit                                                                                  |
| `pnpm test:a11y`                               | Automated axe checks across the gallery and examples in light desktop and dark mobile viewports                                                    |
| `pnpm test:hydrate`                            | Server rendering and Chromium hydration for the compiled entries and the source implementation                                                     |
| `pnpm test:registry`                           | Dependency closure, conflict detection, strict type contracts, standalone build and computed-style comparisons                                     |
| `pnpm test:cli`                                | Real shadcn-vue installation into a new Vue project, followed by type checking, build and interaction                                              |
| `pnpm test:shadcn` and `pnpm test:shadcn:nuxt` | URL and namespace installs, MCP discovery, local UI reuse, Tailwind CSS v4 tokens, strict types, Vite production build and Nuxt SSR with hydration |
| `pnpm test:consumer`                           | Local tarball installed into plain Vue and Nuxt applications. The Nuxt check includes SSR and hydration                                            |
| `pnpm test:minimum`                            | Install the packaged ESM with the minimum supported Vue release and check SSR, hydration and Reka UI selection                                     |
| `pnpm test:size`                               | Compare single-component and full CSS builds for Halo Button with Vue externalized                                                                 |
| `pnpm build:offline` then `pnpm test:offline`  | File-only gallery navigation, no HTTP requests and byte-for-byte download checks                                                                   |

The optional phone launcher is separate from the library. Its ZIP includes the local [uqr](https://github.com/unjs/uqr) renderer and MIT license. `pnpm test:phone` decodes the terminal QR with jsQR, checks the exact served bytes and exercises search, taps, canvas drawing, rotation, selection and back navigation in a simulated mobile WebKit viewport exclusively on loopback.

The CLI and package tests install public npm dependencies. The browser and offline checks use Playwright-managed browser binaries. See [CONTRIBUTING.md](CONTRIBUTING.md) for setup.
