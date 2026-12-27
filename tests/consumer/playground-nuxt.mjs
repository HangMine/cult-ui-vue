/** Build two Nuxt 4 hosts so package examples cannot import the registry's
 * source tree. Render each example from the server and hydrate it in Chromium. */
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { once } from 'node:events'
import { writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'
import { localPolicy, prepareExamples } from './playground-fixture.mjs'

const nuxt = process.env.CONSUMER_NUXT || '4.5.2'
assert.match(nuxt, /^4\.\d+\.\d+$/)
const { root, save, opts, cases, pack } = prepareExamples(nuxt)
const report = { nuxt, integrity: pack.integrity, checked: [], errors: [] }

async function checkHost(prefix) {
  const files = cases.filter((file) => file.startsWith(prefix + 'src/'))
  assert(files.length)
  save(
    prefix + 'app/app.vue',
    `<script setup lang="ts">
import { ref, onMounted } from 'vue'
const pages = import.meta.glob('../src/*.vue')
const name = useRequestURL().searchParams.get('example')
const { default: Example } = await pages['../' + name]()
const ready = ref(false)
onMounted(() => { ready.value = true })
</script>
<template><article :data-example="name" :data-ready="ready"><component :is="Example" /></article></template>`,
  )
  save(
    prefix + 'nuxt.config.ts',
    `export default defineNuxtConfig({
  compatibilityDate: '2026-01-01', devtools: { enabled: false }, pages: false,
  vite: { define: { __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'true' } },
  nitro: { preset: 'node-listener', serveStatic: true }
})`,
  )
  console.log('Building Nuxt', nuxt, prefix || 'source/', files.length, 'examples')
  execFileSync(
    process.execPath,
    ['node_modules/nuxt/bin/nuxt.mjs', 'build', prefix || '.', '--logLevel', 'silent'],
    opts,
  )
  const { listener } = await import(pathToFileURL(resolve(root, prefix, '.output/server/index.mjs')))
  const server = createServer((req, res) => {
    // Nuxt inlines the initial page payload and scripts.
    res.setHeader('Content-Security-Policy', localPolicy + "; script-src 'self' 'unsafe-inline'")
    listener(req, res)
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = 'http://127.0.0.1:' + server.address().port + '/?example='
  let browser
  try {
    browser = await chromium.launch()
    const page = await browser.newPage({ locale: 'en-US', reducedMotion: 'reduce' })
    page.setDefaultNavigationTimeout(60000)
    let current
    page.on('pageerror', (error) => report.errors.push([current, error.message.slice(0, 240)]))
    page.on('console', (msg) => {
      if (
        /hydration|mismatch/i.test(msg.text()) ||
        (msg.type() === 'error' && !/WebGL|favicon/i.test(msg.text()))
      )
        report.errors.push([current, msg.text().slice(0, 240)])
    })
    for (const file of files) {
      current = file
      const name = file.slice(prefix.length)
      const res = await page.goto(base + name, { waitUntil: 'domcontentloaded' })
      assert.equal(res.status(), 200, file)
      const html = await res.text()
      assert(
        html.includes('data-example="' + name + '" data-ready="false"'),
        file + ' did not render on the server',
      )
      await page
        .locator('article[data-example="' + name + '"][data-ready="true"] > *')
        .first()
        .waitFor({ state: 'attached' })
      await page.evaluate(
        () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
      )
      assert.deepEqual(report.errors, [])
      report.checked.push(file)
      if (report.checked.length % 100 === 0) console.log(report.checked.length, 'hydrated')
    }
  } finally {
    await browser?.close()
    server.closeAllConnections()
    await new Promise((resolve) => server.close(resolve))
  }
}

try {
  await checkHost('')
  await checkHost('package/')
  assert.deepEqual(report.checked.sort(), cases.sort())
  assert.deepEqual(report.errors, [])
  console.log('Nuxt', nuxt, report.checked.length, 'SSR and hydration checks passed')
} catch (error) {
  // Nitro registers an uncaught exception handler. Keep an explicit failing exit status.
  console.error(error)
  process.exitCode = 1
} finally {
  writeFileSync('artifacts/quick-start-nuxt.json', JSON.stringify(report, null, 2) + '\n')
}
