/** Manual LAN preview. Only a single in-memory HTML file is available. */
import { createServer } from 'node:http'
import { isIPv4 } from 'node:net'
import { networkInterfaces } from 'node:os'
import { randomBytes } from 'node:crypto'
import { readFileSync, existsSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { renderUnicodeCompact } from 'uqr'

function localIPv4(ip) {
  if (!isIPv4(ip)) return false
  const [a, b] = ip.split('.').map(Number)
  return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)
}
function chooseAddress(preferred) {
  // A loopback check never enumerates real network interfaces.
  if (preferred === '127.0.0.1') return preferred
  const choices = Object.entries(networkInterfaces()).flatMap(([name, entries]) =>
    (entries ?? [])
      .filter((item) => !item.internal && localIPv4(item.address))
      .map((item) => ({
        name,
        ip: item.address,
        virtual:
          /vmware|virtual|vethernet|tap-|wsl|tunnel|docker|hyper-v|vpn|clash|tailscale|zerotier/i.test(
            name,
          ),
      })),
  )
  if (preferred) {
    if (!choices.some((c) => c.ip === preferred))
      throw Error(
        '请选择本机的局域网 IPv4 地址。 Use a private IPv4 address assigned to this computer.',
      )
    return preferred
  }
  const available = choices.filter((c) => !c.virtual)
  if (available.length === 1) return available[0].ip
  if (available.length === 0)
    throw Error('未找到局域网地址。 Connect the computer and phone to the same Wi-Fi and try again.')
  console.log('检测到多个网络，在手机同一网络中选择一个地址。 Select one adapter with --host=IP.')
  for (const choice of available) console.log(choice.name, choice.ip)
  throw Error('示例 / Example   node phone/preview.mjs --host=' + available[0].ip)
}

function start() {
  const requested = process.argv.slice(2).find((s) => s.startsWith('--host='))
  const ip = chooseAddress(requested?.slice(7))
  const paths = ['../cult-ui-vue.html', '../artifacts/cult-ui-vue.html'].map(
    (file) => new URL(file, import.meta.url),
  )
  const file = paths.find((path) => existsSync(path))
  if (!file) throw Error('缺少离线画廊。 Run pnpm build:offline or extract the complete preview ZIP.')
  const html = readFileSync(file)
  const compressed = gzipSync(html, { level: 4 })
  const path = '/' + randomBytes(16).toString('base64url') + '/'
  const server = createServer((request, response) => {
    response.setHeader('Cache-Control', 'no-store')
    response.setHeader('Referrer-Policy', 'no-referrer')
    response.setHeader('X-Content-Type-Options', 'nosniff')
    if (request.url !== path) {
      response.writeHead(404).end()
      return
    }
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end()
      return
    }
    const gzip = (request.headers['accept-encoding'] ?? '')
      .split(',')
      .some((part) => part.trim() === 'gzip')
    const bytes = gzip ? compressed : html
    if (gzip) response.setHeader('Content-Encoding', 'gzip')
    response.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Length': bytes.length,
      Vary: 'Accept-Encoding',
    })
    response.end(request.method === 'HEAD' ? undefined : bytes)
  })
  const close = () => {
    server.close()
    server.closeAllConnections()
  }
  process.once('SIGINT', close)
  process.once('SIGTERM', close)
  server.once('error', (e) => {
    console.error(e.message)
    process.exitCode = 1
  })
  server.listen(0, ip, () => {
    const url = 'http://' + ip + ':' + server.address().port + path
    const qr = renderUnicodeCompact(url, { border: 4, ecc: 'M' })
    console.log('Cult UI Vue   /   手机和电脑需在同一局域网 · Same Wi-Fi only')
    console.log(url)
    console.log(
      process.stdout.isTTY && process.stdout.hasColors?.(16) ? '\x1B[97;40m' + qr + '\x1B[0m' : qr,
    )
    console.log('扫码试用 · Scan to open    |    Ctrl+C 停止 · Stop')
  })
}
try {
  start()
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
