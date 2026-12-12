# WEB-14 — Opt-in nurture by sale timeline

**Status:** Staging planning draft. No workflow, list, subscription, email, campaign, tracking, or deployment changes.

## Entry and consent

- Offer a separate, unchecked choice on an approved form: “Email me occasional guidance from Tidal Point Partners on preparing for or selling my business. I can unsubscribe at any time.” Link to the approved privacy notice. The checklist remains ungated. A consultation request, assessment start, report delivery, or advisor-sharing consent is not marketing consent.
- Proposed optional field: sale timeline — Within 12 months; 1–3 years; 3+ years; Not sure. Do not infer from financial inputs, visits or assessment answers. Accept a missing answer; give subscribers a way to change their preference.
- Enroll only with affirmative, recorded opt-in to the approved subscription type. Record timestamp, source, and notice version. Honor unsubscribe, complaints, hard bounces, and suppression; hold automated nurture during an active advisor engagement. A requested consultation receives an operational reply independently of marketing consent.

## Draft sequences

| Segment | Timing after opt-in | Subject and content | Single primary CTA |
| --- | --- | --- | --- |
| Within 12 months | Day 0 | **What to get ready before you talk to buyers** — identify document gaps and decide what to share, when, and with whom. | Download the sale-readiness checklist |
| Within 12 months | Day 7 | **What a buyer will want to understand** — explain earnings, customer concentration, and owner dependence. | Read the valuation guide |
| Within 12 months | Day 21 | **Ready to talk through a possible sale?** — explain the complimentary confidential conversation; no assessment required. | Request a confidential conversation |
| 1–3 years | Day 0 | **Prepare now without rushing to market** — identify which gaps might slow diligence or make the business harder to transfer. | Download the sale-readiness checklist |
| 1–3 years | Day 21 | **What still depends on you?** — pick one decision or responsibility to transfer and review what changes. | Read the owner-dependency article |
| 1–3 years | Day 45 | **Where should you focus first?** — explain detailed planning and implementation as separate advisory work. | Explore Build Business Value |
| 3+ years | Day 0 | **What makes a business worth more over time?** — introduce durable earnings and transferability without implying a price. | Read the valuation guide |
| 3+ years | Day 30 | **One decision you can stop carrying** — map authority, guardrails and an escalation point. | Read the decision-rights article |
| 3+ years | Day 60 | **Build a business that works without you in every decision** — connect owner independence to durable performance. | Explore Build Business Value |
| Not sure / blank | Day 0 | **Start by understanding your options** — sell, prepare, or build without choosing a timeline today. | Read the valuation guide |
| Not sure / blank | Day 30 | **Is there anything you’d like help with?** — invite a timeline preference without forcing a choice. | Update preferences once approved and available |

After the sequence, stop unless the owner separately opted into the newsletter under the approved consent model. If approved, cap the newsletter at one message per month and suppress it during an active sequence. Stop future sends immediately on unsubscribe or opt-out. Do not replay earlier emails when a timeline changes; recalculate eligibility and route only to the appropriate unsent content.

## Implementation and acceptance gates

1. Sponsor approval: consent wording, subscription scope, sender and reply routing, cadence, email copy, and retention. Confirm a working preference center and unsubscribe. No fees or brokerage promises in nurture copy.
2. Proposed CRM mapping for later implementation: opt-in and provenance, self-reported timeline, last nurture step, suppression and advisor status. Use one enrollment per contact, and share only the minimum needed to deliver emails. Never include valuation answers, report contents, financial information or private invitation URLs in emails, analytics or campaign parameters.
3. Validate in a test environment with synthetic contacts: four timeline paths and blank, no-consent exclusion, repeat submit, timeline changes, suppression, unsubscribe, working links, reply routing, and exclusion for active clients. Use a controlled test inbox; verify no live audience enrolled.
4. Check engagement and qualified conversations after an approved launch; do not treat clicks or replies as automatic permission to share an assessment report. Current CTAs do not require an accepted assessment. Any future assessment-triggered enrollment or report CTA waits for WEB-01/08 and explicit consent review.

WEB-01 and WEB-08 remain Blocked. No campaign may launch without separate approval.
