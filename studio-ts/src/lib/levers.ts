/** The value creation levers (Planning ahead page and home page). */
export type Lever = { title: string; photo: string; description: string }

export const levers: Lever[] = [
  { title: 'Owner independence', photo: '/images/site/library/empty-office.jpg', description: 'Move decisions, customer relationships and know-how from you to your team.' },
  { title: 'Recurring revenue', photo: '/images/site/library/headset.jpg', description: 'Grow service agreements and repeat work that buyers can count on.' },
  { title: 'Sales and growth', photo: '/images/site/library/delivery-truck.jpg', description: 'Move selling from you to a sales team, and build steady demand a buyer can see.' },
  { title: 'Management depth', photo: '/images/site/library/modern-office.jpg', description: 'Build a leadership team that can run the business after the sale.' },
  { title: 'Margins and productivity', photo: '/images/site/library/calculator.jpg', description: 'Price and cost jobs well, and get more from the team with better scheduling, tools and training.' },
  { title: 'Financial reporting', photo: '/images/site/library/paper-clips.jpg', description: 'Monthly numbers a buyer and lender can trust.' },
]

/** Each lever through a buyer’s eyes (Planning ahead, approved by Jeff, December 2026; Sales and growth added and
 * Margins and productivity merged from two levers, Jeff, January 2, 2027). */
export const buyerLevers = [
  { title: 'Owner independence', worry: 'If you step away, do the customers, decisions and know-how leave with you?', work: 'Move decisions, key relationships and how-to knowledge onto your team, and write it down.' },
  { title: 'Recurring revenue', worry: 'Will next year’s revenue show up without you chasing it?', work: 'Grow service agreements and repeat work, with a renewal history a buyer can check.' },
  { title: 'Sales and growth', worry: 'Can this business keep winning new work after you stop selling?', work: 'Move selling from the owner to a sales team, build steady demand through marketing, improve close rates, and open new markets or capacity, with a pipeline a buyer can see.' },
  { title: 'Management depth', worry: 'Who runs the business the day after closing?', work: 'Build and test a leadership team with clear roles, and give it time to show results.' },
  { title: 'Margins and productivity', worry: 'Are these earnings solid, and can the team take on more work without more people?', work: 'Price and cost jobs so more of every sale reaches the bottom line, and improve scheduling, tools and training, measured so a buyer can see the gain.' },
  { title: 'Financial reporting', worry: 'Can I trust these numbers, and will my lender?', work: 'Monthly statements, clean add-backs and records that hold up in diligence.' },
]
