import { afterEach, describe, expect, it, vi } from 'vitest'
import { webcrypto } from 'node:crypto'
import profile from '../growth/project.json'
import catalog from '../catalog/library.json'
import { gallerySettings } from '../scripts/growth'
import { createAnalytics, entryFor } from '../docs/growth/posthog'

const root = profile.base_url
const token = 'phc_testing_only_not_a_real_project'
const settings = { region: 'eu', token } as const
const tags = profile.placements.map((placement) => {
  const { source, medium, content, target } = placement
  const fields = {
    utm_source: source,
    utm_medium: medium,
    utm_content: content,
    utm_campaign: profile.campaign,
  }
  return target + '?' + new URLSearchParams(fields)
})
const pages = new Set(['lightboard', 'home', 'halo-select'])
const languages = new Set(['zh', 'en'])
function browser(href = tags[0]) {
  const storage = new Map<string, string>()
  const send = vi.fn().mockResolvedValue({ ok: true })
  const top = new EventTarget()
  const nav = { type: 'navigate' }
  const navigator = { webdriver: false, doNotTrack: '0', globalPrivacyControl: false }
  const storageApi = {
    getItem: (k: string) => storage.get(k),
    setItem: (k: string, v: string) => storage.set(k, v),
    removeItem: (k: string) => storage.delete(k),
  }
  vi.stubGlobal(
    'window',
    Object.assign(top, { top, crypto: webcrypto, setTimeout: vi.fn(), clearTimeout: vi.fn() }),
  )
  vi.stubGlobal('location', { href })
  vi.stubGlobal('navigator', navigator)
  vi.stubGlobal('performance', { getEntriesByType: () => [nav] })
  vi.stubGlobal('document', Object.assign(new EventTarget(), { visibilityState: 'visible' }))
  vi.stubGlobal('sessionStorage', storageApi)
  vi.stubGlobal('fetch', send)
  const create = () => createAnalytics(settings, profile, pages, languages)
  const events = () => send.mock.calls.map(([, init]) => JSON.parse(init.body).batch[0])
  const restorePage = () => top.dispatchEvent(Object.assign(new Event('pageshow'), { persisted: true }))
  return { storage, send, nav, navigator, create, events, restorePage }
}
afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('optional gallery measurements', () => {
  it('covers the complete bilingual catalog and keeps a second goal after activation', () => {
    const { events } = browser()
    const client = createAnalytics(settings, profile, new Set(catalog.map((c) => c.id)), languages)!
    client.view('lightboard', 'en')
    client.consent(true)
    client.track('github_click', 'lightboard')
    client.track('github_click', 'lightboard')
    client.track('lightboard_rendered', 'lightboard')
    client.track('github_click', 'lightboard')
    client.track('github_click', 'lightboard')
    expect(events().map((e) => e.event)).toEqual([
      'page_view',
      'github_click',
      'lightboard_rendered',
      'github_click',
    ])
    for (const item of catalog) {
      client.view(item.id, 'zh')
      client.view(item.id, 'zh')
      client.view(item.id, 'en')
      client.track('source_view', item.id)
    }
    const observed = events()
    expect(observed.filter((e) => e.event === 'page_view')).toHaveLength(1 + 2 * catalog.length)
    expect(observed.filter((e) => e.event === 'source_view')).toHaveLength(catalog.length)
  })
  it('waits for a background navigation to become visible and stops after consent is withdrawn', () => {
    const { create, events } = browser()
    const client = create()!
    client.view('home', 'en')
    client.consent(true)
    Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true })
    client.view('lightboard', 'en')
    client.view('lightboard', 'zh')
    expect(events()).toHaveLength(1)
    Object.defineProperty(document, 'visibilityState', { value: 'visible' })
    document.dispatchEvent(new Event('visibilitychange'))
    document.dispatchEvent(new Event('visibilitychange'))
    expect(events()).toHaveLength(2)
    expect(events()[1].properties.pg_lang).toBe('zh')
    client.consent(false)
    client.view('home', 'en')
    expect(events()).toHaveLength(2)
  })
  it('builds only for the explicit public target without leaking query keys', () => {
    expect(gallerySettings(root, {}).analytics).toBeNull()
    const env = {
      CULT_POSTHOG_TOKEN: token,
      CULT_POSTHOG_REGION: 'eu',
      POSTHOG_PERSONAL_API_KEY: 'private',
      CULT_ANALYTICS: '1',
    }
    expect(gallerySettings(root, env).analytics).toEqual(settings)
    expect(() => gallerySettings(root + 'copy/', env)).toThrow()
    expect(() =>
      gallerySettings(root, { ...env, CULT_POSTHOG_TOKEN: 'phx_not_a_browser_project_key' }),
    ).toThrow()
    expect(() => gallerySettings(root, { ...env, CULT_POSTHOG_REGION: 'arbitrary.invalid' })).toThrow()
    expect(() =>
      gallerySettings(root, { ...env, CULT_GOOGLE_VERIFICATION: '<meta name="x">' }),
    ).toThrow()
  })
  it('requires the full exact campaign and landing page', () => {
    expect(entryFor(profile, tags[0])).toBe('reddit/organic_social/lightboard')
    expect(entryFor(profile, tags[1])).toBe('github/referral/weekly_issue_lightboard_zh')
    expect(entryFor(profile, tags[2])).toBe('juejin/referral/lightboard_vue3_zh')
    for (const bad of [
      root,
      tags[0] + '&utm_source=reddit',
      tags[0] + '&q=private',
      tags[0].replace('reddit', 'Reddit'),
      tags[0].replace('utm_medium', 'utm_x'),
      tags[1].replace('/zh/', '/'),
      tags[2].replace('/zh/', '/'),
      tags[2].replace('juejin', 'github'),
      tags[2].replace('lightboard_vue3_zh', 'weekly_issue_lightboard_zh'),
      tags[2].replace('referral', 'organic_social'),
      tags[2] + '&utm_source=juejin',
      tags[0].replace('/cult-ui-vue/', '/other/'),
      tags[0].replace('lightboard/', 'halo-select/'),
      tags[0] + '#/halo-select',
    ])
      expect(entryFor(profile, bad)).toBe('')
  })
  it('uses an allowlist and sends a detached anonymous Capture v1 request only after opt-in', () => {
    const { create, events, send, storage } = browser()
    const client = create()!
    client.view('lightboard', 'en')
    client.track('install_copy', 'lightboard')
    expect(send).not.toHaveBeenCalled()
    expect(storage.size).toBe(0)
    client.consent(true)
    client.view('lightboard', 'en')
    client.view('sensitive', 'en')
    client.view('home', 'sensitive')
    client.track('sensitive', 'lightboard')
    client.track('github_click', 'home')
    client.track('install_copy', 'lightboard')
    client.track('install_copy', 'lightboard')
    client.view('halo-select', 'en')
    client.track('install_copy', 'halo-select')
    expect(events().map((e) => e.event)).toEqual([
      'page_view',
      'install_copy',
      'page_view',
      'install_copy',
    ])
    expect(events().map((e) => e.properties.pg_seq)).toEqual([1, 2, 3, 4])
    expect(events()[0].options).toEqual({ process_person_profile: false })
    expect(events()[0].properties).toMatchObject({
      pg_lang: 'en',
      pg_page: 'lightboard',
      pg_entry: 'reddit/organic_social/lightboard',
      $geoip_disable: true,
    })
    const [url, request] = send.mock.calls[0]
    expect(url).toBe('https://eu.i.posthog.com/i/v1/analytics/events')
    expect(request).toMatchObject({
      credentials: 'omit',
      redirect: 'error',
      referrerPolicy: 'no-referrer',
      headers: { Authorization: 'Bearer ' + token, 'PostHog-Attempt': '1' },
    })
    expect(JSON.stringify(events())).not.toMatch(
      /sensitive|https:|current_url|referrer|user_agent|\$ip/,
    )
    expect(events()[0].uuid).toMatch(/^[0-9a-f-]{14}7[0-9a-f-]{21}$/)
    expect(new Set(events().map((e) => e.uuid)).size).toBe(4)
    expect(new Set(events().map((e) => e.distinct_id)).size).toBe(1)
    client.consent(false)
    expect(request.signal.aborted).toBe(true)
    expect(storage.size).toBe(0)
    client.track('github_click', 'halo-select')
    expect(events()).toHaveLength(4)
  })
  it('retains the first entry across SPA changes and reload, never backfills from history', () => {
    const { create, events, nav } = browser()
    const clock = vi.spyOn(Date, 'now').mockReturnValue(Date.parse('2026-01-01T15:59:55Z'))
    const client = create()!
    client.view('lightboard', 'en')
    client.consent(true)
    location.href = tags[1]
    client.view('lightboard', 'zh')
    nav.type = 'reload'
    clock.mockReturnValue(Date.parse('2026-01-01T16:00:05Z'))
    const resumed = create()!
    resumed.view('lightboard', 'zh')
    expect(events().map((e) => e.properties.utm_source)).toEqual(['reddit', 'reddit', 'reddit'])
    expect(events()[2].properties.pg_day).toBe('2026-01-01')
    expect(events()[2].distinct_id).toBe(events()[0].distinct_id)
    clock.mockReturnValue(Date.parse('2026-01-01T16:30:05Z'))
    expect(resumed.active()).toBe(false)
    nav.type = 'back_forward'
    const later = create()!
    later.view('lightboard', 'zh')
    later.consent(true)
    expect(events()[3].properties.pg_entry).toBe('unknown')
    expect(events()[3].distinct_id).not.toBe(events()[0].distinct_id)
    expect(events()[3].properties.pg_day).toBe('2026-01-02')
  })
  it('stops a cached page from resuming a revoked visit or erasing a newer one', () => {
    const { create, storage, restorePage, events } = browser()
    const cached = create()!
    cached.view('lightboard', 'en')
    cached.consent(true)
    restorePage()
    expect(cached.active()).toBe(true)
    // Another document in the same tab withdrew consent while this one was frozen.
    storage.clear()
    const original = cached.signal
    restorePage()
    cached.track('install_copy', 'lightboard')
    expect(original.aborted).toBe(true)
    expect(cached.active()).toBe(false)
    expect(events()).toHaveLength(1)
    expect(storage.size).toBe(0)

    cached.consent(true)
    const other = create()!
    other.view('home', 'en')
    other.consent(true)
    const current = [...storage.values()]
    restorePage()
    expect(cached.active()).toBe(false)
    expect(other.active()).toBe(true)
    expect([...storage.values()]).toEqual(current)
  })
  it('does not infer a placement when starting untagged, even after a tagged internal visit', () => {
    const { create, events } = browser(root)
    const client = create()!
    client.view('home', 'en')
    client.consent(true)
    location.href = tags[0]
    client.view('lightboard', 'en')
    expect(events().every((e) => e.properties.pg_entry === 'unknown' && !e.properties.utm_source)).toBe(
      true,
    )
  })
  it('honors mirrors, opt-outs, automation, frames, and disabled storage', () => {
    const { create, navigator, events, send } = browser('http://localhost:5173/')
    expect(create()).toBeUndefined()
    location.href = root.replace('/cult-ui-vue/', '/other/')
    expect(create()).toBeUndefined()
    location.href = root
    navigator.doNotTrack = '1'
    expect(create()).toBeUndefined()
    navigator.doNotTrack = '0'
    navigator.webdriver = true
    expect(create()).toBeUndefined()
    navigator.webdriver = false
    navigator.globalPrivacyControl = true
    expect(create()).toBeUndefined()
    navigator.globalPrivacyControl = false
    vi.stubGlobal('sessionStorage', null)
    send.mockRejectedValue(new Error('offline'))
    const c = create()!
    c.view('home', 'zh')
    c.consent(true)
    expect(events()).toHaveLength(1)
    vi.stubGlobal('window', { top: {}, crypto: webcrypto, clearTimeout: vi.fn() })
    expect(create()).toBeUndefined()
    c.track('github_click', 'home')
    expect(events()).toHaveLength(1)
  })
})
