import { type Metadata } from 'next'
import SellYourBusinessPrototype from '@/app/prototype/sell-your-business/page'
import { PageSchema } from '@/components/PageSchema'
import { sellFaq } from '@/lib/sell-faq'

const description = 'Explore your options for selling your business, prepare for buyer questions and start a complimentary confidential conversation.'
export const metadata: Metadata = { title: 'Sell Your Business | Operator-Led Business Sale Advisory', description, alternates: { canonical: '/sell-your-business' }, openGraph: { title: 'Sell Your Business | Tidal Point Partners', description, url: '/sell-your-business', type: 'website' } }
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: sellFaq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) }
export default function SellYourBusiness() { return <><PageSchema path="/sell-your-business" name="Sell Your Business" description={description} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /><SellYourBusinessPrototype /></> }
