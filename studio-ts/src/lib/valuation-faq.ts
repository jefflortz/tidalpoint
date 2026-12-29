import { snapshotFaq } from './snapshot-faq'

// “Common questions” on the valuation guide (drafted from approved site wording; Jeff, December 29).
export const valuationFaq = [
  snapshotFaq[2],
  [
    'Is an estimate the same as an appraisal?',
    'No. An estimate is not a formal appraisal or a guaranteed sale price. A certified valuation, fairness opinion or formal appraisal is separate work, done by an appropriately qualified provider.',
  ],
  snapshotFaq[0],
  snapshotFaq[1],
  [
    'Do I have to fix everything before I sell?',
    'No. We focus on the few fixes that matter most to buyers and can be done quickly. Everything else goes into the value creation plan for the buyer, and it can still add to your price.',
  ],
] as const
