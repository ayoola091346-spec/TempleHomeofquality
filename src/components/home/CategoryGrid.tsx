import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { optimizeImage } from '../../lib/cloudinary'
import { onImageError } from '../../lib/preload'
import { productImages } from '../../lib/productImages'
import { Eyebrow, Reveal } from '../ui/Reveal'

const CATEGORIES = [
  {
    name: 'Casual',
    blurb: 'Easy pairs for everyday wear.',
    image: '/images/sneakers/lagos-street-low.jpg',
  },
  {
    name: 'Running',
    blurb: 'Light, cushioned and built to move.',
    image: '/images/sneakers/apex-volta.jpg',
  },
  {
    name: 'Basketball',
    blurb: 'Court-ready shapes with bold presence.',
    image: '/images/sneakers/skyline-pro.jpg',
  },
  {
    name: 'Lifestyle',
    blurb: 'Statement silhouettes for off-duty days.',
    image: '/images/sneakers/halo-chunky.jpg',
  },
  {
    name: 'Classic Low-Top',
    blurb: 'Clean, timeless and endlessly wearable.',
    image: '/images/sneakers/court-icon.jpg',
  },
  {
    name: 'High-Top',
    blurb: 'Ankle support with standout style.',
    image: '/images/sneakers/altitude-high.jpg',
  },
]

export function CategoryGrid() {
  const { products } = useStore()

  // Prefer a real catalogue photo for the category; fall back to the
  // matching demo shot so a tile never renders empty.
  const categories = CATEGORIES.map((category) => {
    const match = products.find(
      (product) =>
        product.category === category.name && productImages(product).length > 0,
    )
    return {
      ...category,
      image: match ? productImages(match)[0] : category.image,
    }
  })

  return (
    <section
      id="categories"
      className="relative scroll-mt-24 border-t border-white/10 bg-ink py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow index="03">Shop by category</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[0.95] font-extrabold tracking-[-0.035em]">
              Find your kind of pair
            </h2>
          </div>
          <p className="max-w-xs text-[12px] leading-relaxed text-smoke">
            From court classics to cushioned runners — pick a lane, then build
            your rotation around it.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Reveal key={category.name} delay={index * 0.06}>
              <Link
                to={`/shop?category=${encodeURIComponent(category.name)}`}
                className="group relative block aspect-[4/3] overflow-hidden border border-white/10 bg-graphite sm:aspect-[5/4]"
              >
                <img
                  src={optimizeImage(category.image, 700)}
                  alt={`${category.name} sneakers`}
                  loading="lazy"
                  onError={onImageError}
                  className="absolute inset-0 h-full w-full object-cover opacity-90 transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />

                <div className="absolute inset-x-4 bottom-4">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg leading-tight font-bold">
                        {category.name}
                      </h3>
                      <p className="mt-1 max-w-[24ch] text-[10px] leading-snug text-alabaster/65 transition-colors duration-500 group-hover:text-alabaster/90">
                        {category.blurb}
                      </p>
                    </div>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/25 text-alabaster transition-all duration-500 group-hover:border-electric group-hover:bg-electric">
                      <ArrowUpRight size={13} />
                    </span>
                  </div>
                </div>

                <span className="absolute top-4 right-4 font-mono text-[9px] uppercase tracking-[0.22em] text-alabaster/50">
                  0{index + 1}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
