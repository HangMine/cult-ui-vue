// Read only these public values. Neither query credentials nor an entire env
// object may be passed to the client. Vite's dev/offline/library builds skip this file.
import profile from '../growth/project.json' with { type: 'json' }

export function gallerySettings(homepage: string, env: NodeJS.ProcessEnv) {
  const {
    CULT_POSTHOG_TOKEN: token,
    CULT_POSTHOG_REGION: region,
    CULT_GOOGLE_VERIFICATION: verification,
  } = env
  const enabled = env.CULT_ANALYTICS === '1'
  if (env.CULT_ANALYTICS && !['0', '1'].includes(env.CULT_ANALYTICS))
    throw new Error('CULT_ANALYTICS must be 0 or 1')
  if ((verification || enabled) && homepage !== profile.base_url)
    throw new Error('Gallery verification and analytics require the approved project URL')
  if (
    verification &&
    (!/^[A-Za-z0-9_-]{20,128}$/.test(verification) ||
      /^(?:ph[cxs]_|github_pat_|gh[pousr]_|AIza)/i.test(verification))
  )
    throw new Error('CULT_GOOGLE_VERIFICATION must be the public meta tag content only')
  if (!enabled) return { verification, analytics: null }
  if (!token || !/^phc_[a-zA-Z0-9_-]{20,128}$/.test(token) || !['eu', 'us'].includes(region ?? ''))
    throw new Error('Expected a public PostHog project token and explicit us or eu region')
  return { verification, analytics: { token, region } }
}
