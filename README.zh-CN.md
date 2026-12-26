# Cult UI Vue

**[在线画廊](https://hangmine.github.io/cult-ui-vue/zh/)** · [试用 LightBoard](https://hangmine.github.io/cult-ui-vue/zh/components/lightboard/) · [English](README.md) · [移植说明](PORTING.md) · [参与开发](CONTRIBUTING.md) · [来源与授权](NOTICE.md)

[Cult UI](https://github.com/nolly-studio/cult-ui) 的**独立 Vue 3 移植**，提供 **13 个分类、141 个交互示例**。试用组件后，可以查看 API、复制 TypeScript 源码，也可以按需导入组件和样式。组件包已通过 Nuxt 服务端渲染和水合测试。

![Cult UI Vue 组件画廊中的 LED 点阵灯牌、灵动岛和光晕按钮](docs/images/gallery-zh.png)

## 先试试 LightBoard

在手机上点「中文」「英文」或「数字」就能切换灯牌预设。也可以输入 `你好 Vue`，再输入 `12:34` 切换到七段数字，或点铅笔直接在灯牌上画画。想看布局动画可以打开[灵动岛](https://hangmine.github.io/cult-ui-vue/zh/components/dynamic-island/)，想试键盘操作可以打开[光晕选择器](https://hangmine.github.io/cult-ui-vue/zh/components/halo-select/)。

### 本地启动

建议使用 Node 24.18 和 pnpm 10.24.0。进入仓库根目录，或解压源码 ZIP 后进入含 `package.json` 的目录，运行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开 Vite 输出的地址，第一张卡片就是 LightBoard。按 **Ctrl/⌘ K** 搜索中英文名称，在详情页切换预览、示例代码和组件源码。

构建后的画廊为每个示例提供独立地址。以画廊根目录为起点，灯牌的中文页是 `zh/components/lightboard/`，英文页是 `components/lightboard/`。静态站、开发模式和单文件离线版都兼容原来的 `#/lightboard` 链接。

### 生成下载文件

源码目录不包含预构建产物。运行以下命令生成静态站、组件包和离线画廊，再启动预览。

```sh
pnpm check
pnpm build:offline
pnpm preview
```

静态站和组件包在 `site/`，离线画廊在 `artifacts/cult-ui-vue.html`。执行 `pnpm delivery` 会分别生成源码 ZIP 与预览 ZIP。完整浏览器与安装验证见[参与开发](CONTRIBUTING.md)。

### 从预览 ZIP 启动

解压后，双击根目录的 **`cult-ui-vue.html`**。组件、示例、源码下载、安装包和开源声明都在这个文件里，可离线使用。

如需局域网预览，电脑装好 Node 并与手机连接同一可信 Wi-Fi。在解压目录双击 `phone.cmd`，其他平台运行 `node phone/preview.mjs`。手机扫描终端二维码，按 Ctrl+C 可停止服务。启动后同一网络持有链接的设备可以读取整个画廊及内嵌下载项。多网卡可用 `--host=<本机局域网IPv4>` 选择地址。

## 推荐接入方式

已有项目需使用 Vue **`^3.5.22`**，即 3.5.22 或更高的 3.x 版本。首版通过压缩包分发。将 [cult-ui-vue-0.1.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.1.0.tgz) 下载到项目根目录，也可以从本地构建的 `site/` 目录复制，接着运行

```sh
npm install ./cult-ui-vue-0.1.0.tgz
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

### 想改源码

以 [Halo Button](https://hangmine.github.io/cult-ui-vue/zh/components/halo-button/) 为例，在详情页选择「安装 → 单个组件源码」，保留「包含可运行示例」的勾选状态。把下载的 `halo-button-demo.json` 放进 Vue + TypeScript 项目根目录，再执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./halo-button-demo.json
```

示例在 `src/cult-ui/examples/halo-button.vue`，组件入口在 `src/cult-ui/items/halo-button.ts`，入口已导入所需样式。移动源码时保留共用文件与许可证。如果所选源码含 `.tsx`，Vite 需要同时启用 `@vitejs/plugin-vue` 和 `@vitejs/plugin-vue-jsx`，TypeScript 需要设置 `jsx: "preserve"` 和 `jsxImportSource: "vue"`。

轮播截图、暮色视频和封面仅随画廊示例提供。下载源码时勾选「包含可运行示例」即可获取示例所需素材。安装组件包时只会包含组件、运行所需资源、文档和声明。

### 主题与动效

在网页根节点添加 `class="dark"` 或 `data-cu-theme="dark"`，弹窗和菜单也会继承深色主题。应用可用 `--background`、`--card`、`--foreground`、`--primary`、`--primary-foreground`、`--muted`、`--muted-foreground`、`--border`、`--ring` 覆盖颜色，变量值填写完整的 CSS 颜色。

系统开启减少动态效果时，组件会缩减动画。部分 Canvas、WebGL 效果会切换为静态或 CSS 版本。第三方视频按需加载。登录、AI 对话和上传示例使用本地状态，不会提交账号、调用模型或把文件传到后端。

## 移植范围

本次覆盖固定版本中的 **137 个正式组件**，另收录上游 4 个附加文件。18 个兼容入口复用正式实现。源码注册表提供 159 个组件入口和 141 个示例。

这是独立的 Vue 版本。插槽、双向绑定、动画细节与外部服务接入存在差异。详见[移植说明](PORTING.md)、[原始 MIT 许可证](LICENSE)与[第三方声明](NOTICE.md)。
