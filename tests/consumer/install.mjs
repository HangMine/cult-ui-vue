import { existsSync } from 'node:fs'
import { execFileSync, execSync } from 'node:child_process'
import { delimiter, resolve } from 'node:path'

/** On Windows npm.cmd may prefer a different node.exe beside itself.
 * Run npm with the same Node executable as the application under test. */
export function install(opts) {
  const args = [
    'install',
    '--ignore-scripts',
    '--no-audit',
    '--no-fund',
    '--prefer-offline',
    '--fetch-retries=2',
    '--fetch-retry-mintimeout=1000',
    '--fetch-timeout=45000',
  ]
  const npm = opts.env.PATH.split(delimiter)
    .filter(Boolean)
    .flatMap((dir) => [
      resolve(dir, 'node_modules/npm/bin/npm-cli.js'),
      resolve(dir, '../lib/node_modules/npm/bin/npm-cli.js'),
    ])
    .find((file) => existsSync(file))
  if (npm) execFileSync(process.execPath, [npm, ...args], opts)
  else execSync('npm ' + args.join(' '), opts)
}
