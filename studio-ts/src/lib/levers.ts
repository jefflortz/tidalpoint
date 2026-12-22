/** The value creation levers (Planning ahead page and home page). */
export type Lever = { title: string; photo: string; description: string }

export const levers: Lever[] = [
  { title: 'Owner independence', photo: '/images/site/library/empty-office.jpg', description: 'Move decisions, customer relationships and know-how from you to your team.' },
  { title: 'Recurring revenue', photo: '/images/site/library/headset.jpg', description: 'Grow service agreements and repeat work that buyers can count on.' },
  { title: 'Management depth', photo: '/images/site/library/modern-office.jpg', description: 'Build a leadership team that can run the business after the sale.' },
  { title: 'Margins and pricing', photo: '/images/site/library/calculator.jpg', description: 'Price and cost jobs so more of every sale reaches the bottom line.' },
  { title: 'Workforce productivity', photo: '/images/site/library/delivery-truck.jpg', description: 'Get more from the team you have with better scheduling, tools and training.' },
  { title: 'Financial reporting', photo: '/images/site/library/paper-clips.jpg', description: 'Monthly numbers a buyer and lender can trust.' },
]

/** Each lever through a buyer’s eyes (Planning ahead, approved by Jeff, December 2026). */
export const buyerLevers = [
  { title: 'Owner independence', worry: 'If you step away, do the customers, decisions and know-how leave with you?', work: 'Move decisions, key relationships and how-to knowledge onto your team, and write it down.' },
  { title: 'Recurring revenue', worry: 'Will next year’s revenue show up without you chasing it?', work: 'Grow service agreements and repeat work, with a renewal history a buyer can check.' },
  { title: 'Management depth', worry: 'Who runs the business the day after closing?', work: 'Build and test a leadership team with clear roles, and give it time to show results.' },
  { title: 'Margins and pricing', worry: 'Are these earnings solid, or one bad quarter from slipping?', work: 'Price and cost jobs so more of every sale reaches the bottom line, and show the trend.' },
  { title: 'Workforce productivity', worry: 'Can the team take on more work without more people?', work: 'Better scheduling, tools and training, measured so a buyer can see the gain.' },
  { title: 'Financial reporting', worry: 'Can I trust these numbers, and will my lender?', work: 'Monthly statements, clean add-backs and records that hold up in diligence.' },
]
