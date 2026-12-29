// Standalone product-growth browser adapter. No SDK, automatic DOM capture, cookies,
// persistent visitor id or profile. Keep the allowlists in the consuming application.
type Placement = { source: string; medium: string; content: string; target: string }
type Profile = {
  base_url: string
  campaign: string
  placements: Placement[]
  events: Record<string, string>
  activation: { any_of: string[] }
  goal: { any_of: string[] }
}
export type Settings = { token: string; region: 'us' | 'eu' }
type Visit = {
  id: string
  entry: string
  last: number
  seq: number
  seen: string[]
}
const timeout = 30 * 60_000
const code = (p: Placement) => [p.source, p.medium, p.content].join('/')

// Compare the complete approved destination, including any functional parameters.
// Never persist, forward or interpolate arbitrary query parameters.
export function entryFor(project: Profile, href: string) {
  const url = new URL(href)
  if (!url.href.startsWith(project.base_url)) return ''
  url.searchParams.sort()
  for (const p of project.placements) {
    const expected = new URL(p.target)
    for (const [key, value] of Object.entries({
      source: p.source,
      medium: p.medium,
      campaign: project.campaign,
      content: p.content,
    }))
      expected.searchParams.append('utm_' + key, value)
    expected.searchParams.sort()
    if (url.href === expected.href) return code(p)
  }
  return ''
}

// Capture v1 requires a UUIDv7. Reuse the platform's random bits and RFC variant.
function uuid(now: number) {
  const time = now.toString(16).padStart(12, '0')
  return time.slice(0, 8) + '-' + time.slice(8) + '-7' + crypto.randomUUID().slice(15)
}

async function send(
  settings: Settings,
  visit: Visit,
  name: string,
  page: string,
  lang: string,
  project: Profile,
  now: number,
  signal: AbortSignal,
) {
  const timestamp = new Date(now).toISOString()
  const p = project.placements.find((item) => code(item) === visit.entry)
  // First landing day in the project's reporting timezone (UTC+8), including after reload.
  const started = parseInt(visit.id.replaceAll('-', '').slice(0, 12), 16)
  const event = {
    event: name,
    uuid: uuid(now),
    timestamp,
    distinct_id: 'visit_' + visit.id,
    session_id: visit.id,
    options: { process_person_profile: false },
    properties: {
      $geoip_disable: true,
      pg_schema: 'pg1',
      pg_campaign: project.campaign,
      pg_entry: p ? code(p) : 'unknown',
      pg_page: page,
      pg_lang: lang,
      pg_seq: visit.seq,
      pg_day: new Date(started + 8 * 3600_000).toISOString().slice(0, 10),
      ...(p && {
        utm_source: p.source,
        utm_medium: p.medium,
        utm_campaign: project.campaign,
        utm_content: p.content,
      }),
    },
  }
  // No retries, console output or queue on disk. Network failures must not break the product.
  await fetch('https://' + settings.region + '.i.posthog.com/i/v1/analytics/events', {
    method: 'POST',
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    redirect: 'error',
    cache: 'no-store',
    keepalive: true,
    signal,
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + settings.token,
      'PostHog-Sdk-Info': 'product-growth/1.0.0',
      'PostHog-Attempt': '1',
      'PostHog-Request-Id': uuid(now),
      'PostHog-Request-Timestamp': timestamp,
    },
    body: JSON.stringify({ created_at: timestamp, batch: [event] }),
  })
}

function blocked() {
  return (
    window.top !== window ||
    navigator.webdriver ||
    navigator.doNotTrack === '1' ||
    (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true
  )
}

export function createAnalytics(
  settings: Settings,
  project: Profile,
  pages: Set<string>,
  languages: Set<string>,
) {
  const allowed = () =>
    project.base_url.startsWith('https://') &&
    project.base_url.endsWith('/') &&
    location.href.startsWith(project.base_url) &&
    !blocked()
  if (
    !allowed() ||
    !window.crypto?.randomUUID ||
    !['eu', 'us'].includes(settings.region) ||
    !/^phc_[a-zA-Z0-9_-]{20,128}$/.test(settings.token)
  )
    return
  const key = 'pg1:' + project.base_url + ':' + project.campaign
  const loaded = Date.now()
  const navigation = performance.getEntriesByType('navigation')[0] as
    PerformanceNavigationTiming | undefined
  const fresh = navigation?.type === 'navigate'
  // Only a whitelisted placement code can survive SPA URL normalization.
  let entry = fresh ? entryFor(project, location.href) : ''
  let visit: Visit | undefined
  let page = ''
  let lang = ''
  let controller = new AbortController()
  let expiry: number | undefined
  let awaitingView = false
  const valid = (s: Visit, now: number) =>
    /^[a-f0-9]{8}-[a-f0-9]{4}-7[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(s.id) &&
    (s.entry === '' || project.placements.some((p) => code(p) === s.entry)) &&
    Number.isSafeInteger(s.last) &&
    now >= s.last &&
    now - s.last < timeout &&
    Number.isSafeInteger(s.seq) &&
    s.seq > 0 &&
    Array.isArray(s.seen) &&
    s.seen.every((k) => typeof k === 'string')
  try {
    const stored = sessionStorage.getItem(key)
    if (stored && !fresh) {
      const state = JSON.parse(stored)
      if (state && valid(state, loaded)) visit = state
    }
    if (stored && !visit) sessionStorage.removeItem(key)
  } catch {
    // Private browsing can disable storage. Consent then lasts only in memory.
  }
  function forget(clearStorage = true) {
    window.clearTimeout(expiry)
    awaitingView = false
    controller.abort()
    controller = new AbortController()
    visit = undefined
    entry = ''
    if (!clearStorage) return
    try {
      sessionStorage.removeItem(key)
    } catch {
      /* no storage */
    }
  }
  function active() {
    if (visit && (!allowed() || !valid(visit, Date.now()))) forget()
    return !!visit
  }
  // A document restored from the back/forward cache remembers its old JS state.
  // A newer document in this tab may have withdrawn consent or started over.
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted || !visit) return
    try {
      if (sessionStorage.getItem(key) === JSON.stringify(visit)) {
        active()
        return
      }
    } catch {
      // There is no way to confirm the earlier consent if storage is unavailable.
    }
    forget(false)
  })
  function record(name: string) {
    if (!visit || !page || !allowed() || document.visibilityState !== 'visible') return
    const now = Date.now()
    visit.last = now
    window.clearTimeout(expiry)
    expiry = window.setTimeout(forget, timeout)
    // A goal clicked both before and after activation must still satisfy the
    // ordered funnel. The aggregate counts one visit in either case.
    const afterUse =
      project.goal.any_of.includes(name) &&
      visit.seen.some((key) => project.activation.any_of.includes(key.split(':')[1]))
    const action = page + ':' + name + (afterUse ? ':after' : '')
    const first = !visit.seen.includes(action)
    if (name !== 'page_view' && first) visit.seen.push(action)
    if (first) visit.seq++
    try {
      sessionStorage.setItem(key, JSON.stringify(visit))
    } catch {
      /* memory only */
    }
    if (first)
      void send(settings, visit, name, page, lang, project, now, controller.signal).catch(() => {})
  }
  function visibleView() {
    if (document.visibilityState !== 'visible') return
    document.removeEventListener('visibilitychange', visibleView)
    awaitingView = false
    if (active()) record('page_view')
  }
  function view(id: string, language: string) {
    if (!pages.has(id) || !languages.has(language)) return
    if (id === page && lang === language) return
    if (page && !visit) entry = ''
    page = id
    lang = language
    if (!active()) return
    if (document.visibilityState === 'visible') visibleView()
    else if (!awaitingView) {
      awaitingView = true
      document.addEventListener('visibilitychange', visibleView, { signal: controller.signal })
    }
  }
  function consent(yes: boolean) {
    if (!yes) return forget()
    if (!page || !allowed() || active() || document.visibilityState !== 'visible') return
    const now = Date.now()
    visit = { id: uuid(now), last: now, seq: 0, seen: [], entry: now - loaded < timeout ? entry : '' }
    entry = ''
    record('page_view')
  }
  function track(name: string, id: string) {
    if (name !== 'page_view' && Object.hasOwn(project.events, name) && page === id && active())
      record(name)
  }
  return {
    active,
    view,
    track,
    consent,
    get signal() {
      return controller.signal
    },
  }
}
