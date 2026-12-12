# Business Value Assessment staging handback

## Scope

The Business Value Assessment is the main inbound CTA on the homepage and in shared navigation. The Sell page and homepage retain a direct, optional confidential consultation. No assessment engine, CRM integration change, CMS schema change, or public deployment is included.

| Website route | Result |
| --- | --- |
| `/` | Assessment-led hero, outcomes, readiness distinction, and closing CTA; existing image, service links, proof, and Insights retained |
| `/business-value-assessment` | New marketing entry, conditional evidence and report language, FAQ, and configurable handoff |
| `/sell-your-business` | Consultation first, optional assessment, and buyer-readiness context |
| `/build-business-value` | Assessment first; separates exit readiness, longer-term value, and paid advisory |
| `/resources/what-is-my-business-worth` | Preserved URL and educational content; assessment entry and direct conversation |
| `/clients`, selected Insights articles | Contextual links to the assessment |
| `/about`, `/articles`, `/contact` | Shared navigation changes; page purpose and existing contact behavior retained |

## Configuration

- Default is disabled. Set server-side `ASSESSMENT_ENABLED=true` and `ASSESSMENT_ENTRY_URL` only after approval. The URL must be the approved public HTTPS app entry, without credentials, query, fragment, or custom port. Do not configure protected QA, private invitation, or token-bearing URLs.
- The app opens in the same tab. No attribution values are forwarded yet; agree on the allowlist, consent, event ownership, and deduplication before adding cross-domain attribution. Placement markers are available for later consent-gated instrumentation. No new analytics events are emitted by this work.
- When disabled, the landing page explains availability and offers existing contact. The assessment URL is not added to the sitemap until configured. Preview retains its existing noindex/crawl protections.
- No assessment-specific privacy, retention, sharing, evidence eligibility, or completion-time claims beyond the brief were invented; existing legal-entity copy remains unchanged.

## Release gates

1. CPO accepts the public app URL, report journey, and consultation return path; verify the separately owned invitation flow.
2. Approve privacy, data rights/retention, advisor-sharing consent, and evidence/abstention rules. Verify public legal, territory, and brokerage claims before release.
3. Approve attribution and analytics contracts, then verify consent and deduplication across website, app, and CRM. The existing fallback form is only a local test; verify approved live CRM behavior separately.
4. Independent QA of the combined journey and explicit sponsor launch approval are required before merging or deploying publicly.
