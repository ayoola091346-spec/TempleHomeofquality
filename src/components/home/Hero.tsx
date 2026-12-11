import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react'
import { STORE_CONFIG, SELLER_WHATSAPP_LINK } from '../../config/storeConfig'
import { useStore } from '../../context/StoreContext'
import { optimizeImage } from '../../lib/cloudinary'
import { cn, formatNaira } from '../../lib/format'
import { onImageError } from '../../lib/preload'
import type { Product } from '../../types'
import { ButtonLink, Magnetic } from '../ui/Button'
import { Tilt } from '../ui/Tilt'

const EASE = [0.16, 1, 0.3, 1] as const
const MORPH_MS = 4600

const WHATSAPP_MESSAGE = `Hello ${STORE_CONFIG.BRAND_NAME}, I'd like to order a pair of sneakers. Please share what is available.`

/* ── signature: product-to-product morph stage ─────────────────── */

function MorphStage({ items }: { items: Product[] }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const active = items[index]

  useEffect(() => {
    if (paused || items.length < 2) return
    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % items.length),
      MORPH_MS,
    )
    return () => window.clearTimeout(timer)
  }, [index, paused, items.length])

  useEffect(() => {
    if (index > items.length - 1) setIndex(0)
  }, [items.length, index])

  if (!active) return null

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* ambient blue glow behind the stage */}
      <div
        aria-hidden
        className="blue-bloom absolute -inset-10 -z-10 rounded-full blur-2xl"
      />

      <Tilt max={7} className="relative">
        <div className="relative aspect-[4/5] w-full overflow-hidden border border-white/10 bg-graphite sm:aspect-[5/6]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img
              key={active.id}
              src={optimizeImage(active.imageUrl, 1000)}
              alt={active.name}
              fetchPriority="high"
              onError={onImageError}
              initial={{
                opacity: 0,
                scale: 1.09,
                filter: 'blur(16px)',
                clipPath: 'inset(0% 0% 100% 0%)',
              }}
              animate={{
                opacity: 1,
                scale: 1,
                filter: 'blur(0px)',
                clipPath: 'inset(0% 0% 0% 0%)',
              }}
              exit={{
                opacity: 0,
                scale: 1.02,
                filter: 'blur(10px)',
                clipPath: 'inset(100% 0% 0% 0%)',
              }}
              transition={{ duration: 0.9, ease: EASE }}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ transform: 'translateZ(30px)' }}
            />
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />

          {/* floating price travels between products */}
          <motion.div
            layoutId="hero-price-pill"
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
            className="glass absolute top-5 right-5 rounded-full px-4 py-2"
            style={{ transform: 'translateZ(60px)' }}
          >
            <span className="font-mono text-[12px] font-medium text-alabaster">
              {formatNaira(active.price)}
            </span>
          </motion.div>

          <motion.div
            layoutId="hero-meta"
            transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4"
            style={{ transform: 'translateZ(50px)' }}
          >
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-champagne">
                {active.category}
              </p>
              <h3 className="mt-1.5 max-w-[15ch] font-display text-lg leading-tight font-bold sm:text-xl">
                {active.name}
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {active.sizes.slice(0, 6).map((size) => (
                  <span
                    key={size}
                    className="border border-white/18 px-1.5 py-0.5 font-mono text-[8px] tracking-wider text-alabaster/70"
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>

            <Magnetic strength={0.3}>
              <Link
                to="/shop"
                className="group grid size-11 place-items-center rounded-full bg-electric text-alabaster transition-colors hover:bg-champagne hover:text-obsidian"
                aria-label={`View ${active.name}`}
              >
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </Magnetic>
          </motion.div>
        </div>
      </Tilt>

      {/* switcher + autoplay progress */}
      <div className="mt-4 flex items-center gap-3">
        <div className="flex flex-1 gap-2">
          {items.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(itemIndex)}
              aria-label={`Show ${item.name}`}
              aria-current={itemIndex === index}
              className={cn(
                'relative h-16 flex-1 overflow-hidden border transition-all duration-500',
                itemIndex === index
                  ? 'border-electric opacity-100'
                  : 'border-white/10 opacity-45 hover:opacity-80',
              )}
            >
              <img
                src={optimizeImage(item.imageUrl, 200)}
                alt=""
                onError={onImageError}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>

        <div className="w-16 shrink-0">
          <div className="mb-1.5 text-right font-mono text-[9px] tracking-[0.2em] text-smoke">
            {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </div>
          <div className="h-px w-full overflow-hidden bg-white/15">
            <div
              key={`${index}-${paused}`}
              className="animate-progress h-full bg-electric"
              style={{ animationPlayState: paused ? 'paused' : 'running' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── hero ──────────────────────────────────────────────────────── */

export function Hero() {
  const { products } = useStore()
  const stageRef = useRef<HTMLDivElement>(null)

  const featured = products.filter((product) => product.featured)
  const stage = (featured.length >= 2 ? featured : products).slice(0, 4)

  return (
    <section className="grain relative min-h-dvh overflow-hidden pt-28 pb-14 sm:pt-32 lg:pt-36">
      {/* ambient light */}
      <div
        aria-hidden
        className="blue-bloom pointer-events-none absolute -top-40 -left-40 size-[38rem] rounded-full blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(20,121,209,0.1),transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto grid max-w-[1600px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-12">
        {/* editorial column */}
        <div className="min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-electric opacity-70" />
              <span className="relative inline-flex size-1.5 rounded-full bg-electric" />
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-smoke">
              {STORE_CONFIG.BRAND_TAGLINE} · Epe, Lagos
            </span>
          </motion.div>

          <h1 className="mt-6 font-display text-[clamp(2.1rem,9vw,6.4rem)] leading-[0.88] font-extrabold tracking-[-0.04em] break-words">
            {['STEP INTO', 'STYLE.'].map((word, index) => (
              <span key={word} className="block overflow-hidden">
                <motion.span
                  initial={{ y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: 1,
                    delay: 0.15 + index * 0.12,
                    ease: EASE,
                  }}
                  className="block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, delay: 0.39, ease: EASE }}
                className="block text-transparent [-webkit-text-stroke:1.5px_rgba(63,151,224,0.9)]"
              >
                WALK WITH CONFIDENCE.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.52, ease: EASE }}
            className="mt-7 max-w-md text-[15px] leading-relaxed text-smoke"
          >
            Discover quality sneakers that bring together comfort, confidence
            and everyday style. Find the perfect pair to match your personality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.64, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <ButtonLink to="/shop" size="lg">
              Explore Collection
              <ArrowUpRight size={15} />
            </ButtonLink>
            <a
              href={`${SELLER_WHATSAPP_LINK}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-14 items-center gap-2 border border-white/18 px-6 font-body text-[12px] font-semibold uppercase tracking-[0.16em] text-alabaster transition-colors hover:border-electric hover:text-champagne"
            >
              <MessageCircle size={15} />
              Order on WhatsApp
              <ArrowDownRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.82 }}
            className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6"
          >
            {[
              ['Epe, Lagos', 'Our home base'],
              ['WhatsApp', 'Order in minutes'],
              ['Quality', 'Selected with care'],
            ].map(([label, detail]) => (
              <div key={label}>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-champagne">
                  {label}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-smoke">{detail}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* morph column */}
        <motion.div
          ref={stageRef}
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
          className="relative mx-auto w-full min-w-0 max-w-[520px]"
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.22em] text-smoke">
              <Sparkles size={11} className="text-champagne" />
              Featured pairs
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-smoke">
              {new Date().getFullYear()}
            </span>
          </div>

          <MorphStage items={stage} />
        </motion.div>
      </div>

      <div className="relative mx-auto mt-14 hidden max-w-[1600px] items-center gap-4 px-12 lg:flex">
        <span className="h-10 w-px bg-gradient-to-b from-transparent via-electric/60 to-transparent" />
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-smoke">
          Scroll to explore
        </span>
      </div>
    </section>
  )
}
