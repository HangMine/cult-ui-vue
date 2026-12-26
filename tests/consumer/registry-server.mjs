/** Serve the build at a nested path, just like GitHub Pages. */
import { createServer } from 'node:http'
import { existsSync, readFileSync } from 'node:fs'
import { spawn } from 'node:child_process'
import { delimiter, dirname, resolve } from 'node:path'
import assert from 'node:assert/strict'

export async function withRegistry(run, publicUrl) {
  if (publicUrl) return run(publicUrl)
  const requests = new Set()
  const server = createServer((req, res) => {
    const match = /^\/cult-ui-vue\/r\/([a-z0-9-]+)\.json$/.exec(req.url)
    if (!match || !existsSync('site/r/' + match[1] + '.json')) {
      res.writeHead(404)
      res.end()
      return
    }
    requests.add(match[1])
    res.setHeader('Content-Type', 'application/json')
    res.end(readFileSync('site/r/' + match[1] + '.json'))
  })
  await new Promise((ready, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', ready)
  })
  try {
    const result = await run('http://127.0.0.1:' + server.address().port + '/cult-ui-vue/')
    for (const name of ['registry', 'lightboard', 'lightboard-demo', 'prompt-library-shadcn'])
      assert(requests.has(name), 'Missing HTTP request for ' + name)
    return result
  } finally {
    server.closeAllConnections()
    await new Promise((resolve) => server.close(resolve))
  }
}

export function consumerOptions(cwd) {
  return {
    cwd,
    windowsHide: true,
    stdio: 'inherit',
    env: {
      ...Object.fromEntries(
        Object.entries(process.env).filter(
          ([key]) => !/^(npm_|path$)|token|secret|password|api_?key|auth_/i.test(key),
        ),
      ),
      PATH: dirname(process.execPath) + delimiter + process.env.PATH,
      CI: '1',
      NO_COLOR: '1',
      NUXT_TELEMETRY_DISABLED: '1',
      npm_config_audit: 'false',
      npm_config_fund: 'false',
      npm_config_ignore_scripts: 'true',
      npm_config_registry: 'https://registry.npmjs.org/',
      npm_config_fetch_retries: '2',
      npm_config_fetch_retry_mintimeout: '1000',
      npm_config_userconfig: resolve(cwd, 'user.npmrc'),
      npm_config_globalconfig: resolve(cwd, 'global.npmrc'),
    },
  }
}

export function runCli(opts, ...args) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [opts.cli, ...args], {
      cwd: opts.cwd,
      env: opts.env,
      windowsHide: true,
      timeout: 180000,
      stdio: 'pipe',
    })
    let output = ''
    const collect = (data) => {
      output += data
      // Simulate declining the prompt for the customized host Button. Do not
      // use --overwrite, even when the test runs in a temporary directory.
      if (/overwrite/i.test(String(data)) && child.stdin.writable) child.stdin.write('n\r')
      if (String(data).includes('Keep existing UI files')) child.stdin.end()
    }
    child.stdout.on('data', collect)
    child.stderr.on('data', collect)
    child.once('error', reject)
    child.once('close', (code, signal) => {
      if (code !== 0)
        reject(
          new Error(
            'shadcn-vue ' + args[0] + ' failed (' + (signal ?? code) + ')\n' + output.slice(-2400),
          ),
        )
      else resolve(output)
    })
  })
}
