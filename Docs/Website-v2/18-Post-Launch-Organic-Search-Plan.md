# WEB-17 — Post-launch organic search improvement plan

Planning only. Do not deploy, change Search Console settings, request indexing, or publish CMS content as part of this issue. WEB-01 and WEB-08 remain Blocked. Execution starts after a separately approved public release.

## Establish the baseline

- Archive the last complete 28 days before release from Search Console (domain property, web search) and GA4 (Organic Search), with exact dates and launch annotation. Compare with the first complete 28 days after release, then compare successive complete 28-day windows. Use the same dates across sources and retain a longer lookback for low-volume pages.
- Record clicks, impressions, CTR and average position by page and query; organic sessions and engaged sessions by landing page; approved and verified key events and qualified inquiries where attributable. Search Console clicks and GA4 sessions are different measures, not a one-to-one reconciliation. Mark unavailable lead data as unavailable, not zero.
- Use the existing keyword and intent map (WEB-11), article audit (WEB-12), and pre-release crawl (WEB-07). Preserve branded vs non-branded reporting; separate unclassified and withheld queries rather than treating them as non-brand.

## Prioritized follow-up after launch

| When | Work | Decision rule |
| --- | --- | --- |
| Days 0–7 | Check the live canonical host, HTTP responses, robots, accidental noindex, sitemap entries, redirects and internal links. Inspect the homepage, Sell, Build, valuation guide and priority regional URLs in Search Console as access permits. Assessment should only become indexable if approved and operational. | Fix technical regressions before interpreting traffic. Flag important URLs blocked, routed incorrectly, or canonicalized away. Preserve existing article and regional slugs; do not act on normal reporting lag alone. |
| Days 8–30 | Map visible queries to the intended page: hiring help → Sell; preparation/value creation → Build; valuation education → existing guide; regional discovery → existing location pages once territory wording is approved. Check the WEB-12 links and indexed versions. | Where a relevant query appears on an unintended page repeatedly, clarify intent and internal links before proposing a merge. No new thin locality or industry pages. |
| Days 30–60 | For pages with recurring relevant impressions, examine page/query position and search intent. Compare branded and non-branded movements separately. Prioritize the WEB-11 selling guide or service-business valuation brief where there is an identifiable gap. | If relevant terms are already competitive but clicks lag, propose clearer titles and descriptions; if rankings are weak, improve the page’s substance and links first. One small change per URL where feasible; record the date and expected effect. |
| Days 60–90 | Reassess organic entrances, engagement and qualified inquiries by landing-page group after instrumentation is accepted. Review the overlapping growth articles and regional URLs using a longer lookback. | Avoid ranking or lead guarantees. Consolidate only with sustained query overlap, backlink/canonical review and explicit approval; otherwise keep and differentiate. |

## Monthly owner report

1. One sentence on what changed, with dates, absolute changes and the denominator.
2. Top gaining and declining queries and landing pages, grouped into brand, sale, build/readiness, valuation, regional and editorial. Call out data gaps and possible query-mix shifts.
3. Indexing or crawl findings with affected URLs and supporting evidence. Sitemaps show submission, not proof of indexing.
4. Up to three actions with a page owner, evidence, expected effect and a date to recheck. Treat isolated clicks, sparse CTR and average-position swings as directional, not proof.

No launch, experiment, configuration or publishing changes were made by drafting this plan.
