import { CategoryGrid } from '../components/home/CategoryGrid'
import { Contact } from '../components/home/Contact'
import { CuratedPieces } from '../components/home/CuratedPieces'
import { Ethos } from '../components/home/Ethos'
import { Faq } from '../components/home/Faq'
import { Hero } from '../components/home/Hero'
import { NewArrivals } from '../components/home/NewArrivals'
import { Testimonials } from '../components/home/Testimonials'
import { WhyShop } from '../components/home/WhyShop'
import { Marquee } from '../components/ui/Marquee'

const TICKER = [
  'Where Style Meets Power',
  'Quality sneakers',
  'Comfort & confidence',
  'Epe, Lagos',
  'Order on WhatsApp',
  'New pairs in store',
]

export function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={TICKER} />
      <CuratedPieces />
      <CategoryGrid />
      <NewArrivals />
      <Ethos />
      <WhyShop />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  )
}
