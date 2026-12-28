// “Questions sellers ask first” on /sell-your-business (mockup wording).
// “How long does a sale take?” was removed until Jeff sets a typical
// timeframe (Dec 22).
export const sellFaq = {
  fixFirst: {
    question: 'Do I have to fix everything before I sell?',
    answer:
      'No. We focus on the few fixes that matter most to buyers and can be done quickly. Everything else goes into the value creation plan for the buyer, and it can still add to your price.',
  },
  worth: {
    question: 'What’s my business worth?',
    answer:
      'The free Business Value Snapshot gives you an instant snapshot report. Schedule an Exit Readiness Review and we’ll go through it with you on a call: checked numbers, likely buyer concerns and how different offers would compare at closing. Smaller owner-run businesses are usually valued on seller’s discretionary earnings (SDE). Larger businesses, and most sales to investors, are valued on EBITDA, with a normal level of working capital included in the price.',
  },
  later: {
    question: 'What if I’m two to three years from selling?',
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
