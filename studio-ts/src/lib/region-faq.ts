import { homeFaq } from './home-faq'

// “Common questions” on each region page (Jeff, December 29). The region name and
// its towns come from the page, so every region gets the same approved answers.
export function getRegionFaq(region: { faqIn: string; faqAcross: string }, towns: string[]) {
  const list = towns.length > 1 ? `${towns.slice(0, -1).join(', ')} and ${towns[towns.length - 1]}` : towns[0]
  return [
    [
      `Do you work with businesses ${region.faqIn}?`,
      `Yes. Tidal Point Partners is based in Plymouth, Massachusetts, and works with owners across ${region.faqAcross}${list ? `, including ${list}` : ''}.`,
    ],
    ['Can we meet in person?', 'Yes. The first conversation can be by phone, video or at your shop. It’s free, with no obligation.'],
    homeFaq[3],
  ] as const
}
