// The four regions (mockups: Locations, Location). Each page keeps its Sanity
// address. The South Coast wording is the mockup's; the other three regions follow
// the same pattern, with Claude's drafts marked as placeholders until Jeff approves them.

export type RegionText = { draft: boolean; text: string }

export type Region = {
  slug: string
  /** Card and breadcrumb name. */
  name: string
  /** For the region's questions: “Do you work with businesses {faqIn}?” and “owners across {faqAcross}”. */
  faqIn: string
  faqAcross: string
  /** Towns on the Locations hub card (mockup wording). */
  hubTowns: string
  /** Towns on the region page. Leave out to use the list in Sanity. */
  towns?: string[]
  townsTitle?: string
  /** What the photo should show (mockup note), shown until a photo is supplied. */
  photo: string
  /** The licensed photo, once supplied. */
  /** `position` sets which part stays in view when the opening crops it, e.g. 'center top'. */
  image?: { src: string; alt: string; position?: string }
  title: string
  intro: RegionText
  buyersTitle: string
  buyers: RegionText
  removeDiscounts: RegionText
  insightsTitle: string
  ctaTitle: string
  /** Search title and description, kept from the reviewed regional guides until phase 5. */
  seoTitle: string
  seoDescription: string
}

/** For new region wording that still needs Jeff’s approval. */
export const draft = (text: string): RegionText => ({ draft: true, text })
const approved = (text: string): RegionText => ({ draft: false, text })

/** Same for every region (mockup: Location). */
export const sharedLevers = {
  sellUpside: 'Show the growth a new owner can capture in the regional market.',
  competition: 'Reach local competitors, regional acquirers and qualified individual buyers.',
}

export const regionCtaLead =
  'A confidential conversation, at your shop or by phone. Free, with no obligation.'

/** In the mockup's order. */
export const regions: Region[] = [
  {
    slug: 'south-coast-massachusetts',
    name: 'South Coast',
    faqIn: 'on the South Coast',
    faqAcross: 'the South Coast',
    hubTowns: 'Fall River, New Bedford, Dartmouth, Westport, Wareham',
    towns: [
      'Fall River',
      'New Bedford',
      'Dartmouth',
      'Westport',
      'Fairhaven',
      'Somerset',
      'Swansea',
      'Acushnet',
      'Marion',
      'Mattapoisett',
      'Wareham',
    ],
    photo: 'brick mill buildings in Fall River or New Bedford',
    // Jeff's exception to the nautical rule; the boat's name and number are blurred.
    image: {
      src: '/images/locations/south-coast-massachusetts.jpg',
      alt: 'A red fishing trawler heading into New Bedford harbor, with the city skyline behind it',
      position: 'center 60%',
    },
    title: 'Selling a business on the South Coast',
    intro: approved(
      'From Fall River and New Bedford to Dartmouth, Westport and Wareham, the region’s industrial suppliers, field-service firms and trades businesses have buyers who know the area. We help you reach them, and get paid for what your business can become.',
    ),
    buyersTitle: 'What South Coast buyers look for',
    buyers: approved(
      'For an industrial supplier or field-service firm, the next owner needs to understand the condition of the equipment and who knows how to keep the work moving. Document both while experienced team members can still show how the job is done.',
    ),
    removeDiscounts: approved(
      'Equipment records, key-person know-how and customer contracts, sorted before buyers ask.',
    ),
    insightsTitle: 'Insights for South Coast owners',
    ctaTitle: 'Selling a South Coast business?',
    seoTitle: 'Selling a Business on the South Coast of Massachusetts',
    seoDescription:
      'Selling a business in Fall River, New Bedford, Dartmouth, Westport or Wareham? Tidal Point Partners helps South Coast owners reach the right buyers.',
  },
  {
    slug: 'plymouth-south-shore',
    name: 'Plymouth & the South Shore',
    faqIn: 'in Plymouth and on the South Shore',
    faqAcross: 'Plymouth and the South Shore',
    hubTowns: 'Plymouth, Kingston, Duxbury, Marshfield, Hingham',
    photo: 'a main street on the South Shore',
    image: {
      src: '/images/locations/plymouth-south-shore.jpg',
      alt: 'Historic clapboard houses with black shutters, flower boxes and flags along a street in Plymouth',
    },
    title: 'Selling a business in Plymouth and on the South Shore',
    intro: approved(
      'From Plymouth and Kingston to Duxbury, Marshfield and Hingham, the South Shore’s trades and service businesses have buyers who know the area. We help you reach them, and get paid for what your business can become.',
    ),
    buyersTitle: 'What South Shore buyers look for',
    // From the reviewed regional guide copy.
    buyers: approved(
      'In a trades or service business, the owner often handles quoting, dispatch, and the customer relationships that matter most. Start by checking what would keep working if you stepped away for a month.',
    ),
    removeDiscounts: approved(
      'Quoting, dispatch and key customer relationships moved off the owner and written down before buyers ask.',
    ),
    insightsTitle: 'Insights for South Shore owners',
    ctaTitle: 'Selling a South Shore business?',
    seoTitle: 'Selling a Business in Plymouth & the South Shore',
    seoDescription:
      'Selling a trades or service business in Plymouth, Kingston, Duxbury, Marshfield or Hingham? Tidal Point Partners is a business broker based in Plymouth, MA.',
  },
  {
    slug: 'cape-cod',
    name: 'Cape Cod',
    faqIn: 'on Cape Cod',
    faqAcross: 'Cape Cod',
    hubTowns: 'Bourne, Falmouth, Barnstable, Yarmouth, Mashpee',
    photo: 'a year-round Cape business at work',
    // Jeff's exception to the no-lighthouse rule, for this page only.
    image: {
      src: '/images/locations/cape-cod.jpg',
      alt: 'Nobska Lighthouse and its keeper’s house on a grassy hill in Falmouth, Cape Cod, behind a white fence',
      position: 'center top',
    },
    title: 'Selling a business on Cape Cod',
    intro: approved(
      'From Bourne and Falmouth to Barnstable, Yarmouth and Mashpee, year-round Cape businesses have buyers who know the area. We help you reach them, and get paid for what your business can become.',
    ),
    buyersTitle: 'What Cape Cod buyers look for',
    // From the reviewed regional guide copy.
    buyers: approved(
      'For a Cape business with a busy season, a full-year profit figure only tells part of the story. Put monthly earnings, off-season cash needs, and plans for retaining key staff side by side.',
    ),
    removeDiscounts: approved(
      'Seasonal earnings, off-season cash needs and plans for key staff, laid out before buyers ask.',
    ),
    insightsTitle: 'Insights for Cape Cod owners',
    ctaTitle: 'Selling a Cape Cod business?',
    seoTitle: 'Selling a Business on Cape Cod',
    seoDescription:
      'Selling a business in Bourne, Falmouth, Barnstable, Yarmouth or Mashpee? Tidal Point Partners helps Cape Cod owners sell their businesses.',
  },
  {
    slug: 'southeastern-new-england',
    name: 'Southeastern New England',
    faqIn: 'in Southeastern New England',
    faqAcross: 'Southeastern New England',
    hubTowns: 'Rhode Island, Bristol County and beyond',
    townsTitle: 'Areas we serve',
    photo: 'a light manufacturing floor in the region',
    image: {
      src: '/images/locations/southeastern-new-england.jpg',
      alt: 'A restored brick commercial building with arched entrances on a street corner in downtown Providence',
      position: 'center 40%',
    },
    title: 'Selling a business in Southeastern New England',
    intro: approved(
      'We’re based in Plymouth and work with owners across Southeastern Massachusetts, Bristol County and Rhode Island. Wherever your business is in the region, we help you reach the buyers who know it, and get paid for what your business can become.',
    ),
    buyersTitle: 'What buyers in the region look for',
    buyers: approved(
      'Wherever the business is, buyers look for earnings they can check, a team that keeps the work moving without the owner, and customers who will stay after the sale. Pull those records together before you go to market.',
    ),
    removeDiscounts: approved(
      'Financial records, key-person know-how and customer relationships, sorted before buyers ask.',
    ),
    insightsTitle: 'Insights for owners in the region',
    ctaTitle: 'Selling a business in Southeastern New England?',
    seoTitle: 'Selling a Business in Southeastern New England',
    seoDescription:
      'Tidal Point Partners is a business broker in Plymouth, MA, helping owners sell businesses in Rhode Island, Bristol County and beyond.',
  },
]

export function getRegion(slug: string) {
  return regions.find((region) => region.slug === slug)
}
