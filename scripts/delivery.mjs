/** Build two portable local handoffs and read back every archived entry. */
import { statSync, readFileSync, writeFileSync, readdirSync, lstatSync } from 'node:fs'
import { zipSync, unzipSync } from 'fflate'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

const json = (name) => JSON.parse(readFileSync(name, 'utf8'))
const read = (name) => readFileSync(name)
const { name, version } = json('package.json')
const prefix = name + '-' + version
const packages = json('artifacts/pack-report.json')
const hash = (data, algorithm = 'sha256', encoding = 'hex') =>
  createHash(algorithm).update(data).digest(encoding)
const files = {}
const filename = packages.filename
const tgz = read('site/' + filename)
assert.equal(packages.integrity, 'sha512-' + hash(tgz, 'sha512', 'base64'))
const offline = read('artifacts/cult-ui-vue.html')
assert(offline.includes(tgz.toString('base64')), 'Rebuild offline HTML after packing')
function archive(label, entries) {
  const file = prefix + '-' + label + '.zip'
  const content = zipSync(entries, { level: 6, mtime: new Date(2020, 0, 1) })
  writeFileSync('artifacts/' + file, content)
  const extracted = unzipSync(read('artifacts/' + file))
  assert.deepEqual(Object.keys(entries).sort(), Object.keys(extracted).sort())
  for (const [path, bytes] of Object.entries(entries)) {
    assert(!path.includes('..') && !path.startsWith('/') && !path.includes('\\'), path)
    assert(Buffer.from(extracted[path]).equals(bytes), 'Corrupt archive entry ' + path)
  }
  console.log(file, '·', Object.keys(entries).length, 'files ·', content.length, 'bytes')
  files[file] = hash(content)
}
const source = {}
const include = (path) => {
  assert(lstatSync(path).isFile() && !lstatSync(path).isSymbolicLink(), path)
  assert(!/(^|\/)(?:node_modules|\.env|\.git\/|\.npmrc|\.local|\.nuxt|\.output)/i.test(path), path)
  const data = read(path)
  if (/\.(?:tsx?|vue|mjs|md|json|css|html|ya?ml)$/.test(path)) {
    const code = data.toString('utf8')
    assert(!/[a-z]:[\\/]+(?:Users|Documents and Settings)[\\/]+/i.test(code), 'Local path in ' + path)
  }
  source[prefix + '/' + path] = data
}
for (const f of [
  'package.json',
  'pnpm-lock.yaml',
  'index.html',
  'vite.config.ts',
  'vite.lib.config.ts',
  'tsconfig.json',
  'tsconfig.lib.json',
  'playwright.config.ts',
  'README.md',
  'README.zh-CN.md',
  'PORTING.md',
  'CONTRIBUTING.md',
  'growth/project.json',
  'growth/README.md',
  'LICENSE',
  'NOTICE.md',
  '.gitattributes',
  '.gitignore',
  '.prettierrc.json',
  '.prettierignore',
])
  include(f)
for (const dir of ['src', 'registry', 'examples', 'scripts', 'tests', 'catalog', 'docs', 'licenses']) {
  for (const child of readdirSync(dir, { recursive: true }).sort()) {
    const path = dir + '/' + child.replaceAll('\\', '/')
    if (statSync(path).isFile()) include(path)
  }
}
archive('source', source)
const instructions = [
  'Cult UI Vue ' + version + '  |  本地预览 · Local preview',
  '',
  '电脑上解压整个文件夹，双击 cult-ui-vue.html 即可离线试用。',
  '手机试用时，电脑与手机连接同一个可信 Wi-Fi。需要电脑安装 Node.js 24。',
  'Windows 双击 phone.cmd，其他平台运行 node phone/preview.mjs。扫描终端二维码，用 Ctrl+C 停止。',
  '同网持有链接的设备能读取整份画廊和下载项。只在你手动启动时提供服务。',
  '打开组件详情页，在「快速接入」里下载源码 JSON 或组件包。选择 Vite 或 Nuxt 4 后复制对应的代码。',
  '点预览旁的 ZIP 可下载独立的 Vite 示例工程。解压后在工程目录执行 npm install 和 npm run dev，安装依赖时需要联网。',
  '',
  '建议先用三分钟试这五项，用顶部放大镜搜索英文名称即可。',
  '1. Dynamic Island   点航班信息与尺寸按钮，观察文字和过渡。',
  '2. LightBoard       竖屏点「中文」「英文」「数字」切换预设，输入自己的文字，再点铅笔画一笔。转到横屏检查输入是否保留。',
  '3. Halo Select      选择 Hong Kong，重新打开后点外部收起菜单，检查页面能继续滚动。',
  '4. Cutout Card      在手机上直接点 Save print，应变成 Saved。',
  '5. Hero Heatmap     切换深浅主题，横竖屏各看一次。检查图形、字、按钮有无重叠。',
  '如有问题，记下机型、系统、浏览器、组件名称和复现动作即可。',
  '',
  'Extract the entire folder. Open cult-ui-vue.html in a desktop browser to browse offline.',
  'For phone testing on trusted Wi-Fi, start phone.cmd on Windows or run node phone/preview.mjs with Node 24.',
  'Scan the QR code. Stop with Ctrl+C. Anyone on the network with the URL can access the full gallery while it runs.',
  'On a phone, open the menu to change language or theme. Open LightBoard and try the Chinese, English and Digits presets.',
  '',
  'Open a component and use Quick start to download the source JSON or package. Choose Vite or Nuxt 4 to copy the matching code.',
  'Use ZIP beside the preview to save a standalone Vite project. Extract it, then run npm install and npm run dev in the project directory. Installing dependencies requires internet access.',
  'See credits.txt and LICENSE for the bundled notices.',
  '',
]
const preview = {
  'cult-ui-vue.html': offline,
  'START.txt': Buffer.from('\uFEFF' + instructions.join('\r\n')),
  'credits.txt': read('site/credits.txt'),
  LICENSE: read('LICENSE'),
  'phone.cmd': read('artifacts/phone.cmd'),
}
for (const name of ['preview.mjs', 'uqr.mjs', 'LICENSE-uqr.txt'])
  preview['phone/' + name] = read('artifacts/phone/' + name)
archive('preview', preview)
files['cult-ui-vue.html'] = hash(offline)
files['../site/' + filename] = hash(tgz)
writeFileSync(
  'artifacts/SHA256SUMS.txt',
  Object.entries(files)
    .map(([file, h]) => h + '  ' + file + '\n')
    .join(''),
)
console.log('Verified all archive contents and the embedded component package.')
