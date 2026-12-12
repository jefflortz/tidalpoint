// Release 1 staging copy. Region names identify the guides, not service coverage.
const regionalGuides: Record<string, { title: string; description: string; lead: string; saleLens: string }> = {
  'plymouth-south-shore': {
    title: 'Prepare to Sell or Build Business Value in Plymouth & the South Shore',
    description: 'Explore sale readiness for a Plymouth or South Shore trades or service business, from owner dependence to the strength of recurring customer work.',
    lead: 'In a trades or service business, the owner often handles quoting, dispatch, and the customer relationships that matter most. Start by checking what would keep working if you stepped away for a month.',
    saleLens: 'Before deciding whether to go to market, document who owns estimating and dispatch and which recurring accounts depend on your personal relationships.',
  },
  'cape-cod': {
    title: 'Business Sale Readiness & Value Creation on Cape Cod',
    description: 'Prepare a Cape Cod business for a future sale by making seasonal earnings, staffing, and year-round cash needs easier to understand.',
    lead: 'For a Cape business with a busy season, a full-year profit figure only tells part of the story. Put monthly earnings, off-season cash needs, and plans for retaining key staff side by side.',
    saleLens: 'Show what repeats from year to year and what was a one-off. A buyer needs to distinguish reliable seasonal earnings from a particularly strong summer.',
  },
  'south-coast-massachusetts': {
    title: 'Prepare a South Coast Massachusetts Business for Sale',
    description: 'Explore sale readiness and value creation for South Coast businesses, with an operator’s view of equipment, key people, and customer concentration.',
    lead: 'For an industrial supplier or field-service firm, the next owner needs to understand the condition of the equipment and who knows how to keep the work moving. Document both while experienced team members can still show how the job is done.',
    saleLens: 'Separate routine maintenance from upcoming capital needs, and show which customer relationships and technical decisions are already handled without the owner.',
  },
  'southeastern-new-england': {
    title: 'Business Exit Planning & Value Creation in Southeastern New England',
    description: 'Compare the steps for building business value, preparing for a future sale, and starting a sale conversation in Southeastern New England.',
    lead: 'Start with your likely timeline. If a sale is years away, focus on the operating changes that make the business less dependent on you. If it’s closer, pull together the financial and operating records a buyer will need to understand.',
    saleLens: 'Identify what would need to change before you go to market. The local guides offer examples for trades, seasonal businesses, and industrial and field-service firms.',
  },
}

export function getRegionalGuide(slug: string) {
  return Object.hasOwn(regionalGuides, slug) ? regionalGuides[slug] : undefined
}
