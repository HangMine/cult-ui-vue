# Cult UI Vue

**[在线画廊](https://hangmine.github.io/cult-ui-vue/zh/)** · [试用 LightBoard](https://hangmine.github.io/cult-ui-vue/zh/components/lightboard/) · [English](README.md) · [移植说明](PORTING.md) · [参与开发](CONTRIBUTING.md) · [来源与授权](NOTICE.md)

[Cult UI](https://github.com/nolly-studio/cult-ui) 的**独立 Vue 3 移植**，提供 **13 个分类、141 个交互示例**。可以使用 **shadcn-vue** 按需安装源码，在 **Nuxt** 中使用预编译组件包，或通过 MCP 将 [Cursor、Claude Code、Codex](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) 连接到注册表。

![Cult UI Vue 组件画廊中的 LED 点阵灯牌、灵动岛和光晕按钮](docs/images/gallery-zh.png)

## 通过 shadcn-vue 安装

在已[初始化 shadcn-vue](https://www.shadcn-vue.com/docs/installation) 的 Vue **3.5.22+** 和 TypeScript 项目中，直接用网址安装 [LightBoard](https://hangmine.github.io/cult-ui-vue/zh/components/lightboard/)。这条命令无需配置注册表。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/lightboard.json
```

在 `src/App.vue` 中导入生成的入口，组件会自动加载样式。

```vue
<script setup lang="ts">
import { LightBoard } from './cult-ui/items/lightboard'
</script>

<template>
  <LightBoard text="08:45" font="7segment" />
</template>
```

如果使用 Nuxt 4 默认目录，请在 `app/app.vue` 中从 `~~/src/cult-ui/items/lightboard` 导入。CLI 会把源码放在项目根目录下的 `src/cult-ui`。想同时获取可编辑的示例，把命令中的文件名换成 `lightboard-demo.json` 即可。

### 补齐旧版安装留下的空白声明

如果之前用 shadcn-vue 安装后，`src/cult-ui` 下的 `LICENSE.txt`、`NOTICE.txt` 或第三方声明是空的，请[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip)并解压。在解压后的目录或本仓库根目录中，用 Node 24.18 执行检查。将引号内的路径替换成应用的项目根目录。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

核对清单后，在同一条命令末尾加上 `--apply` 即可离线补齐。工具只写入已识别的空声明文件，跳过缺失文件、链接、已有正文和所有组件代码。若曾修改组件，请避免用 `--overwrite` 覆盖整个安装目录。

### 配置 @cult-ui-vue 命名空间

把下方的注册表地址合并到现有 `components.json` 的 `registries` 中，保留其他配置。之后就能用短名称安装组件。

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

### 复用项目里的基础控件

在 Tailwind CSS v4 项目里，选择带 `-shadcn` 后缀的组合组件，即可复用自己的 Button、Popover、Command、Dialog 和表单控件。CLI 会识别项目里的 UI 路径别名并补齐缺失的控件。提示是否覆盖时，请保留已有的定制。

```sh
npx shadcn-vue@2.9.0 add @cult-ui-vue/prompt-library-shadcn
```

从 `src/cult-ui/shadcn/` 导入 `PromptLibraryShadcn.vue`，用 `v-model:prompts` 绑定提示词列表，通过 `@insert` 把选中的内容写入输入框。[完整示例](https://github.com/HangMine/cult-ui-vue/blob/main/tests/consumer/shadcn/App.vue) 还包含 `ai-instructions-shadcn`、`border-beam-button-shadcn`、`copy-button-shadcn` 和 `color-picker-shadcn`。原有组件可独立使用，无需引入 Tailwind。

## 先试试 LightBoard

试着输入你附近的站名，再输入 `08:45`。示例会自动切换到七段数字。自己接入时，请指定 `font="7segment"`，需要实时时钟时还要持续更新 `text`。手机上也能切换预设，或点铅笔直接在灯牌上画画。

想看布局动画可以打开[灵动岛](https://hangmine.github.io/cult-ui-vue/zh/components/dynamic-island/)，想试键盘操作可以打开[光晕选择器](https://hangmine.github.io/cult-ui-vue/zh/components/halo-select/)。

### 本地启动

建议使用 Node 24.18 和 pnpm 10.24.0。进入仓库根目录，或解压源码 ZIP 后进入含 `package.json` 的目录，运行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开 Vite 输出的地址，第一张卡片就是 LightBoard。按 **Ctrl/⌘ K** 搜索中英文名称。点击分类名浏览整组，点击箭头展开组件列表。在详情页可以切换预览、示例代码和组件源码。

在「快速接入」中选择 shadcn-vue 或下载的组件包，再切换 Vite 或 Nuxt 4，安装命令和导入路径会同步更新。打开「包含交互示例」后，CLI 会一起安装完整示例、样式和依赖。要自己改示例，可以切到「示例代码」，组件包版本用到的额外素材也能在那里下载。

点击「在线运行」会把当前示例的源码和依赖清单发送到 StackBlitz。预览中输入的内容留在本地。离线画廊提供独立的 Vite 工程 ZIP，解压后在该目录运行 `npm install` 和 `npm run dev`，安装依赖时需要联网。

构建后的画廊为每个示例提供独立地址。以画廊根目录为起点，灯牌的中文页是 `zh/components/lightboard/`，英文页是 `components/lightboard/`。静态站、开发模式和单文件离线版都兼容原来的 `#/lightboard` 链接。

### 生成下载文件

源码目录不包含预构建产物。运行以下命令生成静态站、组件包和离线画廊，再启动预览。

```sh
pnpm check
pnpm build:offline
pnpm preview
```

静态站和组件包在 `site/`，离线画廊在 `artifacts/cult-ui-vue.html`。执行 `pnpm delivery` 会分别生成源码 ZIP 与预览 ZIP。完整浏览器与安装验证见[参与开发](CONTRIBUTING.md)。

### 给编程助手使用的文档

按照 [MCP 接入指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) 配置后，可以在编辑器里搜索组件、查看依赖并安装源码。只支持读取文本的工具可以直接使用 [llms.txt](https://hangmine.github.io/cult-ui-vue/zh/llms.txt)。

打开菜单中的「AI 文档」，可以获取中文索引 `zh/llms.txt` 或英文索引 `llms.txt`。在组件页点击「复制 Markdown」，即可复制安装步骤、依赖、API、Vue 示例和主要源码。浏览器无法访问剪贴板时，页面会自动选中文本，方便手动复制。离线画廊也支持下载索引和单页文档。

「AI 交互」分类提供 17 个界面示例。画廊不会把输入内容或复制的文档发送给模型服务商。

### 从预览 ZIP 启动

解压后，双击根目录的 **`cult-ui-vue.html`**。组件、示例、源码下载、安装包和开源声明都在这个文件里，可离线使用。

如需局域网预览，电脑装好 Node 并与手机连接同一可信 Wi-Fi。在解压目录双击 `phone.cmd`，其他平台运行 `node phone/preview.mjs`。手机扫描终端二维码，按 Ctrl+C 可停止服务。启动后同一网络持有链接的设备可以读取整个画廊及内嵌下载项。多网卡可用 `--host=<本机局域网IPv4>` 选择地址。

## 使用预编译组件包

已有项目需使用 Vue **`^3.5.22`**，即 3.5.22 或更高的 3.x 版本。预编译组件包通过压缩包分发，尚未发布到 npm。将 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到项目根目录，也可以从本地构建的 `site/` 目录复制，接着运行

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

按需导入一个按钮和对应样式即可使用。

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { HaloButton } from 'cult-ui-vue/halo-button'
import 'cult-ui-vue/styles/halo-button.css'

const count = ref(0)
</script>

<template>
  <HaloButton @click="count++">已保存 {{ count }} 次</HaloButton>
</template>
```

多个页面大量使用组件时，在应用入口导入一次 `cult-ui-vue/style.css`，或将它放入 Nuxt 的 `css` 数组。也支持 `import { HaloButton, LightBoard } from 'cult-ui-vue'`。组件包已经编译完成，无需额外配置 Tailwind 和 JSX。

### 通过本地 JSON 文件安装源码

以 [Halo Button](https://hangmine.github.io/cult-ui-vue/zh/components/halo-button/) 为例，在详情页选择「安装 → 源码文件」，保留「包含可运行示例」的勾选状态。把下载的 `halo-button-demo.json` 放进 Vue + TypeScript 项目根目录，再执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./halo-button-demo.json
```

示例在 `src/cult-ui/examples/halo-button.vue`，组件入口在 `src/cult-ui/items/halo-button.ts`，入口已导入所需样式。移动源码时保留共用文件与许可证。如果所选源码含 `.tsx`，Vite 需要同时启用 `@vitejs/plugin-vue` 和 `@vitejs/plugin-vue-jsx`，TypeScript 需要设置 `jsx: "preserve"` 和 `jsxImportSource: "vue"`。

轮播截图、暮色视频和封面仅随画廊示例提供。下载源码时勾选「包含可运行示例」即可获取示例所需素材。安装组件包时只会包含组件、运行所需资源、文档和声明。

### 主题与动效

在网页根节点添加 `class="dark"` 或 `data-cu-theme="dark"`，弹窗和菜单也会继承深色主题。应用可用 `--background`、`--card`、`--foreground`、`--primary`、`--primary-foreground`、`--muted`、`--muted-foreground`、`--border`、`--input`、`--popover`、`--accent`、`--ring` 和 `--radius` 调整主题。请填写完整的 CSS 值，例如 `oklch(0.5 0.13 163)` 和 `0.625rem`。

系统开启减少动态效果时，组件会缩减动画。部分 Canvas、WebGL 效果会切换为静态或 CSS 版本。第三方视频按需加载。登录、AI 对话和上传示例使用本地状态，不会提交账号、调用模型或把文件传到后端。

## 移植范围

[上游注册表快照](https://github.com/nolly-studio/cult-ui/blob/d71b1428b811c2779d46ea41b7ef8c9f9c9991c2/apps/www/registry.json) 的 154 个 UI 条目中，有 17 个已弃用的旧名。Vue 画廊按独立实现计数，覆盖 **137 个正式组件**，另收录上游 4 个附加文件。Vue 注册表同时兼容这 17 个旧名和 `expandable-card`，合计 159 个组件入口、141 个示例和 5 个可选的 shadcn-vue 组合组件。

这是独立的 Vue 版本。插槽、双向绑定、动画细节与外部服务接入存在差异。详见[移植说明](PORTING.md)、[原始 MIT 许可证](LICENSE)与[第三方声明](NOTICE.md)。
