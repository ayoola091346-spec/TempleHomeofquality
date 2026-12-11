import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { ProductCard } from '../components/shop/ProductCard'
import { ProductModal } from '../components/shop/ProductModal'
import { Reveal } from '../components/ui/Reveal'
import { useStore } from '../context/StoreContext'
import { cn } from '../lib/format'
import type { Product, Size } from '../types'
import { SIZES } from '../types'

type SortKey = 'featured' | 'low' | 'high'
type SizeFilter = 'All' | Size

const SORTS: Array<{ key: SortKey; label: string }> = [
  { key: 'featured', label: 'Featured' },
  { key: 'low', label: 'Price: Low to High' },
  { key: 'high', label: 'Price: High to Low' },
]

const PURPOSE = [
  'Everyday sneakers',
  'Court classics',
  'Running & sport',
  'High-tops',
]

export function ShopPage() {
  const { products, catalogSource } = useStore()
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [size, setSize] = useState<SizeFilter>('All')
  const [sort, setSort] = useState<SortKey>('featured')
  const [selected, setSelected] = useState<Product | null>(null)

  const activeCategory = params.get('category') ?? 'All'

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((product) => product.category)))
    return ['All', ...unique]
  }, [products])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()

    const list = products.filter((product) => {
      const matchesCategory =
        activeCategory === 'All' || product.category === activeCategory
      const matchesSize = size === 'All' || product.sizes.includes(size)
      const matchesSearch =
        !term ||
        [product.name, product.category, product.description].some((value) =>
          value.toLowerCase().includes(term),
        )
      return matchesCategory && matchesSize && matchesSearch
    })

    switch (sort) {
      case 'low':
        return [...list].sort((a, b) => a.price - b.price)
      case 'high':
        return [...list].sort((a, b) => b.price - a.price)
      default:
        return [...list].sort(
          (a, b) => Number(b.featured) - Number(a.featured),
        )
    }
  }, [products, activeCategory, size, search, sort])

  const setCategory = (category: string) => {
    if (category === 'All') {
      params.delete('category')
      setParams(params, { replace: true })
    } else {
      setParams({ category }, { replace: true })
    }
  }

  const resetFilters = () => {
    setSearch('')
    setSize('All')
    setSort('featured')
    setParams({}, { replace: true })
  }

  const filtersDirty =
    search.length > 0 || size !== 'All' || activeCategory !== 'All'

  return (
    <div className="relative min-h-dvh overflow-hidden bg-obsidian pt-24 pb-24 sm:pt-32">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-72 w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(20,121,209,0.12),transparent_70%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-champagne">
            The Temple collection — {new Date().getFullYear()}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
            All sneakers
          </h1>
          <p className="mt-4 max-w-lg text-[13px] leading-relaxed text-smoke">
            Quality sneakers for every day, from clean court classics to bold
            high-tops. Filter by category, search a style, or pick your EU size
            — then order the pair you like on WhatsApp.
          </p>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {PURPOSE.map((item) => (
              <span
                key={item}
                className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-smoke/70"
              >
                <span className="size-1 rounded-full bg-electric" />
                {item}
              </span>
            ))}
          </div>
        </Reveal>

        {catalogSource === 'mock' && (
          <div className="demo-tag mt-6">
            <span className="size-1 rounded-full bg-champagne" />
            Demo catalogue — sample products and prices, not confirmed stock
          </div>
        )}

        {/* filters */}
        <div className="mt-10 border-y border-white/10 py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-xs">
              <Search
                size={14}
                className="absolute top-1/2 left-3.5 -translate-y-1/2 text-smoke"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search sneakers, categories…"
                className="field h-11 pl-10 text-[13px]"
                aria-label="Search products"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-smoke hover:text-alabaster"
                  aria-label="Clear search"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-0.5 no-scrollbar">
              <SlidersHorizontal size={13} className="shrink-0 text-smoke" />
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setCategory(category)}
                  aria-pressed={activeCategory === category}
                  className={cn(
                    'shrink-0 border px-3.5 py-2 min-h-9 inline-flex items-center font-mono text-[9px] uppercase tracking-[0.18em] transition-all duration-300',
                    activeCategory === category
                      ? 'border-champagne bg-champagne text-obsidian'
                      : 'border-white/12 text-alabaster/65 hover:border-white/30 hover:text-alabaster',
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-smoke">
                EU size
              </span>
              {(['All', ...SIZES] as SizeFilter[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSize(option)}
                  aria-pressed={size === option}
                  className={cn(
                    'grid h-9 min-w-10 place-items-center border px-2 font-mono text-[10px] transition-all duration-300',
                    size === option
                      ? 'border-alabaster bg-alabaster text-obsidian'
                      : 'border-white/12 text-alabaster/65 hover:border-white/30 hover:text-alabaster',
                  )}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-smoke">
                {filtered.length} {filtered.length === 1 ? 'pair' : 'pairs'}
              </span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className="h-8 border border-white/12 bg-obsidian px-2 font-mono text-[10px] uppercase tracking-[0.14em] text-alabaster/80 outline-none focus:border-champagne/60"
                aria-label="Sort products"
              >
                {SORTS.map((option) => (
                  <option key={option.key} value={option.key}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* grid */}
        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-5 py-28 text-center">
            <p className="font-display text-2xl font-bold">
              The collection is being prepared.
            </p>
            <p className="max-w-sm text-[13px] text-smoke">
              New pairs appear here as soon as they are published from the
              owner dashboard.
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-5 py-28 text-center">
            <p className="font-display text-2xl font-bold">Nothing matches.</p>
            <p className="max-w-sm text-[13px] text-smoke">
              Try a broader search, or clear the filters to see every pair.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="border border-white/18 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-alabaster transition-colors hover:border-champagne hover:text-champagne"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onInspect={setSelected}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {filtersDirty && filtered.length > 0 && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={resetFilters}
              className="font-mono text-[9px] uppercase tracking-[0.22em] text-smoke underline underline-offset-4 transition-colors hover:text-champagne"
            >
              Reset all filters
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <ProductModal product={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}
