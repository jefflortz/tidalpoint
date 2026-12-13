// “Common questions” on /build-business-value (mockup wording). The engagement
// length answer is still a placeholder, so it stays out of the FAQ schema.
export const buildFaq = [
  ['Is this business coaching?', 'No. The work is on the business itself, with targets tied to what it would be worth to a buyer, and we measure progress by re-valuing the business each year.'],
  ['What if I decide to sell sooner?', 'Then we switch to the sale. The progress you’ve made, and the rest of the plan, become part of what we show buyers.'],
  ['Do I have to sell with Tidal Point?', 'No. But the plan is built for the sale, and we know the business by then, so most owners find it makes sense.'],
] as const

export const buildFaqLength = {
  question: 'How long does an engagement last?',
  answerAfterPlaceholder: 'We review the plan every year and adjust it as your timing changes.',
}
