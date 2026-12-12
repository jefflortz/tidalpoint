# WEB-15 — Funnel measurement plan

Planning only. WEB-01 and WEB-08 remain blocked; no tags, dashboards, CRM properties, or workflows were configured. No assessment baseline exists yet.

## Funnel and ownership

| Measure | Count when | Source / owner |
| --- | --- | --- |
| Eligible website sessions | A consented public session lands on a relevant website page | GA4 / website |
| Assessment CTA clicks | A visitor selects an assessment CTA; count unique consented sessions separately from total clicks | GA4 / website; capture page and placement |
| Assessment starts | The accepted app records a new assessment session; a website click or app pageview is not a start | App telemetry / assessment team |
| Assessment completions | The app records one successful completion for an assessment | App telemetry / assessment team |
| Reports available | The app makes a preliminary report available, including eligible non-numeric guidance; define and separate failures | App telemetry / assessment team |
| Consultation requests | A successful request reaches the CRM from the report or direct website form; CTA clicks do not count | HubSpot / lead capture |
| Qualified consultations | An advisor records a held conversation as qualified using agreed fit criteria; count once per opportunity | HubSpot / advisor |

Report the **assessment**, **direct consultation**, and **unknown origin** paths separately. Preserve the direct route without requiring assessment. Track broker invitations separately from public inbound and exclude staging, staff and synthetic traffic.

## Dashboard and baseline

- Weekly counts, segmented by acquisition channel, landing page and device only where volume supports it. Show data coverage and unknown attribution; do not silently assign unknowns to organic or direct.
- Rates: CTA sessions / eligible sessions; starts / attributable handoffs only where joining is approved and reliable; completions / starts; reports available / completions; requests / reports available; and qualified consultations / requests by path. Use matched cohorts and allow time for downstream outcomes. Show numerator and denominator with every rate; show unavailable rather than zero when attribution is missing.
- First baseline: first 28 complete days after an approved launch and clean instrumentation. Log release dates, outages and measurement changes. Review weekly for delivery or tracking failures, but use the baseline and subsequent comparable periods before drawing conversion conclusions. If counts are sparse, pool periods and avoid declaring a winner.
- Prioritize hypotheses only when data supports them: many CTA clicks and few starts → test handoff or device friction; starts without completions → investigate the step where exits cluster; reports without requests → review report clarity and the optional consultation path. These are hypotheses, not current findings.

## Readiness gates and privacy

1. WEB-01: accepted app URL and report-to-consultation path. WEB-08: approve event names, triggers, consent, eligibility, CRM routing, and deduplication; confirm owner access and qualification criteria.
2. Agree on allowed non-sensitive channel and campaign dimensions. Do not send contact details, financial answers, report contents, invitation tokens, or raw URLs with query strings to analytics. Keep any reconciliation keys in approved systems; use aggregate counts where users cannot be joined safely. Do not treat observed, consented traffic as the full population.
3. Before go-live, verify synthetic journeys for consent granted and declined, assessment completed or abandoned, report available or failed, direct consultation without assessment, duplicate submission, and broker invitation. Reconcile expected events and CRM records across owners and confirm that refreshes and retries are not double-counted.
4. No live instrumentation, dashboard claims, experiments, or launch until the relevant approvals and validation are in place.
