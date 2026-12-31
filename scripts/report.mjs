/** Summarize measured results after the full verify run. Refuse incomplete results. */
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { cliVersion, namespace } from '../docs/usage.ts'
const read = (p) => JSON.parse(readFileSync(p, 'utf8'))
const json = (p) => read('artifacts/' + p + '.json')
const library = read('catalog/library.json')
const ids = library.map((item) => item.id).sort()
const count = ids.length
const upstream = read('catalog/upstream.json')
const api = read('catalog/api-upstream.json')
const reference = read('catalog/reference.json')
const pack = json('pack-report')
const distribution = json('distribution-report')
assert.equal(distribution.integrity, pack.integrity)
assert.equal(distribution.examples, count)
assert.equal(distribution.pages, 2 * (count + 1))
const minimum = json('minimum-report')
assert.equal(minimum.integrity, pack.integrity)
assert.equal('^' + minimum.vue, read('package.json').peerDependencies.vue)
assert(minimum.ssr && minimum.hydration && minimum.clicks)
const packPath = 'site/' + pack.filename
const sha512 = createHash('sha512').update(readFileSync(packPath)).digest('base64')
assert.equal('sha512-' + sha512, pack.integrity)
const unit = json('vitest')
assert(unit.success && unit.numPassedTests === unit.numTotalTests && unit.numPassedTests >= count)
const replay = json('growth-replay')
const project = read('growth/project.json')
assert.equal(replay.mode, 'synthetic')
assert.deepEqual(replay.browsers, ['chromium', 'webkit', 'firefox'])
assert.equal(replay.cases.length, project.placements.length)
for (const [i, rows] of replay.cases.entries()) {
  const { source, medium, content } = project.placements[i]
  assert(rows.every((r) => r.pg_entry === [source, medium, content].join('/')))
  assert.deepEqual([...new Set(rows.map((r) => r.event))].sort(), Object.keys(project.events).sort())
  assert(rows.every((r) => r.pg_campaign === project.campaign))
}
const browser = json('playwright')
const stats = browser.stats
assert(!stats.unexpected && !stats.flaky && !stats.skipped && stats.expected > 0)
assert(!browser.errors?.length)
const browsers = browser.config.projects.map((item) => item.name)
assert.deepEqual(browsers.sort(), ['chromium', 'firefox', 'webkit-mobile'])
const runs = {}
const interactions = new Map(browsers.map((name) => [name, new Set()]))
function checkSuite(suite) {
  for (const test of (suite.specs ?? []).flatMap((spec) => spec.tests)) {
    assert.equal(test.status, 'expected')
    for (const annotation of test.annotations ?? []) {
      if (annotation.type === 'demo') interactions.get(test.projectName).add(annotation.description)
    }
    runs[test.projectName] = (runs[test.projectName] ?? 0) + 1
  }
  for (const section of suite.suites ?? []) checkSuite(section)
}
browser.suites.forEach(checkSuite)
assert.equal(
  Object.values(runs).reduce((s, n) => s + n, 0),
  stats.expected,
)
assert(browsers.every((name) => runs[name] > 0))
for (const [browser, visited] of interactions) {
  assert.deepEqual([...visited].sort(), ids, browser + ' is missing dedicated example checks')
}
for (const side of ['dist', 'source']) {
  const { sizes, failures } = json('hydration-' + side + '/report')
  assert.deepEqual(Object.keys(sizes).sort(), ids)
  assert.deepEqual(failures, {})
}
for (const variant of ['light', 'dark']) {
  const { results, summary, failures } = json('a11y-' + variant + '/report')
  assert.deepEqual(Object.keys(results).sort(), [...ids, 'home'].sort())
  assert.deepEqual(summary, {})
  assert.deepEqual(failures, [])
}
const standalone = json('registry-browser')
assert.deepEqual(standalone.checked.sort(), ids)
assert.deepEqual(standalone.errors, [])
assert.deepEqual(standalone.styles, [])
const playground = json('quick-start-report')
assert.equal(playground.integrity, pack.integrity)
assert.deepEqual(playground.errors, [])
assert.deepEqual(
  playground.checked.sort(),
  ids
    .flatMap((id) => [
      'src/' + id + '-quick.vue',
      'src/' + id + '-wrapper.vue',
      'src/' + id + '-full.vue',
      'package/src/' + id + '-quick.vue',
      'package/src/' + id + '-full.vue',
    ])
    .sort(),
)
const quickNuxt = json('quick-start-nuxt')
assert.equal(quickNuxt.integrity, pack.integrity)
assert.deepEqual(quickNuxt.errors, [])
assert.deepEqual(quickNuxt.checked.sort(), playground.checked)
const registry = json('registry-consumer')
assert.equal(registry.modules, read('site/r/registry.json').items.length)
const cli = json('cli-report')
assert.deepEqual(cli.errors, [])
assert.equal(cli.notices, 9)
const shadcn = json('shadcn-report')
const nuxtHost = json('shadcn-nuxt')
assert(shadcn.vite && nuxtHost.nuxt)
for (const host of [shadcn, nuxtHost]) {
  assert.equal(host.cli, cliVersion)
  assert.match(host.tailwind, /^4\./)
  assert.equal(host.schema, registry.modules)
  assert.equal(host.blocks.length, distribution.blocks)
  assert.equal(host.mcp.example, namespace + '/lightboard')
  assert.equal(host.mcp.tools.length, 6)
}
const offline = json('offline-report')
assert.equal(offline.integrity, pack.integrity)
assert.deepEqual(offline.reports.map((report) => report.name).sort(), ['chromium', 'firefox', 'webkit'])
for (const report of offline.reports) {
  assert.deepEqual(report.errors, [])
  assert.equal(report.downloads.length, read('package.json').homepage ? 8 : 7)
  assert(report.downloads.includes('cult-ui-vue-notices.zip'))
  assert(report.projectFiles > 0)
  assert.equal(report.pages, count)
}
const phone = json('phone-report')
assert(phone.loopback && phone.qrMatches && phone.readOnly && phone.webkitTap && !phone.issues.length)
assert(phone.chineseSearch && phone.touchDrawing && phone.landscape && phone.selectAndBack)
assert.equal(phone.bytes, statSync('artifacts/cult-ui-vue.html').size)
const sizes = json('bundle-size')
assert.equal(sizes.integrity, pack.integrity)
const consumers = []
for (const name of readdirSync('artifacts').filter((n) => /^pack-4\.\d+\.\d+$/.test(n))) {
  let record
  try {
    record = json(name + '/passed')
  } catch {
    continue
  }
  if (record.integrity === pack.integrity) consumers.push(record)
}
assert(consumers.length > 0, 'Test the current package in Vue and Nuxt')
assert.deepEqual(Object.keys(api.entries).sort(), ids)
assert.deepEqual(Object.keys(reference).sort(), ids)
const values = Object.values(api.entries).reduce((sum, r) => sum + r.values.length, 0)
const types = Object.values(api.entries).reduce((sum, r) => sum + r.types.length, 0)
const parts = Object.values(reference).flatMap((r) => Object.values(r))
const components = parts.length
const slots = parts.reduce((n, p) => n + p.slots.length, 0)
const scopes = parts.flatMap((p) => Object.values(p.slotProps ?? {}))
assert(scopes.length > 0 && scopes.every((keys) => keys.length > 0))
const date = new Date().toISOString()
const md = [
  '# Cult UI Vue 本地验证记录',
  '',
  '生成于 ' + date + '。本报告由本次安装包和自动化测试输出生成。',
  '',
  '基线为 [Cult UI 公开注册表](https://github.com/' +
    upstream.repository +
    '/blob/' +
    upstream.revision +
    '/apps/www/registry.json)。' +
    upstream.ui.length +
    ' 个正式组件，' +
    (count - upstream.ui.length) +
    ' 个额外实现。兼容别名未重复计入组件总数。',
  '',
  '| 检查 | 结果 |',
  '| --- | --- |',
  '| 公开接口 | ' +
    count +
    ' 个模块，' +
    values +
    ' 个上游具名值和 ' +
    types +
    ' 个类型声明。文档列出 ' +
    components +
    ' 个组件与子组件 |',
  '| 插槽 | ' +
    slots +
    ' 个插槽，其中 ' +
    scopes.length +
    ' 个作用域插槽在组件包和源码消费项目中核对字段。终端行和动态步骤另有实际渲染检查 |',
  '| Vitest | ' + unit.numPassedTests + ' 项通过 |',
  '| 站点统计 | Chromium、Firefox 和移动端 WebKit 分别核对 ' +
    Object.keys(project.events).length +
    ' 类事件、访问授权与撤回。使用本地拦截和模拟响应，未验证云端入库 |',
  '| 中英文静态页 | ' +
    distribution.pages +
    ' 页。标题与描述无重复，核对了项目资源、示例代码和源码下载路径 |',
  '| Playwright | ' +
    stats.expected +
    ' 项通过，' +
    Object.entries(runs)
      .map(([name, n]) => name + ' ' + n)
      .join('，') +
    '。无跳过或重试通过项 |',
  '| 示例专项检查 | 每个引擎均覆盖 ' +
    count +
    '/' +
    count +
    ' 个示例，按测试实际打开的组件去重。按交互、图形、内容或键盘行为设置断言 |',
  '| 服务端渲染和水合 | 编译版 ' +
    count +
    '/' +
    count +
    '，源码版 ' +
    count +
    '/' +
    count +
    '，使用 Chromium |',
  '| 可访问性与布局 | axe-core ' +
    json('a11y-light/report').version +
    '。桌面浅色 1366 px 和手机深色 375 px，各检查首页和 ' +
    count +
    ' 个组件详情页，无自动检测违规 |',
  '| 快速接入 | Vite ' +
    playground.vite +
    '，' +
    playground.checked.length +
    ' 份组件和示例代码通过类型检查、构建和 Chromium 挂载。在线运行测试在本地截获 SDK 表单，不向 StackBlitz 提交 |',
  '| Nuxt 快速接入 | Nuxt ' +
    quickNuxt.nuxt +
    '，分别构建源码和组件包项目，' +
    quickNuxt.checked.length +
    ' 份代码通过服务端渲染和 Chromium 水合检查 |',
  '| 源码安装 | ' +
    registry.modules +
    ' 个 JSON 条目，' +
    registry.files +
    ' 个独立文件。' +
    count +
    ' 个示例逐项挂载，采样的样式属性差异为 0 |',
  '| 真实 CLI | shadcn-vue ' +
    cli.cli +
    ' 分两批安装 ' +
    cli.names.length +
    ' 个示例，通过类型检查、打包和浏览器交互。已核对安装及定向补齐后的 ' +
    cli.notices +
    ' 份声明正文 |',
  '| shadcn-vue | Vite ' +
    shadcn.vite +
    '、Nuxt ' +
    nuxtHost.nuxt +
    ' 源码安装、主题与交互通过。Tailwind CSS ' +
    shadcn.tailwind +
    '，' +
    distribution.blocks +
    ' 个可选组合组件 |',
  '| MCP | 在两个独立项目中验证 shadcn-vue ' +
    shadcn.cli +
    ' 的 ' +
    shadcn.mcp.tools.length +
    ' 个工具，核对命名空间、示例、文件和安装条目 |',
  '| 最低版本 | Vue ' +
    minimum.vue +
    ' 和 Reka UI ' +
    minimum.reka +
    '，安装本地包，服务端渲染、水合、按钮与选择器交互通过 |',
  ...consumers.map(
    (r) =>
      '| 组件包安装 | Node ' +
      r.node +
      '，Vue ' +
      r.vue +
      '，Vite ' +
      r.vite +
      '，Nuxt ' +
      r.nuxt +
      '。独立 SPA 与 Nuxt SSR、水合和交互通过 |',
  ),
  '| 离线 | ' +
    offline.reports.map((r) => r.name + ' ' + r.pages + ' 次示例访问').join('，') +
    '。每个浏览器核对 ' +
    offline.reports[0].downloads.length +
    ' 个下载文件，包含 llms.txt 和组件 Markdown。另逐文件校验示例工程 ZIP，无 HTTP 请求 |',
  '| 发布内容 | ' +
    distribution.components +
    ' 个组件入口和 ' +
    distribution.examples +
    ' 个示例匹配 Vue ' +
    distribution.peer +
    '。' +
    distribution.mediaExamples.length +
    ' 个示例携带本地媒体，组件安装包不含这些演示文件 |',
  '| 手机入口 | 回环地址验证二维码、GET / HEAD、非预期路径和写入拒绝。移动 WebKit 模拟中文搜索、点按、绘制、横屏、选项和返回操作通过 |',
  '| Halo Button 按需体积 | gzip 后 JS ' +
    sizes.stats.subpath.gzip +
    ' B，CSS ' +
    sizes.stats.subpath.cssGzip +
    ' B，Vue 作为外部依赖。全量 CSS ' +
    sizes.stats.allStyles.cssGzip +
    ' B |',
  '',
  '## 交付物',
  '',
  '- `' + pack.filename + '`，' + pack.size + ' 字节。',
  '- `cult-ui-vue.html`，' + phone.bytes + ' 字节。',
  '- npm 完整性值 `' + pack.integrity + '`。归档文件的 SHA-256 见 `SHA256SUMS.txt`。',
  '',
  '## 尚未覆盖',
  '',
  '尚未用实体 iPhone 或 Android 手机试用。自动化未覆盖全部读屏器、真实上传与登录、第三方媒体可用性或全部硬件的图形表现。上游源码按公开快照核对，未承诺所有交互动效与 React 逐像素一致。',
  '',
  '本地重新验证可执行 `pnpm verify`。外部 npm 依赖的安装需要网络。完整范围和差异见源码里的 `PORTING.md`、`catalog/PORTS.md` 与 `NOTICE.md`。',
  '',
]
writeFileSync('artifacts/VERIFICATION.md', md.join('\n'))
console.log(
  'Verified',
  count,
  'examples,',
  unit.numPassedTests,
  'unit tests,',
  stats.expected,
  'browser tests,',
  consumers.length,
  'Nuxt versions',
)
