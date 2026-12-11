import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import type { Product } from '../../types'
import { ProductCard } from '../shop/ProductCard'
import { ProductModal } from '../shop/ProductModal'
import { Eyebrow, Reveal } from '../ui/Reveal'

export function NewArrivals() {
  const { products } = useStore()
  const [selected, setSelected] = useState<Product | null>(null)

  const fresh = products.filter((product) => !product.featured).slice(0, 4)
  const list = fresh.length >= 4 ? fresh : products.slice(0, 4)

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-ink py-20 lg:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow index="06">New arrivals</Eyebrow>
            <h2 className="mt-5 max-w-xl font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[0.95] font-extrabold tracking-[-0.035em]">
              Fresh on the shelf
            </h2>
          </div>

          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 border-b border-white/20 pb-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-alabaster/80 transition-colors hover:border-electric hover:text-champagne"
          >
            Browse the full collection
            <ArrowUpRight
              size={13}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {list.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onInspect={setSelected}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProductModal product={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
