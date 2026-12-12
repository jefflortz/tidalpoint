# WEB-03 and WEB-04 — Staging copy for sponsor review

Draft only. Do not publish, seed Sanity, or change territory claims before approval. This packet contains replacement copy, not a statement of current handling practices, licensing, or service coverage.

## WEB-04 — Trust and disclosures

| Placement | Proposed visitor-facing copy | Approval or verification required |
| --- | --- | --- |
| Sell page FAQ and matching structured data | **What should I share in the first conversation?** The initial confidential conversation is complimentary. Start with your goals, timing, and a high-level description of the business. Please don’t send financial statements, employee records, or customer lists through the inquiry form. Ask us how to share sensitive information if it’s needed later. | Confirm who receives inquiries and the secure follow-up channel. Replace the existing FAQ in both visible copy and JSON-LD; do not retain the internal legal-review note or publish claims about a controlled outreach process until verified. |
| Sell page, buyer process | Before any buyer outreach, discuss the proposed outreach approach, what information may be shared, and when. | Confirm owner approval points, buyer identity and financial-capacity checks, who reviews evidence, NDA timing/exceptions, and who can authorize release. No “financially qualified buyers,” automatic NDA promise, or guaranteed confidentiality until the process is confirmed. |
| Assessment page, beside report preview | This sample is illustrative. The Business Value Assessment is a starting point for discussing what may affect business value and sale readiness. It is not a formal appraisal or a guarantee of sale price. | Confirm the accepted product’s actual outputs and limitations. No ETA, implied live availability, or promise of a valuation range while the static stub remains. |
| Contact form helper | Tell us what you’d like to discuss. Please don’t include sensitive business or personal information in this form. Read our Privacy Policy for more information. | Verify privacy policy against actual inquiry and assessment data flows: recipients, vendors, consent, retention/deletion, and escalation. Keep policy revisions out of production until checked. |
| Footer and brokerage disclosure | Keep the existing Agile Operator, LLC legal name. Draft placement for a separate service disclosure: Sell page and regional eligibility copy, only if needed. | Confirm DBA phrasing, contracting entity, approved service labels by jurisdiction, and any required license, registration, partner or referral disclosure. Don’t infer authority from current SEO text or ad targeting. |

## WEB-03 — Four regional page drafts

These are editorial angles for existing pages, not statements about where Tidal Point can transact. Local examples are illustrative, not client claims. Keep the existing slugs and canonical URLs. Titles and descriptions below deliberately use intent language without claiming brokerage authorization.

### Plymouth & the South Shore — `/locations/plymouth-south-shore`

- Title/H1: **Prepare to Sell or Build Business Value in Plymouth & the South Shore**
- Meta description: Explore sale readiness for a Plymouth or South Shore trades or service business, from owner dependence to the strength of recurring customer work.
- Lead: In a trades or service business, the owner often handles quoting, dispatch, and the customer relationships that matter most. If that sounds familiar, start by checking what would keep working if you stepped away for a month.
- Sale lens: Before deciding whether to go to market, document who owns estimating and dispatch and which recurring accounts depend on your personal relationships.

### Cape Cod — `/locations/cape-cod`

- Title/H1: **Business Sale Readiness & Value Creation on Cape Cod**
- Meta description: Prepare a Cape Cod business for a future sale by making seasonal earnings, staffing, and year-round cash needs easier to understand.
- Lead: For a Cape business with a busy season, a full-year profit figure only tells part of the story. Put monthly earnings, off-season cash needs, and plans for retaining key staff side by side.
- Sale lens: Show what repeats from year to year and what was a one-off. A buyer needs to distinguish reliable seasonal earnings from a particularly strong summer.

### South Coast Massachusetts — `/locations/south-coast-massachusetts`

- Title/H1: **Prepare a South Coast Massachusetts Business for Sale**
- Meta description: Explore sale readiness and value creation for South Coast businesses, with an operator’s view of equipment, key people, and customer concentration.
- Lead: For an industrial supplier or field-service firm, the next owner needs to understand the condition of the equipment and who knows how to keep the work moving. Document both while experienced team members can still show how the job is done.
- Sale lens: Separate routine maintenance from upcoming capital needs, and show which customer relationships and technical decisions are already handled without the owner.

### Southeastern New England — `/locations/southeastern-new-england`

- Title/H1: **Business Exit Planning & Value Creation in Southeastern New England**
- Meta description: Compare the steps for building business value, preparing for a future sale, and starting a sale conversation in Southeastern New England.
- Lead: Start with your likely timeline. If a sale is years away, focus on the operating changes that make the business less dependent on you. If it’s closer, pull together the financial and operating records a buyer will need to understand.
- Sale lens: Use this page as the regional hub. Route readers to the three local guides for specific examples. Do not use the regional name to imply Massachusetts-wide, Rhode Island, or cross-border brokerage authority.

### Shared CTA and SEO handoff

- Offer **Explore the Business Value Assessment** → `/business-value-assessment` (existing static stub for now) and **Request a Confidential Conversation** → `/contact` (direct, no assessment required). Add contextual links to `/sell-your-business` and `/build-business-value` according to owner intent. No second application URL or new location pages.
- After copy and territory approval, keep existing local resources, relevant towns and insights links; remove legacy Operating Partner positioning from revised copy, metadata and schema. Review the currently emitted `areaServed` and `spatialCoverage` independently of editorial place names; do not treat seeded locations as authorized service coverage.
- In staging, verify all four pages return 200, retain canonical URLs and existing indexability intent, have distinct H1s and metadata, and show matching visible copy and structured data. Test both CTAs without submitting a real lead. Re-crawl before release; no redirects or CMS publishes are part of this draft.

## Sponsor decisions requested

1. Confirm service geography separately for value creation and brokerage: which Massachusetts areas are permitted, whether Rhode Island is in scope, and whether there are any jurisdiction-specific restrictions or partner arrangements.
2. Confirm the responsible entity and permitted public labels (including “brokerage,” “business broker,” and “M&A advisory”), plus the exact disclosure and placement if required.
3. Confirm outreach approvals, buyer screening, NDA timing, and secure handling. Verify which vendors receive inquiry or assessment data, and what retention, deletion, and consent practices the copy may describe.
4. Approve the page drafts and the proposed language that limits interpretation of the assessment once the actual report has been accepted.

Evidence: current Sanity seed drafts and location route (`studio-ts/studio/scripts/seed-location-page.mjs`, `seed-subregional-location-pages.mjs`, `studio-ts/src/app/locations/[slug]/page.tsx`); current Sell FAQ and schema, footer, privacy page, and assessment stub; [staging crawl and messaging review](11-Staging-SEO-and-Messaging-Review.md); [proof and compliance checklist](07-Proof-and-Compliance-Approval-Checklist.md); [WEB-03](https://github.com/jefflortz/tidalpoint/issues/3) and [WEB-04](https://github.com/jefflortz/tidalpoint/issues/4).
