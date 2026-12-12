# WEB-16 — Post-launch CTA and landing-page tests

Planning draft only. No tests, variants, flags, tags, traffic changes, or deployments. WEB-01 and WEB-08 remain Blocked. Start only after an approved launch, verified measurement, and the first 28 complete days of baseline data defined in [WEB-15](16-Funnel-Measurement-Plan.md). The baseline is a diagnostic, not evidence that a randomized test is feasible.

## Priority order

| Order | Hypothesis and single change | Primary metric | Guardrail / trigger |
| --- | --- | --- | --- |
| 1. Assessment landing CTA | A more explicit label reduces uncertainty about what happens next. Compare the launch label with “Start My Free Business Value Assessment”; keep placement and surrounding copy fixed. | Confirmed assessment starts per eligible landing-page session | Completion per start and consultation access must not degrade. Run first only if baseline shows a meaningful landing-to-start gap and the handoff itself works. |
| 2. Homepage CTA wording | Naming the outcome attracts owners with the right intent. Compare the launch label with “See What My Business May Be Worth”; leave the same destination and direct seller CTA unchanged. | Confirmed attributable assessment starts per eligible homepage session | Watch direct consultation requests, completions and qualified consultations. Require approved, reliable cross-domain attribution; do not substitute clicks for starts. |
| 3. Assessment landing-page content order | Showing the report example earlier answers the biggest uncertainty before users start. Move the approved report example nearer the opening CTA; keep the CTA, claims, and report asset unchanged. | Confirmed starts per eligible landing-page session | Check mobile readability, accessibility, and completion per start. Test only after the example is accepted and feedback indicates users are unclear about the result. |
| 4. Seller consultation CTA | Clear no-obligation language helps ready sellers take the direct route. Compare the launch CTA with “Start a Complimentary Confidential Conversation”; keep assessment optional and secondary. | Successful direct consultation requests per eligible Sell-page session | Monitor held qualified consultations and form errors. Never require assessment, marketing consent, or advisor-sharing consent to request contact. |

Fix broken links, form errors, accessibility failures, or consent defects without experiments. If the baseline points to a different bottleneck, reprioritize before starting rather than running all four by default.

## Decision and rollback rules

- Pre-register the exact control and variant, eligibility, assignment unit, primary metric, guardrails, follow-up window, minimum meaningful effect and required sample before exposing traffic. Use the existing launch version as control and one experiment per overlapping audience at a time; keep assignment stable where approved.
- Estimate sample needs from observed baseline conversion and eligible traffic. If the required sample cannot be collected in a reasonable operating window, do not declare a winner from sparse data. Use owner interviews or observed usability sessions after separate approval; report those as qualitative evidence.
- Compare matched cohorts with complete follow-up. Report counts and uncertainty, not just percentage changes. No early winner calls, unplanned metric swaps, or counting repeated sessions as independent if assignment is by visitor. Keep the control if results are inconclusive.
- Define guardrail tolerances before launch. Pause immediately for broken entry or consultation, invalid telemetry, privacy/consent issues, or accessibility regressions. Restore the launch control, verify the route on mobile and desktop, and record why it was stopped. Sponsor approval is required before any material public change.
- Preserve URLs, canonicals, sitemap and production indexability. Do not expose variant URLs, report contents, financial fields, or identities to analytics. Review current consent and classification rules with WEB-08 before any assignment or measurement.

**Current decision:** ready for planning review only. No tests run and no campaign or deployment changes.
