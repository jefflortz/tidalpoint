// “Questions sellers ask first” on /sell-your-business (mockup wording).
// Questions whose answer is still a placeholder are left out of the FAQ schema
// until Jeff fills them in.
export const sellFaq = {
  fixFirst: {
    question: 'Do I have to fix everything before I sell?',
    answer:
      'No. We focus on the few fixes that matter most to buyers and can be done quickly. Everything else goes into the value creation plan for the buyer, and it can still add to your price.',
  },
  worth: {
    question: 'What’s my business worth?',
    answer:
      'The free Business Value Snapshot gives you an instant snapshot report. Schedule a detailed review and we’ll go through the Business Value & Options Report with you on a call: reviewed numbers, likely buyer concerns and how different offers would compare at closing.',
  },
  timeline: {
    question: 'How long does a sale take?',
  },
  later: {
    question: 'What if I’m three to five years from selling?',
    answer:
      'Then you have time to pull bigger levers. A Tidal Point value creation advisor can work with you until you’re ready, and we’ll sell the business when you are.',
  },
} as const

/** Question and answer pairs for the FAQPage schema (only finished answers). */
export const sellFaqSchemaItems: Array<[string, string]> = [
  [sellFaq.fixFirst.question, sellFaq.fixFirst.answer],
  [sellFaq.worth.question, sellFaq.worth.answer],
  [sellFaq.later.question, sellFaq.later.answer],
]
