# Gallery measurements

The gallery builds with measurement **off by default**. This optional integration belongs to the hosted documentation. Components, registry items, downloadable examples, the offline gallery and StackBlitz projects must stay usable without a tracking service.

## Local checks

Run these commands from the repository root with the project's Node and pnpm versions. The browser check requires Playwright Chromium, Firefox and WebKit. It builds a separate fixture with a dummy project token in `artifacts/`. Every network request is intercepted, clipboard access is stubbed, and no project is submitted to StackBlitz.

```sh
pnpm check
pnpm build:offline
pnpm test:distribution
pnpm test:growth
```

The checks cover default-off distribution, the static URL-prefix verification tag, all three campaign placements, consent by mouse, keyboard or touch, visibility, IME composition, an unavailable canvas, copy failure, route changes and outbound targets. A script calling `.click()` on a checkbox or its label must not grant consent. A cached page must discard a visit when its saved state is missing or has changed. These tests cannot confirm cloud permissions, CORS, remote ingestion, geographic availability or real traffic.

## Build boundaries

Only `scripts/gallery.mjs` reads the following process environment variables. Supplying a token alone never enables event capture. No external service is needed to build or use this repository.

| Variable                   | Purpose                                                                                                                         |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `CULT_ANALYTICS`           | Set to `1` only for an approved production build. Defaults to off.                                                              |
| `CULT_POSTHOG_REGION`      | Explicit project region, `us` or `eu`.                                                                                          |
| `CULT_POSTHOG_TOKEN`       | Public project token with the `phc_` prefix. Visible in an enabled build.                                                       |
| `CULT_GOOGLE_VERIFICATION` | Optional public HTML tag content for the exact URL-prefix property. Independent of analytics. Added only to the root HTML head. |

Never put a personal key, service token or OAuth credential in these variables or in a client environment file. Use the [Search Console verification guide](https://support.google.com/webmasters/answer/9008080) for `https://hangmine.github.io/cult-ui-vue/`. Keep the tag in subsequent builds while ownership depends on it. The sitemap is `https://hangmine.github.io/cult-ui-vue/sitemap.xml`. No code in this repository submits it.

## Event contract

[project.json](./project.json) is the public project mapping for the product-growth scripts. It contains approved events and campaign destinations. Use a dedicated PostHog project. The [standalone adapter](../docs/growth/posthog.ts) is a local copy of the product-growth template. Keep the two copies in sync when changing the `pg1` schema. Gallery-specific code stays under [docs/growth](../docs/growth/).

| Event                 | Success condition                                                                                                                                                                                                                               |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `page_view`           | First visible page after consent, then real component or language changes. Gallery filters and rerenders do not count.                                                                                                                          |
| `demo_interact`       | A direct interaction with a control inside a full preview. Compact cards and autoplay are excluded.                                                                                                                                             |
| `lightboard_rendered` | A changed, nonempty custom message in the detail demo, followed by a successful content paint and at least 50% of the canvas in a foreground tab for a continuous second. Known demo messages, presets, drawing and IME preedit do not qualify. |
| `source_view`         | A visitor requested Example or Source and the code was rendered.                                                                                                                                                                                |
| `install_copy`        | A visitor requested the quick-start command and clipboard writing succeeded. Manual selection, Markdown and unrelated copy buttons are excluded.                                                                                                |
| `stackblitz_open`     | The example project was prepared and the SDK launch call returned without a synchronous exception. This does not prove the external project ran.                                                                                                |
| `github_click`        | A visitor activated a link to this Vue repository. Original project links and subpages are excluded.                                                                                                                                            |

The activation metric is specific to LightBoard. Other pages support exploration and command-copy comparisons. Use **sessions** as the denominator. An outbound click does not establish a Star, and copying a command does not establish an installation.

## Scope and privacy

- On the approved first-party site only, an enabled build shows an optional bilingual checkbox above the footer. It starts unchecked. No events are sent before consent or replayed from that period. Unchecking stops new events and clears the tab's visit state. An inactive visit expires after 30 minutes. An opt-in sample can differ substantially from overall traffic.
- Reddit uses the English LightBoard page. The weekly submission issue and the Juejin article share the Chinese page, with distinct source and content values. A mapping only reserves a placement. Publish tagged links only after the deployed gallery recognizes them. Never reuse the submission issue tag for an editorial link.
- The first approved target and complete UTM combination are matched before route normalization. The client keeps an approved placement code in memory, drops unrecognized values, and never fills an unknown source from internal navigation. Known placements must be maintained in the mapping. A version change starts a new campaign only when the campaign code changes.
- A random visit ID, sequence, time and action markers live in session storage after consent. If storage is unavailable, state remains in memory. Actions are deduplicated per component and visit, with a separate marker for the first goal after activation. PostHog queries aggregate by visit before reporting. Entry dates are grouped in UTC+8.
- The adapter uses [PostHog Capture v1](https://posthog.com/docs/api/capture-v1) directly with person processing disabled. It sends approved event names, page IDs, locale, placement codes and technical visit fields. There is no general autocapture, session replay, clipboard payload, input text, full URL, referrer or user account. The browser still exposes network metadata to the service. DNT, GPC, browser automation and iframes disable the client.
- Before any live rollout, confirm the service region, IP handling, retention, disclosure, revocation, self-test exclusion and applicable consent requirements. Validate responses and actual aggregates using an authorized test project first. A blocked or failed request must never block the gallery.
- For local reporting, point product-growth at this mapping and [the page catalog](../catalog/library.json). Its read-only tools and credentials live outside the website. Report Search Console's final Web data in Pacific time and GitHub snapshot changes separately from the on-site funnel.
