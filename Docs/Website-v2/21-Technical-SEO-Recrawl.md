# WEB-07 — December 11 technical SEO recrawl

Local Release 1 staging: `feature/website-v2-release1-staging`, base `a815411ea7f27e26ca1d40bb7cf97c8cfa5afb7d` plus uncommitted staging changes, including the disabled assessment CTA label. Crawl stayed on loopback; canonical-domain links were checked against the equivalent local path. No production requests, property changes or deployments.

| Check | Result |
| --- | --- |
| Sitemap and crawl protection | 29 unique apex-domain sitemap entries; 32 of 32 tested pages returned 200 and sent a staging noindex header; robots disallows all crawlers. |
| Assessment stub | Page-level noindex, absent from sitemap; retain until the actual assessment and release are approved. |
| Metadata and headings | Every tested page had its expected canonical, one H1 and a unique nonempty title and description. |
| Links and redirects | 34 internal path/query targets and five referenced anchors resolved. Three legacy service redirects returned 308 to the expected Services fragments. |
| Structured data and basic accessibility | All 63 JSON-LD blocks parsed. Document language was present; all 174 rendered images had alt attributes and rendered links had names in the static markup checks. This is not a rich-results or accessibility conformance certification. |

**Disposition: Done for staging.** The local crawl passed. Subsequent browser fixes and retest verified the skip link on four routes at both widths, no horizontal overflow across 24 page views, and no failures in the 792 measurable flat-background text samples. Image/gradient cases were not covered by that measurement. Recheck the exact approved release candidate before launch.

**Launch-only checks, after explicit authorization:** Verify live apex and alias redirects, actual production robots and index headers, production canonicals and sitemap membership, and compare critical URLs against staging. Only include the assessment when #1 and #8 acceptance and the launch decision allow it. Verify the production sitemap and representative URLs in Search Console after release; no submission or indexing requests were made during this audit. Monitor crawl/indexing and field Core Web Vitals once production data is available.
