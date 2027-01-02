# Tidal Point Partners Claude Instructions

This project is the website for Tidal Point Partners, a business brokerage and M&A advisory firm for owners of privately held businesses across New England (Jeff, December 2026: “New England”, not “Southern New England”, except on the Locations hub and region pages, which stay regional). The site is broker-first, with a clear path for owners selling in two to three years. Timeline labels (Jeff, December 2026): “Ready to sell” and “Selling in 2 to 3 years”.

The brand should feel professional, local, warm, practical, quietly premium, and trusted.

Do not make file changes without first explaining the implementation plan.

## The redesign (December 2026)

The site is being rebuilt to match an approved build brief and mockups. Jeff has approved replacing the old Tailwind Studio design system with the new one below.

- Build brief: https://claude.ai/artifact/GvEYGXzQaYvPriaeYKA6V7 (phases, page map, redirects, search safeguards, open decisions)
- Mockups: https://claude.ai/artifact/VaMZKZV4pfcLr2fEGovP32 (layout and wording for every page)

The mockups are the reference for layout and wording; the design rules below are the rules. When the mockups conflict with responsive or accessibility best practice, usability wins.

### How work happens

- All redesign work happens on the `redesign` branch, created from `pre-redesign`.
- Nothing is merged to `main` or published to the live site without Jeff's written OK.
- Work in the phases listed in the brief. Each phase ends with a Vercel preview link and a short plain-language summary of what changed and what to check. Start the next phase only after Jeff approves.
- One builder at a time: Codex does not work on this repository during the build.

### What stays and what is replaced

The code lives in `studio-ts/`.

- Keep: Next.js (no upgrade during the redesign), Vercel hosting and existing domain redirects, Sanity content (restyle, don't re-enter), Tailwind, HubSpot forms and analytics, and the search settings (`robots.ts`, `sitemap.ts`, `schema.ts`, `llms.txt`).
- Replaced: the Studio template components, animations, old pages and the unused MDX setup are gone (phase 4). Every page is built from the blocks in `src/components/site/`.
- Retired addresses redirect permanently (301) in `next.config.mjs`: `/prototype` to `/`, `/services` (and its three old subpages) to `/sell-your-business`, `/clients` to `/`, `/team/jeff-lortz` to `/about`.

## Design system

Defined once as Tailwind settings in `studio-ts/src/styles/tailwind.css`. Use the tokens, not raw hex values.

| Element | Value | Token | Use |
| --- | --- | --- | --- |
| Ink | #1F2A2E | `ink` | Text, dark sections, footer |
| Salt marsh | #2F4B3C | `salt-marsh` | Main buttons, links, dark green sections |
| Cranberry | #9B2C2C | `cranberry` | Small accents only: section labels, numbers, one chart bar |
| Cranberry light | #E8B4A8 | `cranberry-light` | Accent text on dark backgrounds |
| Cedar | #EEEBE5 | `cedar` | Alternating section backgrounds |
| Marsh tint | #E3E8E2 | `marsh-tint` | Highlighted table cells, light chart fills |
| Body text | #45504F | `body` | Paragraphs on light backgrounds |
| Muted text | #5B6461 | `muted` | Captions, notes |
| Lines | #D9D6D0 | `line` | Dividers and borders |
| Soft white | #D8DEDA | `on-dark` | Paragraphs on ink and salt marsh sections (from the mockups) |
| Headings | Libre Franklin, weight 700 | `font-heading` | All headings |
| Body | Inter, 17px, line height 1.6 | `font-sans text-copy` | All other text |
| Page width | 1200px content, 32px side padding | `SiteContainer` / `max-w-site` | Every section |

Supporting colors from the mockups: `chart-base` (#A8B5A9, the first bar of the value chart), `photo-slot` (#DCD8D0, photo placeholders), `placeholder` (#F6E1DC, behind bracketed placeholder text), and `lane-sage` (#CBD3C9) and `lane-blush` (#F0DCD6) for the home page timeline lanes.

Corners use `rounded-card` (10px). The old `tidal-*` colors and the Cormorant font were removed in phase 4; don't bring them back.

### Building blocks

Build pages from the shared blocks in `studio-ts/src/components/site/` (exported from `index.ts`). Preview them all at `/design-system` (hidden from search, not available on production).

Header, footer, page opening (with optional side card), section heading (with optional lead line), two-column split, card row, comparison table, numbered process steps, value chart, FAQ list, insights strip, photo block, closing call-to-action band, contact form, value snapshot request form, snapshot preview images (`SnapshotPreview`, fictional example), timeline lanes, price list ("How you pay"), client quote box, placeholder marker, article layout (header, reading column, notes) and article body, insights topic tabs, featured article and article cards, in-article snapshot prompt, newsletter sign-up, location page opening, towns box, region cards, labeled steps ("Step 1, Step 2…"), person badge, policy text (`Prose`), small photo beside a point (`PhotoThumb`), faint photo behind a dark band (`Section backdrop`, `ArticleHeader backdrop`) photo tops on cards (`Card photo`) overlapping before/after sheets (`ListingSheets`), a band of headline figures (`StatStrip`, band or inline), Jeff’s note card (`FounderNote`), levers through a buyer’s eyes (`LeverTable`) a full photo opening shown as shot (`PageOpening photo`), a large-number lever heading (`LeverHeading`) a ruled table style (`ComparisonTable variant="ruled"`), ruled checklists (`Checklist ruled`) and two columns with a dividing line or heavy rules (`TwoColumnSplit variant="divided"` or `"ruled"`), a large phone number under a heavy rule (`PhoneCallout`) ruled numbered lists (`ProcessSteps layout="list" ruled`), a portrait shown as shot with a name line (`Portrait`, About only), ruled person badges (`PersonBadge ruled`), the six levers as accessible tabs (`LeverExplorer`, Planning ahead), the two paths side by side (`PlanPaths`, compact or detailed; Locations hub and region pages), large region photos (`RegionCards layout="large"`), a ruled towns list (`TownsBox ruled`) and light motion (`Motion`: `data-reveal` fade-up and `data-parallax` on opening photos, off when the visitor asks to reduce motion).

The six value levers (Jeff, January 2, 2027) live in `src/lib/levers.ts`: Owner independence, Recurring revenue, Sales and growth, Management depth, Margins and productivity, Financial reporting. The snapshot tool scores ten buyer factors; the six are the site's plain-language summary of them.

Article strips (`InsightsStrip`) are text cards without photos showing the three most recent articles (Jeff, December 28). The home page no longer has the six-lever grid; it links to the levers on Planning ahead instead.

If a page needs something these don't cover, extend a block or add a new one here rather than styling one-off markup on the page.

### Buttons and links

- One main action per page: "Talk to us about selling" (salt marsh button, links to `/contact`).
- One secondary action: "Get your free value snapshot" (text link, or white button on dark sections).
- The Planning ahead page uses "Talk to us about planning ahead."

### Standards

- Every page works on phones.
- Text contrast meets WCAG AA. Form field borders use at least 3:1 contrast.
- One heading 1 per page; headings in order.
- Images have alt text.
- Use real buttons and links, never clickable divs.
- No stock photos with readable business names on signs, trucks or uniforms.
- Do not introduce obvious nautical visuals such as anchors, sailboats, waves, ropes, or lighthouses. Two exceptions, approved by Jeff: the Cape Cod region photo (Nobska Lighthouse) and the South Coast region photo (a New Bedford fishing trawler, with its name and number blurred). Don't use these or similar images anywhere else.

## Content rules

- Use the mockup wording as written. Do not invent facts, figures, client quotes or results.
- Text in square brackets in the mockups (fees, typical sale timeline, advisor names, local market notes, reply time, client quotes) is shown with the `Placeholder` component. Nothing in brackets goes live: before launch, Jeff fills each one in or the section is hidden. As a safety net, a production build fails if any page still renders a `Placeholder`.
- The fictional HVAC example is real snapshot output (Jeff, December 26): $420K owner earnings × 2.29–2.96 = $960K–$1.25M, selling in 2 to 3 years. It stays labeled "Fictional example" everywhere it appears. Show it with `SnapshotPreview` (images in `public/images/snapshot/`), and keep any text beside it matching those figures. The old $1.09M–$1.34M sample card is retired.
- Home page (Jeff, December 2026, “Direction B”): the opening uses an owner on his shop floor (`owner-shop-floor.jpg`, iStock 1562259666) as shot, with Jeff’s note (`FounderNote`, with his photo so the owner isn't mistaken for Jeff) just below it (Jeff, December 24); home page photos are shown as shot (`photoTreatment="natural"`).
- Photo treatment (Jeff, December 2026): every other site photo gets the cedar wash (`photo-wash` in `tailwind.css`; `PhotoBlock` applies it by default). Region photos stay as shot (`treatment="natural"`) until Jeff says otherwise, and so do people's portraits. Photos over dark bands stay faint (about 15%) so text keeps WCAG AA contrast. Site photos come from the Sanity Photo library; files live in `public/images/site/library/`.
- Images: licensed stock with a commercial license only, never "Editorial use only." Until Jeff supplies files, use `PhotoBlock` placeholders of the same size and shape.
- Logo files are in `studio-ts/public/`. Jeff's headshot appears on the About page and in the home page “Meet Jeff Lortz” section (Jeff, December 2026; that section uses `public/images/people/jeff-lortz-2026.jpg`). Don't add it anywhere else.
- Keep existing articles and their addresses.
- Insights topics are Selling, Valuation, Value creation and Local markets (`src/lib/topics.ts`). An article whose Sanity category has one of those names is filed there; any other category counts as Value creation. A topic tab appears once it has an article.
- Value snapshot wording (Jeff, December 2026; replaces the mockup's variations): the free snapshot report appears instantly, and an Exit Readiness Review can be scheduled, where we prepare and go through it with the owner on a call (Jeff, December 26: renamed from “Business Value & Options Report”; the snapshot tool uses the same name). Use “instant snapshot report” and “schedule an Exit Readiness Review” consistently.
- Region page wording lives in `src/lib/regions.ts`. Wording marked `draft` shows as a placeholder until Jeff approves it.

### Legacy Business Brokers (Jeff, December 2026)

Tidal Point is licensed through Legacy Business Brokers. The license gives no automatic right to Legacy's name or logo (agreement section 2.2), so use only wording Jeff has approved. Never say or imply that Legacy backs, endorses, supervises or guarantees Tidal Point's work (section 8.2). Legacy's figures are the network's, not Tidal Point's: always label them as such. Never publish the license terms. Write “Certified Business Intermediary (Legacy Business Brokers)”, never a bare “CBI”.

## Search ranking safeguards

Every address Google already knows keeps its address or redirects permanently (301) to the closest new page, never a chain or an error. Keep `robots.ts` blocking previews and allowing the live site. Phone number (774) 203-4525 and the address must match the Google Business Profile exactly: it is a service-area profile, so the address is Plymouth, MA with no street. The full checklist is in the brief.

- Every page has its own title and description about selling a business in New England. Shared wording (`siteDescription`, `homeDescription`) and the search data live in `src/app/schema.ts`; region titles live in `src/lib/regions.ts`.
- Pages with questions publish FAQ markup through `getFaqSchema` (`src/lib/faq-schema.ts`). Answers that are still placeholders stay out of the markup.
- The sitemap lists only live, indexable pages; redirected and hidden (noindex) pages stay out. `llms.txt` follows the same page list.
